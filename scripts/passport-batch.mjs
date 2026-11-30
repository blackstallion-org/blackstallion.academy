#!/usr/bin/env node
// Makes the print package for one batch of Passport QR codes. The site owner runs it on their own computer; it never
// connects to a database or any other service. It writes the codes, their QR artwork and the print files to one folder,
// and the owner then runs that folder's insert.sql in the Supabase SQL editor to register the codes.
//
//   node scripts/passport-batch.mjs --city HYD --year 26 --count 100 --batch BATCH-001-HYD --demo 10
//   node scripts/passport-batch.mjs ... --out output/passports --base https://blackstallion.academy
//   node scripts/passport-batch.mjs ... --dry-run     same files; says plainly that nothing was sent anywhere
//   node scripts/passport-batch.mjs --help            every option
//
// Writes <out>/<BATCH>/ (default out: output/passports in the repository, which git ignores):
//   insert.sql                 one transaction that inserts every code into public.passport_tokens, or none: it aborts if any
//                              code already exists as a card or as a cadet's passport code (so a duplicate is never printed)
//   batch-001-manifest.csv     serial, token_code, kind, qr_svg, qr_png, url (demo serials D01, D02 …)
//   qr/<token>.svg             level-H QR of <base>/p/<token>, 4-module quiet zone, black on white, 25 mm, viewBox in modules
//   qr/<token>.png             the same at 600 DPI, 25 mm (591 px), pure black and white
//   <BATCH>-print.pdf          one 100 × 140 mm page per cadet code: vector QR, the code in Courier, the serial in a corner
//   <BATCH>-DEMO-print.pdf     the same for the demo codes (only when --demo is above 0)
//   <BATCH>.zip                everything above in one stored (uncompressed) ZIP
// Every QR is read back from its matrix (Reed–Solomon checked) and from its PNG before anything is written, and the folder
// appears only when the whole batch has succeeded. An existing batch folder is never replaced without --force.
// Needs Node 22.18 or newer (it imports lib/qr.ts directly), pdf-lib and sharp from node_modules (run npm install first).
// Node may print a MODULE_TYPELESS_PACKAGE_JSON warning about lib/qr.ts; it is harmless (scripts/history-export.mjs does too).
// insert.sql matches public.passport_tokens in supabase/live/migrations/20261130002000_passport_tokens.sql (apply that first).
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PDFDocument, StandardFonts, fill, popGraphicsState, pushGraphicsState, rectangle, rgb, setFillingGrayscaleColor } from "pdf-lib";
import { encodeQr, qrPath } from "../lib/qr.ts";
import { USAGE, generateTokens, manifestName, parseOptions } from "./lib/passport-tokens.mjs";
import { readQr } from "./lib/qr-read.mjs";
import { createZip } from "./lib/zip-store.mjs";

// Print geometry (millimetres). The passport insert page, and the QR's printed size including its quiet zone.
export const PAGE_W_MM = 100;
export const PAGE_H_MM = 140;
export const QR_MM = 25;
export const QR_TOP_MM = 38; // from the top edge of the page to the top of the quiet zone
export const QUIET_ZONE = 4; // modules
export const PNG_DPI = 600;
export const PNG_PX = Math.round((QR_MM / 25.4) * PNG_DPI); // 591
const ECL = "H";
const PT = 72 / 25.4; // PDF points per millimetre

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, "..");
const sha256 = (buf) => createHash("sha256").update(buf).digest("hex");
const kb = (bytes) => `${(bytes / 1024).toFixed(1)} KB`;

function fail(message, code = 1) {
  console.error(`passport-batch: ${message}`);
  process.exit(code);
}

async function loadSharp() {
  try {
    return (await import("sharp")).default;
  } catch (err) {
    fail(`sharp is needed to write the 600 DPI PNGs but could not be loaded (${err.code ?? err.message}). Run npm install in the repository, then try again.`);
  }
}

/** Standalone SVG: viewBox in modules, printed 25 mm square, crisp edges, no text or fonts. */
function qrSvg(matrix, url) {
  const { d, size } = qrPath(matrix, QUIET_ZONE);
  const esc = url.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<svg xmlns="http://www.w3.org/2000/svg" width="${QR_MM}mm" height="${QR_MM}mm" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges">\n` +
    `<title>${esc}</title>\n<rect width="${size}" height="${size}" fill="#FFFFFF"/>\n<path fill="#000000" d="${d}"/>\n</svg>\n`
  );
}

/** 600 DPI greyscale PNG with only pure black (0) and white (255). */
async function qrPng(sharp, svg, modules) {
  // Rasterise from the viewBox alone (unit-free) so the pixel size does not depend on how librsvg treats millimetres.
  const unitFree = Buffer.from(svg.replace(/ width="[^"]*" height="[^"]*"/, ""));
  let img = sharp(unitFree, { density: (PNG_PX * 72) / modules })
    .resize(PNG_PX, PNG_PX, { fit: "fill" })
    .flatten({ background: "#ffffff" })
    .threshold(128)
    .toColourspace("b-w");
  // withDensity (sharp ≥ 0.34) sets the DPI without attaching an sRGB profile, so the file stays one-channel grey.
  img = typeof img.withDensity === "function" ? img.withDensity(PNG_DPI) : img.withMetadata({ density: PNG_DPI });
  return img.png({ compressionLevel: 9 }).toBuffer();
}

/** Samples the centre of every module of a PNG and returns the matrix inside the quiet zone. */
async function matrixFromPng(sharp, png, modules) {
  const { data, info } = await sharp(png).greyscale().raw().toBuffer({ resolveWithObject: true });
  const cell = info.width / modules;
  const inner = modules - QUIET_ZONE * 2;
  return Array.from({ length: inner }, (_, y) =>
    Array.from({ length: inner }, (_, x) => {
      const px = Math.floor((x + QUIET_ZONE + 0.5) * cell), py = Math.floor((y + QUIET_ZONE + 0.5) * cell);
      return data[(py * info.width + px) * info.channels] < 128;
    }),
  );
}

/** Horizontal runs of dark modules, as [x, y, width] in modules. One rectangle per run keeps the PDF small. */
function darkRuns(matrix) {
  const runs = [];
  matrix.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      if (!row[x]) continue;
      const start = x;
      while (x + 1 < row.length && row[x + 1]) x++;
      runs.push([start, y, x - start + 1]);
    }
  });
  return runs;
}

async function buildPdf(items, title) {
  const doc = await PDFDocument.create();
  doc.setTitle(title);
  doc.setCreator("scripts/passport-batch.mjs");
  doc.setProducer("pdf-lib");
  const courier = await doc.embedFont(StandardFonts.Courier);
  const pageW = PAGE_W_MM * PT, pageH = PAGE_H_MM * PT, qrW = QR_MM * PT;
  for (const item of items) {
    const page = doc.addPage([pageW, pageH]);
    const modules = item.matrix.length + QUIET_ZONE * 2;
    const unit = qrW / modules;
    const left = (pageW - qrW) / 2;
    const top = pageH - QR_TOP_MM * PT;
    const bottom = top - qrW;
    // The quiet zone as an explicit white square, then every dark run as a rectangle filled in one pass (no seams).
    page.drawRectangle({ x: left, y: bottom, width: qrW, height: qrW, color: rgb(1, 1, 1) });
    page.pushOperators(
      pushGraphicsState(),
      setFillingGrayscaleColor(0),
      ...darkRuns(item.matrix).map(([x, y, w]) => rectangle(left + (x + QUIET_ZONE) * unit, top - (y + QUIET_ZONE + 1) * unit, w * unit, unit)),
      fill(),
      popGraphicsState(),
    );
    const tokenSize = 11;
    const tokenW = courier.widthOfTextAtSize(item.token, tokenSize);
    page.drawText(item.token, { x: (pageW - tokenW) / 2, y: bottom - 8 * PT, size: tokenSize, font: courier, color: rgb(0, 0, 0) });
    const serialSize = 7;
    const serialW = courier.widthOfTextAtSize(item.serial, serialSize);
    page.drawText(item.serial, { x: pageW - 6 * PT - serialW, y: 6 * PT, size: serialSize, font: courier, color: rgb(0, 0, 0) });
  }
  return Buffer.from(await doc.save());
}

const csvCell = (v) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);

async function main() {
  let opts;
  try {
    opts = parseOptions(process.argv.slice(2));
  } catch (err) {
    if (err instanceof RangeError) fail(`${err.message}\n\n${USAGE}`, 2);
    throw err;
  }
  if (opts.help) {
    console.log(USAGE);
    return;
  }
  const sharp = await loadSharp();
  const outRoot = opts.out ? path.resolve(opts.out) : path.join(repoRoot, "output", "passports");
  const finalDir = path.join(outRoot, opts.batch);
  if (existsSync(finalDir) && readdirSync(finalDir).length > 0 && !opts.force)
    fail(`${finalDir} already exists. Its codes may already be printed or registered; choose a new --batch, or pass --force to replace it.`);
  if (opts.seed !== undefined) console.warn("passport-batch: WARNING --seed makes the codes repeatable and guessable. Test use only; never print this batch.");

  const { cadet, demo } = generateTokens(opts);
  const demoBatch = `${opts.batch}-DEMO`;
  const serialWidth = Math.max(3, String(cadet.length).length);
  const demoWidth = Math.max(2, String(demo.length).length);
  const items = [
    ...cadet.map((token, i) => ({ token, kind: "CADET", batch: opts.batch, serial: String(i + 1).padStart(serialWidth, "0") })),
    ...demo.map((token, i) => ({ token, kind: "DEMO", batch: demoBatch, serial: `D${String(i + 1).padStart(demoWidth, "0")}` })),
  ];

  // Build everything in memory first, checking each QR twice: from its matrix and from its rasterised PNG.
  const files = new Map(); // relative path → Buffer
  for (const item of items) {
    item.url = `${opts.base}/p/${item.token}`;
    item.matrix = encodeQr(item.url, { ecl: ECL });
    const modules = item.matrix.length + QUIET_ZONE * 2;
    const read = readQr(item.matrix);
    if (read.text !== item.url || read.ecl !== ECL) fail(`self-check failed for ${item.token}: the QR reads back as ${read.text} (level ${read.ecl})`);
    const svg = qrSvg(item.matrix, item.url);
    const png = await qrPng(sharp, svg, modules);
    const fromPng = readQr(await matrixFromPng(sharp, png, modules));
    if (fromPng.text !== item.url) fail(`self-check failed for ${item.token}: its PNG reads back as ${fromPng.text}`);
    item.version = read.version;
    item.svgPath = `qr/${item.token}.svg`;
    item.pngPath = `qr/${item.token}.png`;
    files.set(item.svgPath, Buffer.from(svg));
    files.set(item.pngPath, png);
  }

  const generated = new Date().toISOString();
  const values = items.map((it) => `  ('${it.token}', '${it.batch}', '${it.kind}')`).join(",\n");
  const codes = items.map((it) => `'${it.token}'`).join(", ");
  // All or nothing (review, 30 Nov 2026): a code that already exists, as a card or as a cadet's passport code, aborts the whole
  // batch, so no card is ever printed with a duplicate code. Generate a fresh batch if it does.
  const sql =
    `-- Passport tokens for batch ${opts.batch}: ${cadet.length} cadet${demo.length ? ` and ${demo.length} demo (batch ${demoBatch})` : ""}.\n` +
    `-- Generated ${generated} by scripts/passport-batch.mjs. Run once in the Supabase SQL editor. It inserts every code or none:\n` +
    `-- if any code is already in use it stops with an error; then generate a new batch and print that one instead.\n` +
    `begin;\n` +
    `do $$ begin\n  if exists (select 1 from public.passport_tokens where token_code in (${codes}))\n` +
    `     or exists (select 1 from public.cadets where passport_code in (${codes})) then\n` +
    `    raise exception 'batch ${opts.batch}: a code is already in use; generate a new batch';\n  end if;\nend $$;\n` +
    `insert into public.passport_tokens (token_code, batch_code, kind) values\n${values};\n` +
    `commit;\n`;
  files.set("insert.sql", Buffer.from(sql));

  const header = ["serial", "token_code", "kind", "qr_svg", "qr_png", "url"];
  const csv = [header, ...items.map((it) => [it.serial, it.token, it.kind, it.svgPath, it.pngPath, it.url])]
    .map((row) => row.map(csvCell).join(","))
    .join("\n");
  const csvName = manifestName(opts.batch);
  files.set(csvName, Buffer.from(`${csv}\n`));

  const cadetItems = items.filter((it) => it.kind === "CADET");
  const demoItems = items.filter((it) => it.kind === "DEMO");
  const pdfName = `${opts.batch}-print.pdf`;
  files.set(pdfName, await buildPdf(cadetItems, `${opts.batch} passport QR inserts`));
  const demoPdfName = demoItems.length ? `${demoBatch}-print.pdf` : null;
  if (demoPdfName) files.set(demoPdfName, await buildPdf(demoItems, `${demoBatch} passport QR inserts`));

  const zipName = `${opts.batch}.zip`;
  const ordered = [...files.keys()].sort((a, b) => Number(a.startsWith("qr/")) - Number(b.startsWith("qr/")) || a.localeCompare(b));
  const zip = createZip(ordered.map((name) => ({ name: `${opts.batch}/${name}`, data: files.get(name) })));
  files.set(zipName, zip);

  // Write to a scratch folder beside the target, then move it into place, so a failed run leaves no half batch.
  mkdirSync(outRoot, { recursive: true });
  const partial = path.join(outRoot, `.${opts.batch}.partial-${process.pid}`);
  rmSync(partial, { recursive: true, force: true });
  mkdirSync(path.join(partial, "qr"), { recursive: true });
  for (const [name, data] of files) writeFileSync(path.join(partial, name), data);
  if (existsSync(finalDir)) rmSync(finalDir, { recursive: true, force: true });
  renameSync(partial, finalDir);

  const versions = [...new Set(items.map((it) => it.version))].sort((a, b) => a - b);
  const rel = (name) => {
    const full = path.join(finalDir, name);
    const r = path.relative(process.cwd(), full);
    return r && !r.startsWith("..") && !path.isAbsolute(r) ? r : full; // relative only inside the current folder
  };
  const size = (name) => kb(statSync(path.join(finalDir, name)).size);
  console.log(`Passport batch ${opts.batch}${opts.dryRun ? " (dry run)" : ""}`);
  console.log(`  codes      ${cadet.length} cadet (BSAH-${opts.city}-${opts.year}-XXXXXX)${demo.length ? `, ${demo.length} demo (BSAH-DEMO-${opts.year}-XXXX, batch ${demoBatch})` : ""}`);
  console.log(`  QR         level ${ECL}, version ${versions.join("/")} (${versions.map((v) => `${v * 4 + 17}`).join("/")} modules + ${QUIET_ZONE}-module quiet zone), ${QR_MM} mm, PNG ${PNG_PX} px at ${PNG_DPI} DPI`);
  console.log(`  checked    every QR read back from its matrix and its PNG: ${items.length} of ${items.length} decode to their URL`);
  console.log(`  folder     ${rel("")}`);
  console.log(`  SQL        ${rel("insert.sql")} (${items.length} rows)`);
  console.log(`  manifest   ${rel(csvName)}`);
  console.log(`  artwork    ${rel("qr")}/ (${items.length} SVG + ${items.length} PNG)`);
  console.log(`  print      ${rel(pdfName)} (${cadetItems.length} pages, ${PAGE_W_MM} × ${PAGE_H_MM} mm, ${size(pdfName)})`);
  if (demoPdfName) console.log(`             ${rel(demoPdfName)} (${demoItems.length} pages, ${size(demoPdfName)})`);
  console.log(`  zip        ${rel(zipName)} (${files.size - 1} files, ${size(zipName)})`);
  console.log(`  sha256     ${sha256(readFileSync(path.join(finalDir, zipName)))}  ${zipName}`);
  console.log("");
  console.log("Nothing was sent to any database: this script never connects to one.");
  console.log(`Next: open Supabase → SQL editor, paste ${rel("insert.sql")} and run it to register the codes, then send the PDF to the printer.`);
}

await main();

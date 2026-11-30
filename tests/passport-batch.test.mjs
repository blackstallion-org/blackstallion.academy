// scripts/passport-batch.mjs and scripts/lib/passport-tokens.mjs: token format and uniqueness, flag validation, and one
// small end-to-end run (seeded, into a temporary folder) whose SQL, CSV, SVGs, PNGs, PDFs and ZIP are each read back.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { PDFDocument } from "pdf-lib";
import { CHARSET, generateTokens, isValidToken, makeRandom, manifestName, parseOptions, tokenKind } from "../scripts/lib/passport-tokens.mjs";
import { readQr } from "../scripts/lib/qr-read.mjs";
import { crc32 } from "../scripts/lib/zip-store.mjs";
import { root } from "./helpers/load-ts.mjs";

const SCRIPT = path.join(root, "scripts/passport-batch.mjs");
const run = (args) => spawnSync(process.execPath, [SCRIPT, ...args], { cwd: root, encoding: "utf8", timeout: 30_000 });
const BASE_ARGS = ["--city", "HYD", "--year", "26", "--count", "5", "--batch", "BATCH-001-HYD"];

test("charset: 31 characters, no 0, O, 1, I or L, no repeats", () => {
  assert.equal(CHARSET.length, 31);
  assert.equal(new Set(CHARSET).size, 31);
  for (const c of "0O1IL") assert.ok(!CHARSET.includes(c), c);
  assert.match(CHARSET, /^[A-Z2-9]+$/);
});

test("10,000 cadet codes match the format and are unique", () => {
  const { cadet, demo } = generateTokens({ city: "HYD", year: "26", count: 10_000 });
  const re = new RegExp(`^BSAH-HYD-26-[${CHARSET}]{6}$`);
  assert.equal(cadet.length, 10_000);
  assert.equal(new Set(cadet).size, 10_000);
  for (const t of cadet) {
    assert.match(t, re);
    assert.equal(tokenKind(t), "CADET");
  }
  assert.deepEqual(demo, []);
  // Every character of the set turns up, and nothing else does.
  assert.deepEqual([...new Set(cadet.map((t) => t.slice(12)).join(""))].sort().join(""), [...CHARSET].sort().join(""));
  assert.throws(() => generateTokens({ city: "HYD", year: "26", count: 0 }), /count/);
  assert.throws(() => generateTokens({ city: "hyd", year: "26", count: 1 }), /city/);
});

test("demo codes: BSAH-DEMO-YY- plus four characters, unique, kind DEMO", () => {
  const { demo } = generateTokens({ city: "BLR", year: "27", count: 1, demo: 500 });
  assert.equal(demo.length, 500);
  assert.equal(new Set(demo).size, 500);
  for (const t of demo) {
    assert.match(t, new RegExp(`^BSAH-DEMO-27-[${CHARSET}]{4}$`));
    assert.equal(tokenKind(t), "DEMO");
  }
});

test("validity: wrong characters, lengths and prefixes are rejected", () => {
  for (const bad of ["BSAH-HYD-26-8K4M9", "BSAH-HYD-26-8K4M9PP", "BSAH-HYD-26-8K4M0P", "BSAH-HYD-26-8K4MOP", "BSAH-HYD-26-8K4M1P",
    "BSAH-HYD-26-8K4MIP", "BSAH-HYD-26-8K4MLP", "bsah-hyd-26-8k4m9p", "BSAH-HY-26-8K4M9P", "BSAH-HYD-2026-8K4M9P", "BSAH-DEMO-26-8K4M9P",
    "BSAH-DEMO-26-8K4", "XSAH-HYD-26-8K4M9P", " BSAH-HYD-26-8K4M9P", null, 42]) assert.equal(isValidToken(bad), false, String(bad));
  assert.equal(isValidToken("BSAH-HYD-26-8K4M9P"), true);
  assert.equal(isValidToken("BSAH-DEMO-26-8K4M"), true);
});

test("seeded generation is repeatable; unseeded is not; seeded draws are unbiased", () => {
  const a = generateTokens({ city: "HYD", year: "26", count: 50, demo: 5, seed: "00112233445566778899" });
  const b = generateTokens({ city: "HYD", year: "26", count: 50, demo: 5, seed: "00112233445566778899" });
  const c = generateTokens({ city: "HYD", year: "26", count: 50, demo: 5, seed: "99887766554433221100" });
  assert.deepEqual(a, b);
  assert.notDeepEqual(a.cadet, c.cadet);
  assert.notDeepEqual(generateTokens({ city: "HYD", year: "26", count: 50 }).cadet, generateTokens({ city: "HYD", year: "26", count: 50 }).cadet);
  const random = makeRandom("abcdefabcdefabcdef");
  const counts = new Array(31).fill(0);
  for (let i = 0; i < 31_000; i++) counts[random(31)]++;
  for (const n of counts) assert.ok(n > 800 && n < 1200, `bucket ${n}`);
});

test("flags: bad values and unknown flags are rejected", () => {
  const ok = parseOptions([...BASE_ARGS, "--demo", "2"]);
  assert.equal(ok.count, 5);
  assert.equal(ok.demo, 2);
  assert.equal(ok.base, "https://blackstallion.academy");
  assert.equal(ok.seed, undefined);
  assert.deepEqual(parseOptions(["--help"]), { help: true });
  assert.equal(parseOptions([...BASE_ARGS, "--base=https://example.org/"]).base, "https://example.org");
  const set = (flag, value) => {
    const args = [...BASE_ARGS];
    const i = args.indexOf(flag);
    if (i >= 0) args[i + 1] = value;
    else args.push(flag, value);
    return args;
  };
  const bad = [
    [["--city", "HYD", "--year", "26", "--count", "5"], /--batch is required/],
    [[...BASE_ARGS, "--colour", "red"], /unknown flag/],
    [[...BASE_ARGS, "stray"], /unexpected argument/],
    [set("--city", "hyd"), /--city/],
    [set("--city", "HYDE"), /--city/],
    [set("--year", "2026"), /--year/],
    [set("--year", "2a"), /--year/],
    [set("--count", "0"), /--count/],
    [set("--count", "5001"), /--count/],
    [set("--count", "1e3"), /--count/],
    [set("--count", "-5"), /--count/],
    [set("--demo", "501"), /--demo/],
    [set("--batch", "batch-001-hyd"), /--batch/],
    [set("--batch", "BATCH_001"), /--batch/],
    [set("--batch", "BATCH-001-BLR"), /names city BLR/],
    [set("--batch", "BATCH-001-HYD-DEMO"), /--batch/],
    [set("--batch", "BATCH-00000000000000000000000000-HYD"), /at most 35/], // 36 characters
    [set("--base", "http://blackstallion.academy"), /--base/],
    [set("--base", "https://blackstallion.academy/?x=1"), /--base/],
    [set("--base", "not a url"), /--base/],
    [set("--seed", "xyz"), /--seed/],
    [set("--seed", "abcd"), /--seed/],
    [[...BASE_ARGS, "--count", "6"], /given twice/],
    [[...BASE_ARGS, "--dry-run=yes"], /takes no value/],
    [[...BASE_ARGS.slice(0, -1), "--dry-run"], /--batch needs a value/],
  ];
  for (const [args, re] of bad) assert.throws(() => parseOptions(args), re, args.join(" "));
  assert.equal(manifestName("BATCH-001-HYD"), "batch-001-manifest.csv");

  const res = run([...BASE_ARGS, "--count", "nine"]);
  assert.equal(res.status, 2);
  assert.match(res.stderr, /passport-batch: --count/);
  assert.match(res.stderr, /Usage:/);
});

test("crc32 matches the standard check value", () => {
  assert.equal(crc32(Buffer.from("123456789")), 0xcbf43926);
});

/** Lists a ZIP by its central directory: name, CRC, size and local-header offset of every entry. */
function readZipDirectory(buf) {
  const eocd = buf.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  assert.ok(eocd >= 0, "end of central directory");
  const count = buf.readUInt16LE(eocd + 10);
  let p = buf.readUInt32LE(eocd + 16);
  const entries = [];
  for (let i = 0; i < count; i++) {
    assert.equal(buf.readUInt32LE(p), 0x02014b50, "central header signature");
    const method = buf.readUInt16LE(p + 10), crc = buf.readUInt32LE(p + 16), size = buf.readUInt32LE(p + 24);
    const nameLen = buf.readUInt16LE(p + 28), extra = buf.readUInt16LE(p + 30), comment = buf.readUInt16LE(p + 32);
    const offset = buf.readUInt32LE(p + 42);
    const name = buf.toString("utf8", p + 46, p + 46 + nameLen);
    const localNameLen = buf.readUInt16LE(offset + 26), localExtra = buf.readUInt16LE(offset + 28);
    const data = buf.subarray(offset + 30 + localNameLen + localExtra, offset + 30 + localNameLen + localExtra + size);
    entries.push({ name, method, crc, size, data });
    p += 46 + nameLen + extra + comment;
  }
  return entries;
}

/** Rebuilds the matrix from an SVG written as qrPath() squares inside a 4-module quiet zone. */
function matrixFromSvg(svg) {
  const size = Number(/viewBox="0 0 (\d+) \1"/.exec(svg)[1]);
  const n = size - 8;
  const m = Array.from({ length: n }, () => new Array(n).fill(false));
  for (const [, x, y] of svg.matchAll(/M(\d+) (\d+)h1v1h-1z/g)) m[Number(y) - 4][Number(x) - 4] = true;
  return m;
}

test("end to end: 5 cadet + 2 demo codes, every file read back", async (t) => {
  let sharp = null;
  try {
    sharp = (await import("sharp")).default;
  } catch {
    t.skip("sharp is not installed, so the script cannot write PNGs");
    return;
  }
  const tmp = mkdtempSync(path.join(os.tmpdir(), "passport-batch-"));
  t.after(() => rmSync(tmp, { recursive: true, force: true }));
  const args = [...BASE_ARGS, "--demo", "2", "--seed", "00112233445566778899", "--out", tmp, "--dry-run"];
  const res = run(args);
  assert.equal(res.status, 0, res.stderr);
  assert.match(res.stderr, /WARNING --seed/);
  assert.match(res.stdout, /never connects/);
  assert.match(res.stdout, /sha256\s+[0-9a-f]{64}/);
  const dir = path.join(tmp, "BATCH-001-HYD");

  const sql = readFileSync(path.join(dir, "insert.sql"), "utf8");
  const rows = [...sql.matchAll(/^\s+\('(BSAH-[A-Z0-9-]+)', '([A-Z0-9-]+)', '(CADET|DEMO)'\)[,;]?$/gm)];
  assert.equal(rows.length, 7);
  assert.equal((sql.match(/insert into public\.passport_tokens \(token_code, batch_code, kind\) values/g) ?? []).length, 1);
  assert.match(sql, /^begin;$/m);
  assert.match(sql, /raise exception .*already in use/);
  assert.match(sql, /from public\.cadets where passport_code in \(/);
  assert.match(sql, /\);\ncommit;\s*$/);
  assert.doesNotMatch(sql, /on conflict/i, "a duplicate must abort the batch, never be skipped silently");
  assert.equal(rows.filter((r) => r[3] === "CADET" && r[2] === "BATCH-001-HYD").length, 5);
  assert.equal(rows.filter((r) => r[3] === "DEMO" && r[2] === "BATCH-001-HYD-DEMO").length, 2);

  const lines = readFileSync(path.join(dir, "batch-001-manifest.csv"), "utf8").trimEnd().split("\n");
  assert.equal(lines[0], "serial,token_code,kind,qr_svg,qr_png,url");
  const records = lines.slice(1).map((l) => l.split(","));
  assert.equal(records.length, 7);
  assert.deepEqual(records.map((r) => r[0]), ["001", "002", "003", "004", "005", "D01", "D02"]);
  assert.deepEqual(records.map((r) => r[1]), rows.map((r) => r[1]));
  for (const [, token, kind, svgPath, pngPath, url] of records) {
    assert.equal(tokenKind(token), kind);
    assert.equal(url, `https://blackstallion.academy/p/${token}`);
    const svg = readFileSync(path.join(dir, svgPath), "utf8");
    assert.match(svg, /shape-rendering="crispEdges"/);
    assert.match(svg, /width="25mm" height="25mm" viewBox="0 0 49 49"/);
    assert.doesNotMatch(svg, /font|<text|href=/);
    const read = readQr(matrixFromSvg(svg));
    assert.equal(read.text, url);
    assert.equal(read.ecl, "H");
    const meta = await sharp(path.join(dir, pngPath)).metadata();
    assert.equal(meta.density, 600);
    assert.equal(meta.width, 591);
    assert.equal(meta.height, 591);
    const pixels = await sharp(path.join(dir, pngPath)).greyscale().raw().toBuffer();
    assert.deepEqual([...new Set(pixels)].sort((a, b) => a - b), [0, 255], "pure black and white");
  }
  assert.equal(readdirSync(path.join(dir, "qr")).length, 14);

  const mm = 72 / 25.4;
  const cadetPdf = await PDFDocument.load(readFileSync(path.join(dir, "BATCH-001-HYD-print.pdf")));
  assert.equal(cadetPdf.getPageCount(), 5);
  const { width, height } = cadetPdf.getPage(0).getSize();
  assert.ok(Math.abs(width - 100 * mm) < 0.01 && Math.abs(height - 140 * mm) < 0.01, `${width} × ${height}`);
  assert.equal((await PDFDocument.load(readFileSync(path.join(dir, "BATCH-001-HYD-DEMO-print.pdf")))).getPageCount(), 2);

  const zip = readFileSync(path.join(dir, "BATCH-001-HYD.zip"));
  const entries = readZipDirectory(zip);
  const onDisk = [
    ...readdirSync(dir).filter((f) => f !== "qr" && f !== "BATCH-001-HYD.zip"),
    ...readdirSync(path.join(dir, "qr")).map((f) => `qr/${f}`),
  ].map((f) => `BATCH-001-HYD/${f}`);
  assert.deepEqual(entries.map((e) => e.name).sort(), onDisk.sort());
  assert.equal(entries.length, 18); // 14 QR files, the SQL, the manifest and two PDFs
  for (const e of entries) {
    assert.equal(e.method, 0, "stored");
    const file = readFileSync(path.join(tmp, e.name));
    assert.equal(e.size, file.length, e.name);
    assert.equal(e.crc, crc32(file), e.name);
    assert.ok(e.data.equals(file), e.name);
  }

  // The same seed reproduces the same codes; an existing batch folder is not replaced without --force.
  const again = run(args);
  assert.equal(again.status, 1);
  assert.match(again.stderr, /already exists/);
  assert.ok(existsSync(path.join(dir, "insert.sql")));
  const forced = run([...args, "--force"]);
  assert.equal(forced.status, 0, forced.stderr);
  const sql2 = readFileSync(path.join(dir, "insert.sql"), "utf8");
  assert.deepEqual([...sql2.matchAll(/^\s+\('(BSAH-[A-Z0-9-]+)'/gm)].map((m) => m[1]), rows.map((r) => r[1]));
  assert.deepEqual(readdirSync(tmp), ["BATCH-001-HYD"], "no partial folders left behind");
});

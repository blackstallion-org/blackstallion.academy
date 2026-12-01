// Generates website stills with the Gemini API (Nano Banana image models), images only: no video models are ever called.
//
//   node scripts/gemini-image.mjs [jobs.json] --dry-run      print each prompt and the estimated cost, call nothing
//   node scripts/gemini-image.mjs [jobs.json]                generate every job that has no master yet
//   node scripts/gemini-image.mjs [jobs.json] --only a,b     only these job ids
//   node scripts/gemini-image.mjs [jobs.json] --redo a       delete that job's master first and generate it again (a paid retry)
//   node scripts/gemini-image.mjs [jobs.json] --install      no API calls: re-export the shipped WebP + AVIF from existing masters
//   node scripts/gemini-image.mjs [jobs.json] --provider openrouter [--model bytedance-seed/seedream-5-5]
//                                                            same jobs through OpenRouter (key from OPENROUTER_API_KEY or the proxy);
//                                                            Gemini names gain the "google/" prefix; --model overrides every job
//
// Default jobs file: scripts/gemini-jobs.json. Each job: { id, prompt, out, aspect?, suffix?, refs?, model?, size? }.
//   out     the shipped file, e.g. "public/images/fleet/portraits/kesar.webp" (an .avif twin is written beside it)
//   suffix  "photo" | "plate" | "none": the house style line from docs/BLUEPRINT.md Part 8 (default "photo")
//   refs    repo paths of reference images sent with the prompt (uniform, ear shape, the picture being edited)
//
// Cost control: a job whose PNG master already exists in output/gemini/ is never paid for again; --max-calls (default 60) is a
// hard stop; every call is appended to output/gemini/ledger.jsonl with its estimated price. Masters are git-ignored.
// The key is read from GEMINI_API_KEY. In a Claude Code cloud session the network proxy injects it, but Node's fetch only uses
// the proxy when asked: NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt node scripts/gemini-image.mjs
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync, appendFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sharp = createRequire(path.join(root, "package.json"))("sharp");

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const opt = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const jobsFile = path.resolve(root, args.find((a) => a.endsWith(".json")) ?? "scripts/gemini-jobs.json");
const only = opt("--only")?.split(",");
const redo = opt("--redo")?.split(",") ?? [];
const maxCalls = Number(opt("--max-calls") ?? 60);
const concurrency = Number(opt("--concurrency") ?? 4);
const dryRun = flag("--dry-run");
const installOnly = flag("--install");
const provider = opt("--provider") ?? "gemini";
const modelOverride = opt("--model");
if (!["gemini", "openrouter"].includes(provider)) throw new Error(`unknown --provider ${provider}`);

const mastersDir = path.join(root, "output", "gemini");
const ledger = path.join(mastersDir, "ledger.jsonl");

/** House style (docs/BLUEPRINT.md Part 8). Every prompt also ends with the no-lettering line. */
const SUFFIX = {
  photo:
    "Cinematic film still, 35mm anamorphic lens, low-key chiaroscuro, single warm key light from upper left, deep black-brown shadows, warm sepia and antique gold grade, fine dust in the air, heavy film grain, shallow depth of field, photorealistic.",
  plate:
    "An 18th-century Rajput miniature painting of the Marwar school, flat perspective, mineral pigments, burnished gold leaf, fine brushwork, aged paper, dark margins, archival museum photograph of the painting.",
  // 1 Dec 2026 (owner): dark oil paintings behind story text (components/film/PaintedBackdrop.tsx), and subjects for the
  // ordered-dither effect behind the quotations (components/motion/fx/DitherBackdrop.tsx).
  painted:
    "A dark oil painting in the manner of a 19th-century academic master: low-key umber and warm sepia, one warm light source, rich brushwork and visible canvas texture, deep soft shadows. The subject sits in the right third of the frame; the left two thirds fall into calm, low-detail shadow where lines of text will be set.",
  // The same painting with the subject on the left, for sections whose text is set on the right (the /legend 1193 and 1576 beats).
  paintedLeft:
    "A dark oil painting in the manner of a 19th-century academic master: low-key umber and warm sepia, one warm light source, rich brushwork and visible canvas texture, deep soft shadows. The subject sits in the left third of the frame; the right two thirds fall into calm, low-detail shadow where lines of text will be set.",
  dither:
    "A photograph made for an ordered-dither effect: the subject isolated by one hard warm light against a near-black background, strong contrast and clean edges, large areas of pure black, no haze.",
  none: "",
};
const NO_TEXT = "No text, no lettering, no numbers, no logos, no signage, no watermark.";

/** Estimated USD per output image (Gemini API list prices, standard tier, Nov 2026); check the billing page for the real figure. */
const PRICE = {
  "gemini-3.1-flash-image": { "1K": 0.067, "2K": 0.101, "4K": 0.151 },
  "gemini-3.1-flash-lite-image": { "1K": 0.034, "2K": 0.05, "4K": 0.08 },
  "gemini-3-pro-image": { "1K": 0.134, "2K": 0.134, "4K": 0.24 },
  "gemini-2.5-flash-image": { "1K": 0.039, "2K": 0.039, "4K": 0.039 },
  // OpenRouter flat per-image prices (its public model list, 30 Nov 2026); token-priced models fall back to the Gemini estimate.
  "bytedance-seed/seedream-5-5": { "1K": 0.008, "2K": 0.008, "4K": 0.008 },
  "qwen/qwen-image-3-pro": { "1K": 0.003, "2K": 0.003, "4K": 0.003 },
  "x-ai/grok-imagine-image-2.0": { "1K": 0.01, "2K": 0.01, "4K": 0.01 },
};

const spec = JSON.parse(readFileSync(jobsFile, "utf8"));
const defaults = { model: "gemini-3.1-flash-image", size: "2K", aspect: "16:9", suffix: "photo", ...spec.defaults };
const orModel = (m) => (m.includes("/") ? m : `google/${m}`);
const jobs = spec.jobs
  .map((j) => ({ ...defaults, ...j }))
  .map((j) => (modelOverride ? { ...j, model: modelOverride } : j))
  .map((j) => (provider === "openrouter" ? { ...j, model: orModel(j.model) } : j))
  .filter((j) => !only || only.includes(j.id));

const masterOf = (j) => path.join(mastersDir, `${j.id}.png`);
const promptOf = (j) => [j.prompt.trim(), SUFFIX[j.suffix] ?? "", NO_TEXT].filter(Boolean).join(" ");
const priceOf = (j) => (PRICE[j.model] ?? PRICE[j.model.replace(/^google\//, "")])?.[j.size] ?? 0.15;

const MIME = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp" };

async function refPart(rel) {
  const file = path.resolve(root, rel);
  const ext = path.extname(file).toLowerCase();
  // AVIF is not accepted as input; send everything else as is, shrunk so the request stays small.
  const buf = await sharp(file).resize({ width: 1536, height: 1536, fit: "inside", withoutEnlargement: true }).toFormat(ext === ".png" ? "png" : "jpeg", { quality: 90 }).toBuffer();
  return { inlineData: { mimeType: ext === ".png" ? "image/png" : MIME[".jpg"], data: buf.toString("base64") } };
}

class QuotaError extends Error {}

/** OpenRouter: OpenAI-style chat completions with image output; references go in as data URLs. */
async function generateOpenRouter(j) {
  const content = [{ type: "text", text: promptOf(j) }];
  for (const r of j.refs ?? []) {
    const { inlineData } = await refPart(r);
    content.push({ type: "image_url", image_url: { url: `data:${inlineData.mimeType};base64,${inlineData.data}` } });
  }
  const body = {
    model: j.model,
    messages: [{ role: "user", content }],
    modalities: ["image", "text"],
    image_config: { aspect_ratio: j.aspect, image_size: j.size },
    usage: { include: true },
  };
  for (let attempt = 1; ; attempt++) {
    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.OPENROUTER_API_KEY || "proxy-injected"}` },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (res.status === 402) throw new QuotaError(`OpenRouter: ${data?.error?.message ?? "insufficient credits"}`);
    if ((res.status === 429 || res.status >= 500) && attempt < 4) {
      await new Promise((r) => setTimeout(r, 10000 * attempt));
      continue;
    }
    if (res.status === 429) throw new QuotaError(`OpenRouter: ${data?.error?.message ?? "rate limited"}`);
    if (!res.ok) throw new Error(`${j.id}: HTTP ${res.status} ${data?.error?.message ?? ""}`);
    const url = data.choices?.[0]?.message?.images?.[0]?.image_url?.url ?? "";
    const b64 = url.startsWith("data:") ? url.slice(url.indexOf(",") + 1) : null;
    if (!b64) throw new Error(`${j.id}: no image returned (${data.choices?.[0]?.finish_reason ?? "no choice"})`);
    return { buf: Buffer.from(b64, "base64"), usage: data.usage, cost: data.usage?.cost };
  }
}

async function generate(j) {
  if (provider === "openrouter") return generateOpenRouter(j);
  const parts = [{ text: promptOf(j) }];
  for (const r of j.refs ?? []) parts.push(await refPart(r));
  const body = {
    contents: [{ parts }],
    generationConfig: { responseModalities: ["IMAGE"], imageConfig: { aspectRatio: j.aspect, imageSize: j.size } },
  };
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${j.model}:generateContent`;
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY || "proxy-injected" },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (res.status === 429) {
      const msg = data?.error?.message ?? "";
      // "limit: 0" means the project has no image quota at all (free tier): retrying cannot help.
      if (/limit: 0/.test(msg) || attempt >= 4) throw new QuotaError(msg.split("\n")[0] || "quota exceeded");
      await new Promise((r) => setTimeout(r, 15000 * attempt));
      continue;
    }
    if (res.status >= 500 && attempt < 3) {
      await new Promise((r) => setTimeout(r, 5000 * attempt));
      continue;
    }
    if (!res.ok) throw new Error(`${j.id}: HTTP ${res.status} ${data?.error?.message ?? ""}`);
    const img = data.candidates?.[0]?.content?.parts?.find((p) => p.inlineData)?.inlineData;
    if (!img) throw new Error(`${j.id}: no image returned (${data.candidates?.[0]?.finishReason ?? "no candidate"})`);
    return { buf: Buffer.from(img.data, "base64"), usage: data.usageMetadata };
  }
}

/** The shipped copy: WebP q82, long edge at most 2048 px, and its AVIF twin (same settings as scripts/make-still-avif.mjs). */
async function install(j) {
  const out = path.resolve(root, j.out);
  mkdirSync(path.dirname(out), { recursive: true });
  const base = sharp(masterOf(j)).resize({ width: 2048, height: 2048, fit: "inside", withoutEnlargement: true });
  const info = await base.clone().webp({ quality: 82 }).toFile(out);
  await base.clone().avif({ quality: 55, effort: 4, chromaSubsampling: "4:2:0" }).toFile(out.replace(/\.webp$/, ".avif"));
  return `${path.relative(root, out)} ${info.width}x${info.height} ${Math.round(info.size / 1024)} KB`;
}

mkdirSync(mastersDir, { recursive: true });
for (const id of redo) rmSync(path.join(mastersDir, `${id}.png`), { force: true });

const todo = jobs.filter((j) => !existsSync(masterOf(j)));
const estimate = todo.reduce((s, j) => s + priceOf(j), 0);
console.log(`${jobs.length} jobs, ${jobs.length - todo.length} already have a master, ${todo.length} to generate (est. $${estimate.toFixed(2)})`);

if (dryRun) {
  for (const j of todo) console.log(`\n[${j.id}] ${j.model} ${j.size} ${j.aspect} -> ${j.out}\n${promptOf(j)}${j.refs?.length ? `\n  refs: ${j.refs.join(", ")}` : ""}`);
  process.exit(0);
}

if (!installOnly) {
  if (todo.length > maxCalls) {
    console.error(`Refusing: ${todo.length} calls exceeds --max-calls ${maxCalls}.`);
    process.exit(1);
  }
  let stop = null;
  const queue = [...todo];
  const worker = async () => {
    while (queue.length && !stop) {
      const j = queue.shift();
      try {
        const { buf, usage, cost } = await generate(j);
        writeFileSync(masterOf(j), buf);
        // OpenRouter reports the real charge; Gemini's price is the list estimate.
        appendFileSync(ledger, JSON.stringify({ at: new Date().toISOString(), id: j.id, provider, model: j.model, size: j.size, usd: cost ?? priceOf(j), usage }) + "\n");
        console.log(`generated ${j.id}`);
      } catch (e) {
        if (e instanceof QuotaError) stop = e;
        else console.error(String(e.message ?? e));
      }
    }
  };
  await Promise.all(Array.from({ length: Math.min(concurrency, queue.length) }, worker));
  if (stop) {
    console.error(`\nStopped: the ${provider === "gemini" ? "Gemini API" : "OpenRouter API"} refused for quota or credit.\n  ${stop.message}\n${provider === "gemini" ? "Image models have no free-tier quota: enable billing on the key's Google Cloud project (AI Studio -> API keys -> Set up billing), or run with --provider openrouter." : "Add credits to the OpenRouter account, then run this again."} Nothing was charged for the refused call.`);
    process.exitCode = 2;
  }
}

for (const j of jobs) if (existsSync(masterOf(j))) console.log(`installed ${await install(j)}`);
if (existsSync(ledger)) {
  const spent = readFileSync(ledger, "utf8").trim().split("\n").filter(Boolean).map((l) => JSON.parse(l));
  console.log(`ledger: ${spent.length} paid calls, est. $${spent.reduce((s, l) => s + l.usd, 0).toFixed(2)} in total`);
}

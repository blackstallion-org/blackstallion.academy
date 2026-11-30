// Passport token codes for scripts/passport-batch.mjs: the character set, the code formats, a generator and the flag parser.
// Pure functions with no file or network access, so tests/passport-batch.test.mjs can import them directly.
//
// Cadet code   BSAH-<CITY>-<YY>-XXXXXX   six random characters: 31^6 ≈ 887 million codes per city and year
// Demo code    BSAH-DEMO-<YY>-XXXX       four random characters: 31^4 = 923,521 codes per year
import { createHmac, randomInt } from "node:crypto";

// The founder's set without the look-alikes 0, O, 1 and I. His written string also contained L, which is dropped here
// because a printed L is read as 1 or I; the result is 23 letters and the digits 2–9, 31 characters in all.
export const CHARSET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
export const CADET_RANDOM = 6;
export const DEMO_RANDOM = 4;
export const MAX_COUNT = 5000;
export const MAX_DEMO = 500;

const CLASS = `[${CHARSET}]`;
const CADET_RE = new RegExp(`^BSAH-[A-Z]{3}-\\d{2}-${CLASS}{${CADET_RANDOM}}$`);
const DEMO_RE = new RegExp(`^BSAH-DEMO-\\d{2}-${CLASS}{${DEMO_RANDOM}}$`);

/** "CADET", "DEMO" or null. */
export function tokenKind(token) {
  if (typeof token !== "string") return null;
  if (DEMO_RE.test(token)) return "DEMO";
  if (CADET_RE.test(token)) return "CADET";
  return null;
}
export const isValidToken = (token) => tokenKind(token) !== null;

/**
 * A source of uniform integers in [0, n). Without a seed it is crypto.randomInt (the operating system's CSPRNG, no modulo
 * bias). A seed (hex) gives a deterministic HMAC-SHA256 counter stream with rejection sampling, for tests only: codes made
 * from a known seed can be guessed, so the batch script prints a warning whenever one is used.
 */
export function makeRandom(seed) {
  if (seed === undefined) return (n) => randomInt(n);
  const key = Buffer.from(seed, "hex");
  let counter = 0;
  let pool = Buffer.alloc(0);
  let at = 0;
  const nextByte = () => {
    if (at >= pool.length) {
      const block = Buffer.alloc(8);
      block.writeBigUInt64BE(BigInt(counter++));
      pool = createHmac("sha256", key).update(block).digest();
      at = 0;
    }
    return pool[at++];
  };
  return (n) => {
    if (!Number.isInteger(n) || n < 1 || n > 256) throw new RangeError("seeded random supports 1 ≤ n ≤ 256");
    const limit = 256 - (256 % n); // reject the top partial range so every residue is equally likely
    for (;;) {
      const b = nextByte();
      if (b < limit) return b % n;
    }
  };
}

const randomPart = (random, length) => Array.from({ length }, () => CHARSET[random(CHARSET.length)]).join("");

/**
 * Unique cadet and demo codes for one batch.
 * @returns {{ cadet: string[], demo: string[] }} in generation order
 */
export function generateTokens({ city, year, count, demo = 0, seed }) {
  if (!/^[A-Z]{3}$/.test(city ?? "")) throw new RangeError("city must be three capital letters (e.g. HYD)");
  if (!/^\d{2}$/.test(year ?? "")) throw new RangeError("year must be two digits (e.g. 26)");
  // The flag parser holds a print batch to MAX_COUNT; the generator itself allows more (tests draw 10,000 at once).
  if (!Number.isInteger(count) || count < 1 || count > 100_000) throw new RangeError("count must be a whole number from 1 to 100000");
  if (!Number.isInteger(demo) || demo < 0 || demo > MAX_DEMO) throw new RangeError(`demo must be a whole number from 0 to ${MAX_DEMO}`);
  const random = makeRandom(seed);
  const draw = (prefix, length, wanted) => {
    const seen = new Set();
    while (seen.size < wanted) seen.add(prefix + randomPart(random, length)); // a repeat is simply drawn again
    return [...seen];
  };
  return {
    cadet: draw(`BSAH-${city}-${year}-`, CADET_RANDOM, count),
    demo: draw(`BSAH-DEMO-${year}-`, DEMO_RANDOM, demo),
  };
}

export const USAGE = `Usage: node scripts/passport-batch.mjs --city HYD --year 26 --count 100 --batch BATCH-001-HYD [options]

  --city <AAA>      three-letter city code printed in every cadet code (required)
  --year <YY>       two-digit intake year (required)
  --count <n>       cadet codes to make, 1–${MAX_COUNT} (required)
  --batch <CODE>    batch code, e.g. BATCH-001-HYD; capitals, digits and hyphens (required)
  --demo <n>        demo codes to make as well, 0–${MAX_DEMO} (default 0); they go in batch <CODE>-DEMO
  --out <dir>       output folder (default output/passports in the repository); files go in <dir>/<CODE>/
  --base <url>      site address encoded in the QR codes (default https://blackstallion.academy)
  --seed <hex>      TESTS ONLY: makes the codes repeatable, and therefore guessable. Never use for a real batch.
  --force           replace an existing <dir>/<CODE>/ folder (its codes are lost unless insert.sql was already run)
  --dry-run         accepted for clarity; the script never connects to a database in any case
  --help            this text`;

/** Parses argv (without node and the script path). Returns options, or { help: true }. Throws RangeError on bad input. */
export function parseOptions(argv) {
  const valueFlags = new Set(["city", "year", "count", "batch", "demo", "out", "base", "seed"]);
  const boolFlags = new Set(["force", "dry-run", "help"]);
  const raw = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    const m = /^--([a-z-]+)(?:=(.*))?$/.exec(arg);
    if (!m) throw new RangeError(`unexpected argument: ${arg}`);
    const [, name, inline] = m;
    if (boolFlags.has(name)) {
      if (inline !== undefined) throw new RangeError(`--${name} takes no value`);
      raw[name] = true;
    } else if (valueFlags.has(name)) {
      const value = inline ?? argv[++i];
      if (value === undefined || (inline === undefined && value.startsWith("--"))) throw new RangeError(`--${name} needs a value`);
      if (name in raw) throw new RangeError(`--${name} given twice`);
      raw[name] = value;
    } else throw new RangeError(`unknown flag: --${name}`);
  }
  if (raw.help) return { help: true };
  for (const name of ["city", "year", "count", "batch"]) if (raw[name] === undefined) throw new RangeError(`--${name} is required`);

  const city = raw.city;
  if (!/^[A-Z]{3}$/.test(city)) throw new RangeError("--city must be three capital letters, e.g. HYD");
  const year = raw.year;
  if (!/^\d{2}$/.test(year)) throw new RangeError("--year must be two digits, e.g. 26");
  const whole = (name, max, min) => {
    if (!/^\d+$/.test(raw[name])) throw new RangeError(`--${name} must be a whole number`);
    const n = Number(raw[name]);
    if (n < min || n > max) throw new RangeError(`--${name} must be from ${min} to ${max}`);
    return n;
  };
  const count = whole("count", MAX_COUNT, 1);
  const demo = raw.demo === undefined ? 0 : whole("demo", MAX_DEMO, 0);
  const batch = raw.batch;
  if (!/^[A-Z0-9]+(?:-[A-Z0-9]+){1,4}$/.test(batch) || batch.length > 35 || batch.endsWith("-DEMO"))
    // 35 so that the demo batch <CODE>-DEMO stays within passport_tokens.batch_code's 40-character limit
    throw new RangeError("--batch must be capitals, digits and single hyphens, two to five parts, at most 35 characters, e.g. BATCH-001-HYD");
  const last = batch.split("-").at(-1);
  if (/^[A-Z]{3}$/.test(last) && last !== city) throw new RangeError(`--batch ${batch} names city ${last} but --city is ${city}`);

  let base = (raw.base ?? "https://blackstallion.academy").replace(/\/+$/, "");
  let url;
  try {
    url = new URL(base);
  } catch {
    throw new RangeError(`--base is not a web address: ${raw.base}`);
  }
  const local = url.hostname === "localhost" || url.hostname === "127.0.0.1";
  if (!(url.protocol === "https:" || (url.protocol === "http:" && local)) || url.search || url.hash || url.username)
    throw new RangeError("--base must be an https:// address with no query, fragment or login");
  base = url.origin + url.pathname.replace(/\/+$/, "");

  const seed = raw.seed;
  if (seed !== undefined && !/^(?:[0-9a-fA-F]{2}){8,64}$/.test(seed)) throw new RangeError("--seed must be 16–128 hex digits");

  return { city, year, count, demo, batch, out: raw.out ?? null, base, seed, force: !!raw.force, dryRun: !!raw["dry-run"] };
}

/** BATCH-001-HYD → batch-001-manifest.csv (the first two parts of the batch code, lower-cased). */
export const manifestName = (batch) => `${batch.split("-").slice(0, 2).join("-").toLowerCase()}-manifest.csv`;

// lib/qr.ts error-correction levels L/M/Q/H. Level M (the default, used by the Passport QR seal) must stay byte-identical
// to the encoder before levels existed; every level must hold exactly the ISO/IEC 18004 byte capacities; and every
// matrix must read back through scripts/lib/qr-read.mjs, an independent reader that checks the format bits, each
// Reed–Solomon block's syndrome and the data segment.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import test from "node:test";
import { readQr } from "../scripts/lib/qr-read.mjs";
import { loadTs } from "./helpers/load-ts.mjs";

const { encodeQr, qrPath, qrByteCapacity } = await loadTs("lib/qr.ts");
const LEVELS = ["L", "M", "Q", "H"];
const bitsOf = (m) => m.map((row) => row.map((b) => (b ? 1 : 0)).join("")).join("\n");
const hash = (s) => createHash("sha256").update(s).digest("hex");

// ISO/IEC 18004 table 7: byte-mode capacity (characters) for versions 1–10.
const ISO_BYTE_CAPACITY = {
  L: [17, 32, 53, 78, 106, 134, 154, 192, 230, 271],
  M: [14, 26, 42, 62, 84, 106, 122, 152, 180, 213],
  Q: [11, 20, 32, 46, 60, 74, 86, 108, 130, 151],
  H: [7, 14, 24, 34, 44, 58, 64, 84, 98, 119],
};

test("level M output is byte-identical to the encoder before levels were added", () => {
  // Snapshot taken from lib/qr.ts as it stood before this change: [modules, sha256 of the matrix, sha256 prefix of qrPath().d].
  const snapshot = [
    ["https://blackstallion.academy/verify", 29, "d99b5edd88fe96ae6fc8171d08a5a37e36b773a1f0a95746f1543593db2f6eb4", "cf7c8041a1380ef0"],
    ["https://blackstallion.academy/verify/BSAH-HYD-26-8K4M9P", 33, "5facec1ddf9e693a463a886bd798fa229907758f698d7535b85816b613f6f2c1", "454f363417eb4e73"],
    ["A", 21, "bc9009ae87ca68f1d256b69eb26362086d73d9f0b95f1e9f3dccae752626c3b6", "c53b874888694e49"],
    ["hello world", 21, "851bd1031e2539fc5e015f26d9096341dd6514602a440a5806dd968b7c1c2355", "1b866457a4221e3d"],
    ["z".repeat(85), 41, "d47ef849302399ac362ca65f31bd3d008f8598dec3b410b3e50320eabc8b2360", "9075dc22b80af91e"],
    ["w".repeat(130), 49, "90d57e378ae195f89511046fd39213692e4631438cab2e081517cc93419170e4", "af7316ec1b4fe50c"],
    ["r".repeat(175), 53, "6fbd4ef50a5cf2504b5c508b752fc981b5d5e9e033bd0e396379bebe362b2474", "82910f83f6b36f64"],
    ["u".repeat(213), 57, "71b101821b23b905629d0e48b7416393ff59936c2253b3a348936450c7f333eb", "e2a3e6c6aa330957"],
  ];
  for (const [text, size, matrixHash, pathHash] of snapshot) {
    for (const m of [encodeQr(text), encodeQr(text, {}), encodeQr(text, { ecl: "M" })]) {
      assert.equal(m.length, size, text);
      assert.equal(hash(bitsOf(m)), matrixHash, `matrix changed for ${text.slice(0, 40)}`);
      assert.equal(hash(qrPath(m).d).slice(0, 16), pathHash, `QrSeal path changed for ${text.slice(0, 40)}`);
    }
  }
  assert.throws(() => encodeQr("u".repeat(214)), /too long/);
});

test("capacities match the ISO table and the matrix grows one version at a time", () => {
  for (const ecl of LEVELS) {
    ISO_BYTE_CAPACITY[ecl].forEach((cap, i) => {
      const ver = i + 1;
      assert.equal(qrByteCapacity(ver, ecl), cap, `${ecl} v${ver}`);
      assert.equal(encodeQr("x".repeat(cap), { ecl }).length, ver * 4 + 17, `${ecl}: ${cap} bytes fit version ${ver}`);
      if (ver < 10) assert.equal(encodeQr("x".repeat(cap + 1), { ecl }).length, ver * 4 + 21, `${ecl}: ${cap + 1} bytes need version ${ver + 1}`);
    });
    const max = ISO_BYTE_CAPACITY[ecl][9];
    assert.throws(() => encodeQr("x".repeat(max + 1), { ecl }), new RegExp(`too long: ${max + 1} bytes; level ${ecl} holds at most ${max}`));
    // Capacity is counted in UTF-8 bytes, not characters.
    assert.throws(() => encodeQr("€".repeat(Math.floor(max / 3) + 1), { ecl }), /too long/);
  }
  // A higher level never fits more than a lower one.
  for (let v = 1; v <= 10; v++) assert.ok(qrByteCapacity(v, "L") > qrByteCapacity(v, "M") && qrByteCapacity(v, "M") > qrByteCapacity(v, "Q") && qrByteCapacity(v, "Q") > qrByteCapacity(v, "H"));
  assert.throws(() => encodeQr("x", { ecl: "X" }), /Unknown QR error-correction level/);
});

test("format information carries the level bits (L=01, M=00, Q=11, H=10)", () => {
  const want = { L: 0b01, M: 0b00, Q: 0b11, H: 0b10 };
  for (const ecl of LEVELS) {
    const m = encodeQr("https://blackstallion.academy/verify", { ecl });
    // Top-left copy: bits 14 … 9 run along row 8 from column 0; the two level bits are the top two, masked by 0b10.
    const bit14 = m[8][0] ? 1 : 0, bit13 = m[8][1] ? 1 : 0;
    assert.equal(((bit14 << 1) | bit13) ^ 0b10, want[ecl], ecl);
    assert.equal(readQr(m).ecl, ecl);
  }
});

test("every level and version reads back: zero Reed–Solomon syndromes and the original text", () => {
  for (const ecl of LEVELS) {
    for (let v = 1; v <= 10; v++) {
      const cap = ISO_BYTE_CAPACITY[ecl][v - 1];
      for (const len of [cap, Math.max(1, cap - 3)]) {
        const text = Array.from({ length: len }, (_, i) => "BSAH-hyd/26?=_.~"[(i * 7 + v) % 16]).join("");
        const m = encodeQr(text, { ecl });
        const r = readQr(m);
        assert.equal(r.text, text, `${ecl} v${v} len ${len}`);
        assert.equal(r.ecl, ecl);
        assert.equal(r.version, (m.length - 17) / 4);
      }
    }
    const utf8 = "Rāṭhoṛ · घोड़ा · 馬";
    assert.equal(readQr(encodeQr(utf8, { ecl })).text, utf8);
  }
  // Masks other than 0 must occur (mask selection still runs per level).
  const masks = new Set(LEVELS.flatMap((ecl) => ["a", "bb", "hello", "https://x.y/z", "0123456789"].map((t) => readQr(encodeQr(t, { ecl })).mask)));
  assert.ok(masks.size > 2, `masks seen: ${[...masks]}`);
});

test("the reader rejects a damaged matrix", () => {
  const m = encodeQr("https://blackstallion.academy/p/BSAH-HYD-26-8K4M9P", { ecl: "H" });
  const flipped = m.map((row) => [...row]);
  const n = m.length;
  flipped[n - 1][n - 1] = !flipped[n - 1][n - 1]; // first data module
  assert.throws(() => readQr(flipped), /Reed–Solomon|pad|terminator|mode/);
  const badFormat = m.map((row) => [...row]);
  badFormat[8][0] = !badFormat[8][0];
  assert.throws(() => readQr(badFormat), /format information/);
});

test("a passport URL fits level H at version 6 (41 modules), printable at 25 mm", () => {
  const url = "https://blackstallion.academy/p/BSAH-HYD-26-8K4M9P"; // 50 bytes; level H holds 44 at version 5, 58 at version 6
  const m = encodeQr(url, { ecl: "H" });
  const r = readQr(m);
  assert.equal(r.text, url);
  assert.equal(r.ecl, "H");
  assert.equal(r.version, 6);
  assert.equal(m.length, 41);
  const moduleMm = 25 / (m.length + 8);
  assert.ok(moduleMm >= 0.5, `module ${moduleMm.toFixed(3)} mm`);
});

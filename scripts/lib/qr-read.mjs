// Reads a QR matrix back (ISO/IEC 18004, byte mode, versions 1–10, levels L/M/Q/H) and proves it is sound: both copies of
// the format information decode without error, every Reed–Solomon block has a zero syndrome, and the data segment parses
// to UTF-8 text. It works only from the matrix and its own copy of the ISO tables (it shares no code with lib/qr.ts), so it
// is an independent check of the encoder. scripts/passport-batch.mjs reads back every code before it writes a print file;
// tests/qr-levels.test.mjs and tests/passport-batch.test.mjs use it too. It is not a camera decoder: the matrix must be exact.

const FORMAT_LEVEL = { 0b01: "L", 0b00: "M", 0b11: "Q", 0b10: "H" };
// ISO/IEC 18004 table 9, versions 1–10 (index 0 unused): [error-correction codewords per block, number of blocks].
const ECC = {
  L: [null, [7, 1], [10, 1], [15, 1], [20, 1], [26, 1], [18, 2], [20, 2], [24, 2], [30, 2], [18, 4]],
  M: [null, [10, 1], [16, 1], [26, 1], [18, 2], [24, 2], [16, 4], [18, 4], [22, 4], [22, 5], [26, 5]],
  Q: [null, [13, 1], [22, 1], [18, 2], [26, 2], [18, 4], [24, 4], [18, 6], [22, 6], [20, 8], [24, 8]],
  H: [null, [17, 1], [28, 1], [22, 2], [16, 4], [22, 4], [28, 4], [26, 5], [26, 6], [24, 8], [28, 8]],
};
// Annex E: alignment-pattern centres.
const ALIGN = [null, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];
// Mask conditions with i = row, j = column (table 10).
const MASKS = [
  (i, j) => (i + j) % 2 === 0,
  (i) => i % 2 === 0,
  (i, j) => j % 3 === 0,
  (i, j) => (i + j) % 3 === 0,
  (i, j) => (Math.floor(i / 2) + Math.floor(j / 3)) % 2 === 0,
  (i, j) => ((i * j) % 2) + ((i * j) % 3) === 0,
  (i, j) => (((i * j) % 2) + ((i * j) % 3)) % 2 === 0,
  (i, j) => (((i + j) % 2) + ((i * j) % 3)) % 2 === 0,
];

// GF(256) with the QR polynomial x^8 + x^4 + x^3 + x^2 + 1.
const EXP = new Array(512);
const LOG = new Array(256);
for (let i = 0, x = 1; i < 255; i++) {
  EXP[i] = x;
  LOG[x] = i;
  x <<= 1;
  if (x & 0x100) x ^= 0x11d;
}
for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
const gfMul = (a, b) => (a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]]);

function bch(value, poly, polyDegree) {
  let rem = value << polyDegree;
  for (let bit = 31; bit >= polyDegree; bit--) if ((rem >>> bit) & 1) rem ^= poly << (bit - polyDegree);
  return (value << polyDegree) | rem;
}
const popcount = (v) => v.toString(2).replace(/0/g, "").length;

/** Which modules are function patterns (finders, separators, format, timing, alignment, version, dark module). */
function functionMap(version) {
  const n = version * 4 + 17;
  const fn = Array.from({ length: n }, () => new Array(n).fill(false));
  const mark = (x0, y0, w, h) => {
    for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) if (x >= 0 && y >= 0 && x < n && y < n) fn[y][x] = true;
  };
  mark(0, 0, 9, 9);
  mark(n - 8, 0, 8, 9);
  mark(0, n - 8, 9, 8);
  mark(6, 0, 1, n);
  mark(0, 6, n, 1);
  const centres = ALIGN[version];
  for (const cy of centres)
    for (const cx of centres) {
      const last = centres.length - 1;
      if ((cx === 6 && cy === 6) || (cx === centres[last] && cy === 6) || (cx === 6 && cy === centres[last])) continue;
      mark(cx - 2, cy - 2, 5, 5);
    }
  if (version >= 7) {
    mark(n - 11, 0, 3, 6);
    mark(0, n - 11, 6, 3);
  }
  return fn;
}

/** Reads the two 15-bit format copies; returns { ecl, mask } or throws if either copy is not an exact codeword. */
function readFormat(m) {
  const n = m.length;
  const at = (x, y) => (m[y][x] ? 1 : 0);
  let a = 0, b = 0;
  // Copy 1 around the top-left finder, bit 0 first.
  const copy1 = [[8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8], [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]];
  copy1.forEach(([x, y], i) => (a |= at(x, y) << i));
  // Copy 2: bits 0–7 along the top-right finder's bottom edge, 8–14 down the bottom-left finder's right edge.
  for (let i = 0; i < 8; i++) b |= at(n - 1 - i, 8) << i;
  for (let i = 8; i < 15; i++) b |= at(8, n - 15 + i) << i;
  if (!m[n - 8][8]) throw new Error("dark module missing");
  for (let data = 0; data < 32; data++) {
    const code = bch(data, 0x537, 10) ^ 0x5412;
    if (code === a && code === b) return { ecl: FORMAT_LEVEL[data >>> 3], mask: data & 7 };
  }
  throw new Error(`format information is not a valid codeword (copy 1 ${a.toString(2)}, copy 2 ${b.toString(2)})`);
}

function readVersionInfo(m, version) {
  const n = m.length;
  let a = 0, b = 0;
  for (let i = 0; i < 18; i++) {
    const p = n - 11 + (i % 3), q = Math.floor(i / 3);
    a |= (m[q][p] ? 1 : 0) << i; // top-right block
    b |= (m[p][q] ? 1 : 0) << i; // bottom-left block
  }
  const want = bch(version, 0x1f25, 12);
  if (a !== want || b !== want) throw new Error(`version information does not match version ${version}`);
}

/**
 * Reads a matrix (rows of booleans, true = dark, no quiet zone) and returns
 * { version, ecl, mask, text, blocks, dataCodewords }. Throws on any defect.
 */
export function readQr(m) {
  const n = m.length;
  if (!m.every((row) => row.length === n)) throw new Error("matrix is not square");
  const version = (n - 17) / 4;
  if (!Number.isInteger(version) || version < 1 || version > 10) throw new Error(`unsupported matrix size ${n}`);
  const { ecl, mask } = readFormat(m);
  if (version >= 7) readVersionInfo(m, version);
  const fn = functionMap(version);

  // Unmask and read the data region in the two-column zigzag, right to left, skipping the vertical timing column.
  const bits = [];
  let upward = true;
  for (let right = n - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let k = 0; k < n; k++) {
      const y = upward ? n - 1 - k : k;
      for (const x of [right, right - 1]) {
        if (fn[y][x]) continue;
        bits.push(m[y][x] !== MASKS[mask](y, x) ? 1 : 0);
      }
    }
    upward = !upward;
  }
  const total = Math.floor(bits.length / 8);
  const codewords = [];
  for (let i = 0; i < total; i++) codewords.push(bits.slice(i * 8, i * 8 + 8).reduce((v, bit) => (v << 1) | bit, 0));

  // De-interleave into blocks: short blocks first, each long block one data codeword longer.
  const [eccLen, numBlocks] = ECC[ecl][version];
  const shortLen = Math.floor(total / numBlocks);
  const numShort = numBlocks - (total % numBlocks);
  const dataLen = (j) => shortLen - eccLen + (j < numShort ? 0 : 1);
  const blocks = Array.from({ length: numBlocks }, () => []);
  let k = 0;
  for (let i = 0; i < shortLen - eccLen + 1; i++)
    for (let j = 0; j < numBlocks; j++) if (i < dataLen(j)) blocks[j].push(codewords[k++]);
  for (let i = 0; i < eccLen; i++) for (let j = 0; j < numBlocks; j++) blocks[j].push(codewords[k++]);
  if (k !== total) throw new Error("codeword count mismatch");

  // Each block must be a Reed–Solomon codeword: zero syndrome at α^0 … α^(ecc-1).
  blocks.forEach((blk, j) => {
    for (let i = 0; i < eccLen; i++) {
      let s = 0;
      for (const c of blk) s = gfMul(s, EXP[i]) ^ c;
      if (s !== 0) throw new Error(`Reed–Solomon syndrome ${i} of block ${j} is ${s}, not 0`);
    }
  });

  const data = blocks.flatMap((blk, j) => blk.slice(0, dataLen(j)));
  const stream = data.flatMap((byte) => Array.from({ length: 8 }, (_, i) => (byte >>> (7 - i)) & 1));
  let p = 0;
  const take = (len) => {
    let v = 0;
    for (let i = 0; i < len; i++) v = (v << 1) | stream[p++];
    return v;
  };
  const mode = take(4);
  if (mode !== 0b0100) throw new Error(`expected byte mode, found mode ${mode.toString(2)}`);
  const count = take(version < 10 ? 8 : 16);
  if (p + count * 8 > stream.length) throw new Error("character count runs past the data");
  const bytes = Uint8Array.from({ length: count }, () => take(8));
  // Terminator (up to four zero bits), zero fill to a byte boundary, then 0xEC 0x11 padding.
  const term = Math.min(4, stream.length - p);
  if (take(term) !== 0) throw new Error("terminator is not zero");
  if (p % 8 && take(8 - (p % 8)) !== 0) throw new Error("bit padding is not zero");
  for (let pad = 0xec; p < stream.length; pad ^= 0xec ^ 0x11) if (take(8) !== pad) throw new Error("pad codewords are wrong");
  const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  return { version, ecl, mask, text, blocks: numBlocks, dataCodewords: data.length };
}

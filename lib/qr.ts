/**
 * Minimal QR Code encoder (ISO/IEC 18004): byte mode, error-correction levels L, M, Q and H (default M), versions 1–10,
 * automatic mask selection. Enough for short verification URLs; no dependency.
 * Algorithm after Project Nayuki's reference implementation (MIT), reduced to what we need.
 */

/** Error-correction level: L ≈ 7 %, M ≈ 15 %, Q ≈ 25 %, H ≈ 30 % of codewords recoverable. */
export type QrEcl = "L" | "M" | "Q" | "H";

/** Per level: the 2-bit format-information code (ISO/IEC 18004 table 12), and for versions 1–10 (index 0 unused)
 *  the error-correction codewords per block and the number of blocks (table 9). */
const LEVELS: Record<QrEcl, { formatBits: number; eccPerBlock: number[]; numBlocks: number[] }> = {
  L: { formatBits: 0b01, eccPerBlock: [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18], numBlocks: [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4] },
  M: { formatBits: 0b00, eccPerBlock: [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26], numBlocks: [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5] },
  Q: { formatBits: 0b11, eccPerBlock: [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24], numBlocks: [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8] },
  H: { formatBits: 0b10, eccPerBlock: [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28], numBlocks: [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8] },
};
export const QR_MAX_VERSION = 10;

function numRawDataModules(ver: number): number {
  let result = (16 * ver + 128) * ver + 64;
  if (ver >= 2) {
    const numAlign = Math.floor(ver / 7) + 2;
    result -= (25 * numAlign - 10) * numAlign - 55;
    if (ver >= 7) result -= 36;
  }
  return result;
}
const numDataCodewords = (ver: number, ecl: QrEcl) =>
  Math.floor(numRawDataModules(ver) / 8) - LEVELS[ecl].eccPerBlock[ver] * LEVELS[ecl].numBlocks[ver];

/** Largest byte-mode payload (in UTF-8 bytes) that fits a version at a level. */
export function qrByteCapacity(ver: number, ecl: QrEcl = "M"): number {
  return Math.floor((numDataCodewords(ver, ecl) * 8 - 4 - (ver < 10 ? 8 : 16)) / 8);
}

/* ------------------------------------------------ Reed–Solomon over GF(256) */
function rsMul(x: number, y: number): number {
  let z = 0;
  for (let i = 7; i >= 0; i--) {
    z = (z << 1) ^ ((z >>> 7) * 0x11d);
    z ^= ((y >>> i) & 1) * x;
  }
  return z & 0xff;
}
function rsDivisor(degree: number): number[] {
  const result = new Array(degree).fill(0);
  result[degree - 1] = 1;
  let root = 1;
  for (let i = 0; i < degree; i++) {
    for (let j = 0; j < result.length; j++) {
      result[j] = rsMul(result[j], root);
      if (j + 1 < result.length) result[j] ^= result[j + 1];
    }
    root = rsMul(root, 0x02);
  }
  return result;
}
function rsRemainder(data: number[], divisor: number[]): number[] {
  const result = divisor.map(() => 0);
  for (const b of data) {
    const factor = b ^ (result.shift() as number);
    result.push(0);
    divisor.forEach((coef, i) => (result[i] ^= rsMul(coef, factor)));
  }
  return result;
}

/* ------------------------------------------------ matrix */
export type QrMatrix = boolean[][];

/** Encodes `text` (UTF-8, byte mode) in the smallest version 1–10 that fits at the chosen level (default M). */
export function encodeQr(text: string, { ecl = "M" }: { ecl?: QrEcl } = {}): QrMatrix {
  if (!Object.hasOwn(LEVELS, ecl)) throw new Error(`Unknown QR error-correction level: ${String(ecl)}`);
  const bytes = Array.from(new TextEncoder().encode(text));
  let ver = 1;
  for (; ver <= QR_MAX_VERSION; ver++) {
    const bits = 4 + (ver < 10 ? 8 : 16) + bytes.length * 8;
    if (bits <= numDataCodewords(ver, ecl) * 8) break;
  }
  if (ver > QR_MAX_VERSION)
    throw new Error(`QR payload too long: ${bytes.length} bytes; level ${ecl} holds at most ${qrByteCapacity(QR_MAX_VERSION, ecl)} (version ${QR_MAX_VERSION})`);

  // data bits
  const bb: number[] = [];
  const append = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) bb.push((val >>> i) & 1);
  };
  append(0x4, 4);
  append(bytes.length, ver < 10 ? 8 : 16);
  bytes.forEach((b) => append(b, 8));
  const cap = numDataCodewords(ver, ecl) * 8;
  append(0, Math.min(4, cap - bb.length));
  append(0, (8 - (bb.length % 8)) % 8);
  for (let pad = 0xec; bb.length < cap; pad ^= 0xec ^ 0x11) append(pad, 8);
  const data: number[] = [];
  for (let i = 0; i < bb.length; i += 8) data.push(parseInt(bb.slice(i, i + 8).join(""), 2));

  // blocks + ecc, interleaved
  const numBlocks = LEVELS[ecl].numBlocks[ver];
  const eccLen = LEVELS[ecl].eccPerBlock[ver];
  const rawCodewords = Math.floor(numRawDataModules(ver) / 8);
  const numShort = numBlocks - (rawCodewords % numBlocks);
  const shortLen = Math.floor(rawCodewords / numBlocks);
  const div = rsDivisor(eccLen);
  const blocks: number[][] = [];
  for (let i = 0, k = 0; i < numBlocks; i++) {
    const dat = data.slice(k, k + shortLen - eccLen + (i < numShort ? 0 : 1));
    k += dat.length;
    const ecc = rsRemainder(dat, div);
    if (i < numShort) dat.push(0);
    blocks.push(dat.concat(ecc));
  }
  const codewords: number[] = [];
  for (let i = 0; i < blocks[0].length; i++)
    blocks.forEach((blk, j) => {
      if (i !== shortLen - eccLen || j >= numShort) codewords.push(blk[i]);
    });

  const size = ver * 4 + 17;
  const mods: boolean[][] = Array.from({ length: size }, () => new Array(size).fill(false));
  const fn: boolean[][] = Array.from({ length: size }, () => new Array(size).fill(false));
  const set = (x: number, y: number, dark: boolean) => {
    mods[y][x] = dark;
    fn[y][x] = true;
  };

  // timing
  for (let i = 0; i < size; i++) {
    set(6, i, i % 2 === 0);
    set(i, 6, i % 2 === 0);
  }
  // finders
  const finder = (x: number, y: number) => {
    for (let dy = -4; dy <= 4; dy++)
      for (let dx = -4; dx <= 4; dx++) {
        const d = Math.max(Math.abs(dx), Math.abs(dy));
        const xx = x + dx, yy = y + dy;
        if (xx >= 0 && xx < size && yy >= 0 && yy < size) set(xx, yy, d !== 2 && d !== 4);
      }
  };
  finder(3, 3);
  finder(size - 4, 3);
  finder(3, size - 4);
  // alignment
  if (ver > 1) {
    const numAlign = Math.floor(ver / 7) + 2;
    const step = Math.floor((ver * 8 + numAlign * 3 + 5) / (numAlign * 4 - 4)) * 2;
    const pos = [6];
    for (let i = size - 7; pos.length < numAlign; i -= step) pos.splice(1, 0, i);
    pos.forEach((ax, i) =>
      pos.forEach((ay, j) => {
        if ((i === 0 && j === 0) || (i === 0 && j === numAlign - 1) || (i === numAlign - 1 && j === 0)) return;
        for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
      }),
    );
  }
  // reserve format + version areas (filled later)
  const drawFormat = (mask: number) => {
    const dataBits = (LEVELS[ecl].formatBits << 3) | mask;
    let rem = dataBits;
    for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
    const bits = ((dataBits << 10) | rem) ^ 0x5412;
    const bit = (i: number) => ((bits >>> i) & 1) !== 0;
    for (let i = 0; i <= 5; i++) set(8, i, bit(i));
    set(8, 7, bit(6));
    set(8, 8, bit(7));
    set(7, 8, bit(8));
    for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i));
    for (let i = 0; i < 8; i++) set(size - 1 - i, 8, bit(i));
    for (let i = 8; i < 15; i++) set(8, size - 15 + i, bit(i));
    set(8, size - 8, true);
  };
  drawFormat(0);
  if (ver >= 7) {
    let rem = ver;
    for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
    const bits = (ver << 12) | rem;
    for (let i = 0; i < 18; i++) {
      const b = ((bits >>> i) & 1) !== 0;
      const a = size - 11 + (i % 3), c = Math.floor(i / 3);
      set(a, c, b);
      set(c, a, b);
    }
  }

  // place codewords (zigzag)
  let i = 0;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < size; vert++)
      for (let j = 0; j < 2; j++) {
        const x = right - j;
        const upward = ((right + 1) & 2) === 0;
        const y = upward ? size - 1 - vert : vert;
        if (!fn[y][x] && i < codewords.length * 8) {
          mods[y][x] = ((codewords[i >>> 3] >>> (7 - (i & 7))) & 1) !== 0;
          i++;
        }
      }
  }

  // choose mask by penalty
  const maskFn = (m: number, x: number, y: number) =>
    [
      (x + y) % 2 === 0,
      y % 2 === 0,
      x % 3 === 0,
      (x + y) % 3 === 0,
      (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0,
      ((x * y) % 2) + ((x * y) % 3) === 0,
      (((x * y) % 2) + ((x * y) % 3)) % 2 === 0,
      (((x + y) % 2) + ((x * y) % 3)) % 2 === 0,
    ][m];
  const applyMask = (m: number) => {
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!fn[y][x] && maskFn(m, x, y)) mods[y][x] = !mods[y][x];
  };
  const penalty = () => {
    let p = 0;
    const lines = (get: (a: number, b: number) => boolean) => {
      for (let a = 0; a < size; a++) {
        let run = 1;
        for (let b = 1; b < size; b++) {
          if (get(a, b) === get(a, b - 1)) {
            run++;
            if (run === 5) p += 3;
            else if (run > 5) p++;
          } else run = 1;
        }
        for (let b = 0; b + 10 < size + 0; b++) {
          const seq = Array.from({ length: 11 }, (_, k) => get(a, b + k));
          const s1 = [true, false, true, true, true, false, true, false, false, false, false];
          const s2 = [...s1].reverse();
          if (seq.every((v, k) => v === s1[k]) || seq.every((v, k) => v === s2[k])) p += 40;
        }
      }
    };
    lines((a, b) => mods[a][b]);
    lines((a, b) => mods[b][a]);
    for (let y = 0; y < size - 1; y++)
      for (let x = 0; x < size - 1; x++) {
        const c = mods[y][x];
        if (c === mods[y][x + 1] && c === mods[y + 1][x] && c === mods[y + 1][x + 1]) p += 3;
      }
    const dark = mods.flat().filter(Boolean).length;
    p += Math.floor(Math.abs(dark * 20 - size * size * 10) / (size * size)) * 10;
    return p;
  };
  let best = 0, bestP = Infinity;
  for (let m = 0; m < 8; m++) {
    applyMask(m);
    drawFormat(m);
    const pen = penalty();
    if (pen < bestP) {
      bestP = pen;
      best = m;
    }
    applyMask(m);
  }
  applyMask(best);
  drawFormat(best);
  return mods;
}

/** SVG path data for the dark modules, with a quiet zone of `margin` modules. */
export function qrPath(m: QrMatrix, margin = 4): { d: string; size: number } {
  let d = "";
  m.forEach((row, y) => row.forEach((dark, x) => dark && (d += `M${x + margin} ${y + margin}h1v1h-1z`)));
  return { d, size: m.length + margin * 2 };
}

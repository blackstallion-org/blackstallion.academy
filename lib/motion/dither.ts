/**
 * Ordered-dither field (owner, 1 Dec 2026): the two 21st.dev "ASCII" recipes the owner chose, both in "dither" render mode, rebuilt
 * for Canvas2D. "Ink Garden" breathes (pulse) behind the quotation sections; "Portrait art" shimmers along a travelling diagonal on
 * the Arabian horse in the Desert Ancestry. Shared settings from the owner's JSON: 9 px cells, coverage 100, contrast 158 %,
 * brightness 0, density 20, saturation 100, no tint, no background, speed 100, animation intensity 60.
 *
 * Pure functions, no DOM: components/motion/fx/DitherBackdrop.tsx does the drawing and tests/dither.test.mjs loads this file.
 *
 * The field is computed once per size: each cell's average colour (contrast and saturation applied, its luminance optionally capped
 * so text set over it stays readable), its Bayer threshold and its diagonal phase. A frame is then one pass over the cells: a cell
 * is inked when its luminance, shifted by the density bias and the animation wave, clears its threshold.
 */

export type DitherAnim = "pulse" | "shimmer" | "none";

export type DitherRecipe = {
  /** Cell size in CSS pixels. */
  cell: number;
  /** Contrast as a factor (158 % → 1.58). */
  contrast: number;
  /** -100 to 100, as in the recipe. */
  brightness: number;
  /** 0 to 100: how readily a cell inks; 20 leaves the dark half of the picture empty. */
  density: number;
  /** Saturation as a factor (100 % → 1). */
  saturation: number;
  /** Share of cells that may ink at all (100 % → 1). */
  coverage: number;
  /** Animation speed as a factor (100 → 1: one breath every four seconds). */
  speed: number;
  /** Animation intensity as a factor (60 → 0.6). */
  intensity: number;
  anim: DitherAnim;
};

const shared = { cell: 9, contrast: 1.58, brightness: 0, density: 20, saturation: 1, coverage: 1, speed: 1, intensity: 0.6 } as const;

export const RECIPES = {
  /** "Ink Garden": the whole field breathes together. */
  inkGarden: { ...shared, anim: "pulse" },
  /** "Portrait art": a shimmer travels across the field on the diagonal. */
  portraitArt: { ...shared, anim: "shimmer" },
} as const satisfies Record<string, DitherRecipe>;

export type RecipeName = keyof typeof RECIPES;

/** The 8×8 Bayer matrix (values 0 to 63), row-major. */
export const BAYER8: readonly number[] = (() => {
  const m = [0];
  let size = 1;
  let grid = m;
  while (size < 8) {
    const next = new Array<number>(size * 2 * size * 2);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const v = grid[y * size + x] * 4;
        const n = size * 2;
        next[y * n + x] = v;
        next[y * n + x + size] = v + 2;
        next[(y + size) * n + x] = v + 3;
        next[(y + size) * n + x + size] = v + 1;
      }
    }
    grid = next;
    size *= 2;
  }
  return grid;
})();

export type Cells = {
  cols: number;
  rows: number;
  /** Packed RGBA (little-endian 0xAABBGGRR), opaque, one per cell. */
  colour: Uint32Array;
  /** Luminance 0 to 1 after contrast, saturation and the cap. */
  lum: Float32Array;
  /** Bayer threshold 0 to 1. */
  thr: Float32Array;
  /** Diagonal phase in cycles, for the shimmer. */
  phase: Float32Array;
  /** 1 where the cell may ink (coverage), else 0. */
  cover: Uint8Array;
};

const clamp255 = (v: number) => (v < 0 ? 0 : v > 255 ? 255 : v);

/** A small deterministic hash in [0, 1) so coverage drops the same cells on every rebuild. */
const hash01 = (x: number, y: number) => {
  let h = (x * 374761393 + y * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

/**
 * Builds the field from RGBA pixels drawn at `k` samples per cell on each side (`width = cols·k`, `height = rows·k`).
 * `maxLuma` (0 to 1) caps how bright a cell may be by scaling its colour down; 1 leaves the picture's own range.
 */
export function buildCells(
  pixels: Uint8ClampedArray,
  cols: number,
  rows: number,
  k: number,
  recipe: Pick<DitherRecipe, "contrast" | "brightness" | "saturation" | "coverage">,
  maxLuma = 1,
): Cells {
  const n = cols * rows;
  const colour = new Uint32Array(n);
  const lum = new Float32Array(n);
  const thr = new Float32Array(n);
  const phase = new Float32Array(n);
  const cover = new Uint8Array(n);
  const width = cols * k;
  const samples = k * k;
  const lift = recipe.brightness * 2.55;
  for (let cy = 0; cy < rows; cy++) {
    for (let cx = 0; cx < cols; cx++) {
      let r = 0;
      let g = 0;
      let b = 0;
      for (let sy = 0; sy < k; sy++) {
        let p = ((cy * k + sy) * width + cx * k) * 4;
        for (let sx = 0; sx < k; sx++, p += 4) {
          r += pixels[p];
          g += pixels[p + 1];
          b += pixels[p + 2];
        }
      }
      r = clamp255((r / samples - 128) * recipe.contrast + 128 + lift);
      g = clamp255((g / samples - 128) * recipe.contrast + 128 + lift);
      b = clamp255((b / samples - 128) * recipe.contrast + 128 + lift);
      const grey = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      r = clamp255(grey + (r - grey) * recipe.saturation);
      g = clamp255(grey + (g - grey) * recipe.saturation);
      b = clamp255(grey + (b - grey) * recipe.saturation);
      let l = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
      if (l > maxLuma && l > 0) {
        const s = maxLuma / l;
        r *= s;
        g *= s;
        b *= s;
        l = maxLuma;
      }
      const i = cy * cols + cx;
      colour[i] = ((255 << 24) | (Math.round(b) << 16) | (Math.round(g) << 8) | Math.round(r)) >>> 0;
      lum[i] = l;
      thr[i] = (BAYER8[(cy & 7) * 8 + (cx & 7)] + 0.5) / 64;
      phase[i] = (cx + cy) / 24;
      cover[i] = recipe.coverage >= 1 || hash01(cx, cy) < recipe.coverage ? 1 : 0;
    }
  }
  return { cols, rows, colour, lum, thr, phase, cover };
}

/** How far density shifts every cell: density 50 is neutral, 20 → −0.18, 100 → +0.3. */
export const densityBias = (density: number) => ((density - 50) / 100) * 0.6;

/** The animation's wave for a cell at `phase`, at time `t` seconds: −1 to 1 (0 for "none"). */
export function wave(anim: DitherAnim, t: number, speed: number, phase = 0): number {
  if (anim === "none") return 0;
  const period = 4 / Math.max(0.05, speed);
  return anim === "pulse" ? Math.sin((2 * Math.PI * t) / period) : Math.sin(2 * Math.PI * (t / period - phase));
}

/**
 * Writes one frame into `out` (one pixel per cell; uninked cells transparent, since the recipe has no background).
 * Returns the number of inked cells.
 */
export function fillFrame(cells: Cells, out: Uint32Array, t: number, recipe: Pick<DitherRecipe, "density" | "speed" | "intensity" | "anim">): number {
  const bias = densityBias(recipe.density);
  const amp = 0.25 * recipe.intensity;
  const { colour, lum, thr, phase, cover } = cells;
  const n = colour.length;
  let inked = 0;
  if (recipe.anim === "shimmer") {
    const period = 4 / Math.max(0.05, recipe.speed);
    const tc = t / period;
    for (let i = 0; i < n; i++) {
      const on = cover[i] === 1 && lum[i] + bias + amp * Math.sin(2 * Math.PI * (tc - phase[i])) > thr[i];
      out[i] = on ? colour[i] : 0;
      if (on) inked++;
    }
    return inked;
  }
  const shift = bias + amp * wave(recipe.anim, t, recipe.speed);
  for (let i = 0; i < n; i++) {
    const on = cover[i] === 1 && lum[i] + shift > thr[i];
    out[i] = on ? colour[i] : 0;
    if (on) inked++;
  }
  return inked;
}

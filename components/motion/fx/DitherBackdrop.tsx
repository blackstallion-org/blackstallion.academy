"use client";

import { useEffect, useRef, useState } from "react";
import { mediaCrossOrigin } from "@/lib/content/asset";
import { buildCells, fillFrame, RECIPES, type Cells, type RecipeName } from "@/lib/motion/dither";
import { whenNearViewport } from "@/lib/motion/near-viewport";
import { useReducedMotion } from "@/lib/motion/reduced";
import { saveDataMode } from "@/lib/motion/save-data";
import { cn } from "@/lib/utils";

type Props = {
  /** The picture, already resolved (asset() / mediaSrc()). */
  src: string;
  /** "inkGarden" (pulse, behind quotes) or "portraitArt" (shimmer). */
  recipe?: RecipeName;
  /** Caps each cell's luminance (0 to 1). Behind text use about 0.6 so the words stay readable. */
  maxLuma?: number;
  /** Cover-fit focus, as CSS object-position ("70% 45%"). */
  focus?: string;
  /** Frame-rate cap. */
  fps?: number;
  className?: string;
};

/** Samples per cell on each side when reading the picture: enough for a true average, small enough to read fast. */
const K = 3;

/** Draws `img` cover-fit into a `w`×`h` context, honouring a CSS object-position focus. */
function drawCover(ctx: CanvasRenderingContext2D, img: HTMLImageElement, w: number, h: number, focus: string) {
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;
  const scale = Math.max(w / iw, h / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  const [fx, fy] = focus.split(/\s+/).map((v) => (v.endsWith("%") ? parseFloat(v) / 100 : 0.5));
  ctx.drawImage(img, (w - dw) * (fx ?? 0.5), (h - dh) * (fy ?? 0.5), dw, dh);
}

/**
 * Ordered-dither picture (owner, 1 Dec 2026; recipes in lib/motion/dither.ts). An `aria-hidden` canvas one pixel per cell, scaled up
 * by CSS with `image-rendering: pixelated`, so each frame is a single small `putImageData` and memory does not grow with the screen's
 * pixel density.
 *
 * Nothing is fetched until the frame is within a screen of the viewport; the loop runs only while it is on screen and the tab is
 * visible, capped at `fps`. Reduced motion: one still frame. Data Saver: nothing is fetched (the section's dark ground shows).
 * A picture that cannot be read back (a remote file without CORS) falls back to the plain photograph, dimmed.
 */
export function DitherBackdrop({ src, recipe = "inkGarden", maxLuma = 1, focus = "50% 50%", fps = 24, className }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const host = wrap.current;
    const cv = canvas.current;
    if (!host || !cv || saveDataMode()) return;
    const r = RECIPES[recipe];
    let disposed = false;
    let img: HTMLImageElement | null = null;
    let cells: Cells | null = null;
    let frame: ImageData | null = null;
    let out: Uint32Array | null = null;
    let ctx: CanvasRenderingContext2D | null = null;
    let raf = 0;
    let onScreen = false;
    let last = 0;
    const started = performance.now();

    const draw = (now: number) => {
      if (!cells || !frame || !out || !ctx) return;
      fillFrame(cells, out, reduced ? 0 : (now - started) / 1000, reduced ? { ...r, anim: "none" } : r);
      ctx.putImageData(frame, 0, 0);
    };

    const loop = (now: number) => {
      raf = 0;
      if (disposed || reduced || !onScreen || document.hidden) return;
      if (now - last >= 1000 / fps) {
        last = now;
        draw(now);
      }
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!raf && !reduced && onScreen && !document.hidden && cells) raf = requestAnimationFrame(loop);
    };

    const build = () => {
      if (!img || disposed) return;
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (w < 2 || h < 2) return;
      const cols = Math.ceil(w / r.cell);
      const rows = Math.ceil(h / r.cell);
      if (cells && cells.cols === cols && cells.rows === rows) return;
      const sample = document.createElement("canvas");
      sample.width = cols * K;
      sample.height = rows * K;
      const sctx = sample.getContext("2d", { willReadFrequently: true });
      if (!sctx) return;
      drawCover(sctx, img, sample.width, sample.height, focus);
      let pixels: Uint8ClampedArray;
      try {
        pixels = sctx.getImageData(0, 0, sample.width, sample.height).data;
      } catch {
        setFallback(true);
        return;
      }
      cells = buildCells(pixels, cols, rows, K, r, maxLuma);
      cv.width = cols;
      cv.height = rows;
      cv.style.width = `${cols * r.cell}px`;
      cv.style.height = `${rows * r.cell}px`;
      ctx = cv.getContext("2d");
      if (!ctx) return;
      frame = ctx.createImageData(cols, rows);
      out = new Uint32Array(frame.data.buffer);
      draw(performance.now());
      start();
    };

    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) start();
    });
    visibility.observe(host);
    const onVisibility = () => start();
    document.addEventListener("visibilitychange", onVisibility);
    let resizeFrame = 0;
    const resize = new ResizeObserver(() => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(build);
    });

    const cancelNear = whenNearViewport(host, () => {
      const picture = new Image();
      const cors = mediaCrossOrigin(src);
      if (cors) picture.crossOrigin = cors;
      picture.decoding = "async";
      picture.onload = () => {
        if (disposed) return;
        img = picture;
        build();
        resize.observe(host);
      };
      picture.src = src;
    });

    return () => {
      disposed = true;
      cancelNear();
      cancelAnimationFrame(raf);
      cancelAnimationFrame(resizeFrame);
      visibility.disconnect();
      resize.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [src, recipe, maxLuma, focus, fps, reduced]);

  return (
    <div ref={wrap} aria-hidden data-parallax-skip className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {fallback ? (
        // eslint-disable-next-line @next/next/no-img-element -- a decorative fallback for a picture the canvas could not read
        <img src={src} alt="" className="h-full w-full object-cover opacity-40" style={{ objectPosition: focus }} />
      ) : (
        <canvas ref={canvas} className="absolute left-0 top-0 block" style={{ imageRendering: "pixelated" }} />
      )}
    </div>
  );
}

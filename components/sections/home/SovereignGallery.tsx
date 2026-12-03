"use client";

import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import type OpenSeadragonType from "openseadragon";
import type { Rect, Viewer } from "openseadragon";
import { useCallback, useEffect, useRef, useState } from "react";
import { Headline } from "@/components/film/Headline";
import { Label } from "@/components/film/Marks";
import { galleryCanvas, galleryCollections, galleryTour, galleryWorks, sovereignGallery as g, type GalleryWork } from "@/lib/content/sovereign-gallery";
import { ease } from "@/lib/motion/tokens";
import { whenNearViewport } from "@/lib/motion/near-viewport";
import { useReducedMotion } from "@/lib/motion/reduced";
import { saveDataMode } from "@/lib/motion/save-data";
import { cn } from "@/lib/utils";
import { BrassBorder } from "@/components/motion/fx/BrassBorder";

gsap.registerPlugin(CustomEase);
const CITADEL = CustomEase.create("citadel", `M0,0 C${ease.citadel[0]},${ease.citadel[1]} ${ease.citadel[2]},${ease.citadel[3]} 1,1`);

const RATIO = galleryCanvas.height / galleryCanvas.width;
const byId = new Map(galleryWorks.map((w) => [w.id, w]));
const RING = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";
const BUTTON = "border-line px-4 py-2 text-brass";

/** A work's frame in OpenSeadragon viewport units (the image is 1 wide), with a little wall around it. */
function boundsOf(w: GalleryWork) {
  const m = 0.08;
  return { x: w.box.x - w.box.w * m, y: (w.box.y - w.box.h * m) * RATIO, w: w.box.w * (1 + 2 * m), h: w.box.h * (1 + 2 * m) * RATIO };
}

/**
 * The Sovereign Gallery (owner, 1 Dec 2026): the ninth homepage section. One painting of a royal equestrian gallery holding the owner's
 * 51 artworks, explored by deep zoom (OpenSeadragon over a Deep Zoom pyramid; scripts/gallery/, docs/reference/sovereign-gallery.md).
 *
 * The still shows first. OpenSeadragon is imported only when the section nears the viewport, and never under Data Saver (the still and
 * the list stay). The mouse wheel zooms only after a click into the painting, so it never takes over the page's scroll. Choosing a work
 * glides the camera to it (GSAP on the house curve, the zoom interpolated in log scale); a frontal work's native flat is then laid over its
 * spot so detail never comes from upscaled pixels. Reduced motion: every move is instant and nothing plays by itself.
 */
export function SovereignGallery() {
  const host = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const viewer = useRef<Viewer | null>(null);
  const osd = useRef<typeof OpenSeadragonType | null>(null);
  const tween = useRef<gsap.core.Tween | null>(null);
  const flats = useRef(new Set<string>());
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(false);
  const [current, setCurrent] = useState<GalleryWork | null>(null);
  const [tour, setTour] = useState<number | null>(null);
  const [full, setFull] = useState(false);
  const [wheel, setWheel] = useState(false);
  const [saver, setSaver] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let disposed = false;
    const cancel = whenNearViewport(el, async () => {
      if (saveDataMode()) {
        setSaver(true);
        return;
      }
      const OpenSeadragon = (await import("openseadragon")).default;
      if (disposed || !host.current) return;
      osd.current = OpenSeadragon;
      const v = OpenSeadragon({
        element: host.current,
        tileSources: g.dzi,
        showNavigationControl: false,
        maxZoomPixelRatio: 1.5,
        minZoomImageRatio: 1,
        visibilityRatio: 1,
        constrainDuringPan: true,
        animationTime: reduced ? 0 : 1.1,
        blendTime: 0.2,
        preserveImageSizeOnResize: true,
        gestureSettingsMouse: { scrollToZoom: false, clickToZoom: false, dblClickToZoom: true },
        gestureSettingsTouch: { pinchToZoom: true, flickEnabled: !reduced },
      });
      v.addHandler("open", () => setReady(true));
      viewer.current = v;
    });
    return () => {
      disposed = true;
      cancel();
      tween.current?.kill();
      viewer.current?.destroy();
      viewer.current = null;
    };
  }, [reduced]);

  // The wheel zooms only once the painting has been clicked, and gives the page its scroll back when the pointer leaves.
  useEffect(() => {
    const v = viewer.current;
    if (!v) return;
    (v as unknown as { gestureSettingsMouse: { scrollToZoom: boolean } }).gestureSettingsMouse.scrollToZoom = wheel;
  }, [wheel, ready]);

  useEffect(() => {
    const onChange = () => setFull(document.fullscreenElement === frame.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const layFlat = useCallback((w: GalleryWork) => {
    const v = viewer.current;
    if (!v || !w.flat || flats.current.has(w.id)) return;
    flats.current.add(w.id);
    v.addTiledImage({ tileSource: { type: "image", url: w.flat, buildPyramid: false }, x: w.box.x, y: w.box.y * RATIO, width: w.box.w });
  }, []);

  const flyTo = useCallback(
    (target: { x: number; y: number; w: number; h: number }, onDone?: () => void) => {
      const v = viewer.current;
      const OSD = osd.current;
      if (!v || !OSD) return;
      tween.current?.kill();
      const rect = (x: number, y: number, w: number, h: number): Rect => new OSD.Rect(x, y, w, h);
      if (reduced) {
        v.viewport.fitBounds(rect(target.x, target.y, target.w, target.h), true);
        onDone?.();
        return;
      }
      const from = v.viewport.getBounds(true);
      const a = { x: from.x + from.width / 2, y: from.y + from.height / 2, lw: Math.log(from.width) };
      const b = { x: target.x + target.w / 2, y: target.y + target.h / 2, lw: Math.log(target.w) };
      const aspect = target.h / target.w;
      const p = { t: 0 };
      tween.current = gsap.to(p, {
        t: 1,
        duration: 1.8,
        ease: CITADEL,
        onUpdate: () => {
          const w = Math.exp(a.lw + (b.lw - a.lw) * p.t);
          const h = from.height / from.width + (aspect - from.height / from.width) * p.t;
          const cx = a.x + (b.x - a.x) * p.t;
          const cy = a.y + (b.y - a.y) * p.t;
          v.viewport.fitBounds(rect(cx - w / 2, cy - (w * h) / 2, w, w * h), true);
        },
        onComplete: onDone,
      });
    },
    [reduced],
  );

  const show = useCallback(
    (id: string, fromTour: number | null = null) => {
      const w = byId.get(id);
      if (!w) return;
      setCurrent(w);
      setTour(fromTour);
      flyTo(boundsOf(w), () => layFlat(w));
    },
    [flyTo, layFlat],
  );

  const whole = () => {
    setCurrent(null);
    setTour(null);
    flyTo({ x: 0, y: 0, w: 1, h: RATIO });
  };

  const toggleFull = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void frame.current?.requestFullscreen?.();
  };

  const nextStop = tour !== null && tour < galleryTour.length - 1 ? tour + 1 : null;

  return (
    <section id={g.id} aria-labelledby={`${g.id}-h`} className="gutter relative py-[clamp(6rem,14vh,12rem)]">
      <Label>{g.label}</Label>
      <Headline id={`${g.id}-h`} className="mt-4 max-w-4xl" inscription={g.inscription} voice={g.voice} />
      <p className="t-story mt-6 max-w-3xl text-lg leading-relaxed text-sand">{g.lede}</p>

      <div ref={frame} className={cn("tone-photo relative mt-12 bg-night", full ? "flex h-full w-full items-center" : "")}>
        <div className={cn("relative w-full overflow-hidden", full ? "h-full" : "aspect-[16/9]")}>
          <picture>
            <source srcSet={g.still.avif} type="image/avif" />
            <img
              src={g.still.webp}
              alt={g.alt}
              loading="lazy"
              decoding="async"
              className={cn("absolute inset-0 h-full w-full object-contain transition-opacity duration-700", ready && "opacity-0")}
            />
          </picture>
          <div
            ref={host}
            role="application"
            aria-label="The Sovereign Gallery painting. Arrow keys pan, plus and minus zoom; choose a work below to go to it."
            tabIndex={-1}
            onPointerDown={() => setWheel(true)}
            onPointerLeave={() => setWheel(false)}
            className={cn("absolute inset-0", RING)}
          />
        </div>
        {full && (
          <BrassBorder type="button" onClick={toggleFull} glow={false} className={cn(BUTTON, "absolute right-4 top-4 bg-night")}>
            Close full screen
          </BrassBorder>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3" aria-live="polite">
        <p className="t-story min-h-[1.75rem] text-lg text-bone">
          {current ? (
            <>
              <span className="label mr-3 text-brass">{current.collection}</span>
              {current.title}
            </>
          ) : (
            <span className="text-sand">
              The whole painting{saver ? ". Zooming is off while Data Saver is on" : ready ? "" : ". The zoom loads as you reach it"}.
            </span>
          )}
        </p>
        {current &&
          current.next.slice(0, 3).map((id) => {
            const n = byId.get(id);
            return n ? (
              <button key={id} type="button" onClick={() => show(id)} className={`t-story text-gold underline decoration-line underline-offset-4 hover:text-bone ${RING}`}>
                {n.title} →
              </button>
            ) : null;
          })}
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <BrassBorder type="button" glow={false} className={BUTTON} onClick={whole} disabled={!ready}>
          Whole painting
        </BrassBorder>
        <BrassBorder type="button" glow={false} className={BUTTON} onClick={() => show(galleryTour[nextStop ?? 0], nextStop ?? 0)} disabled={!ready}>
          {tour === null ? "Take the tour" : nextStop === null ? "Tour again" : `Tour: next (${nextStop + 1}/${galleryTour.length})`}
        </BrassBorder>
        <BrassBorder type="button" glow={false} className={BUTTON} onClick={toggleFull} disabled={!ready}>
          Full screen
        </BrassBorder>
      </div>

      <details className="mt-10 border-t border-line pt-6">
        <summary className={`label cursor-pointer text-brass ${RING}`}>All fifty-one works</summary>
        <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {galleryCollections.map((c) => {
            const works = galleryWorks.filter((w) => w.collection === c);
            if (!works.length) return null;
            return (
              <div key={c}>
                <p className="label text-brass">{c}</p>
                <ul className="mt-3 grid gap-1">
                  {works.map((w) => (
                    <li key={w.id}>
                      <button
                        type="button"
                        onClick={() => {
                          show(w.id);
                          frame.current?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
                        }}
                        disabled={!ready}
                        aria-current={current?.id === w.id ? "true" : undefined}
                        className={cn("t-story text-left text-sand hover:text-gold disabled:opacity-60", current?.id === w.id && "text-gold", RING)}
                      >
                        <span className="mr-2 font-mono text-xs text-dust">{w.id}</span>
                        {w.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </details>
    </section>
  );
}

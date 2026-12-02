"use client";

import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import type { MotionValue } from "motion/react";
import { useLenis } from "lenis/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Label } from "@/components/film/Marks";
import { PinnedScene } from "@/components/film/PinnedScene";
import { doctrineFrom, type DoctrineId } from "@/lib/content/doctrine";
import { cn } from "@/lib/utils";

/**
 * The tumbling quote deck (owner, 2 Dec 2026), adapted from the "Tumble Deck Showcase" the owner supplied. The six doctrine
 * lines stand on edge, one behind the other, as parchment cards; as the visitor scrolls, the front card tips forward on its
 * bottom edge and lands flat, the deck slides up to the line and the next one waits. Unlike the original it is finite and
 * follows the page's own scroll (no wheel capture, no endless loop): pinned by PinnedScene, one card per stretch of scroll.
 * Prev/Next buttons and the arrow keys move one card by scrolling the page to it.
 *
 * Archetype "quote deck": /why and /curriculum only (Blueprint Part 4: at most twice across the site).
 * Reduced motion: not pinned; the six cards are laid out as a still grid.
 */

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

/** Hinge angle (deg, rotateX) `t` of the way through a fall: 0 upright, -90 flat towards the viewer, one small kick on landing. */
function fallAngle(t: number): number {
  const u = clamp01(t);
  const land = 0.78;
  if (u <= land) {
    const k = u / land;
    return -90 * k * k * k;
  }
  const k = (u - land) / (1 - land);
  return -90 + 6 * Math.sin(Math.PI * k) * (1 - k);
}

/** How far the deck has slid forward, in card gaps, at deck position `pos`. */
function deckAdvance(pos: number): number {
  const i = Math.floor(pos);
  const f = pos - i;
  const k = clamp01((f - 0.28) / 0.6);
  return i + k * k * (3 - 2 * k);
}

type Pose = { angle: number; z: number; lift: number; opacity: number; flat: boolean };

function cardPose(k: number, pos: number, depth: number): Pose {
  const t = pos - k;
  const lift = (k - Math.floor(pos) + 3) * 0.6;
  if (t >= 1) return { angle: -90, z: 0, lift, opacity: t < 3 ? 1 : 0, flat: true };
  if (t > 0) return { angle: fallAngle(t), z: 0, lift, opacity: 1, flat: false };
  const rel = k - deckAdvance(pos);
  return { angle: 0, z: -Math.max(rel, 0), lift: 0, opacity: clamp01(depth + 1 - rel), flat: false };
}

/** The share of the pinned scroll held still before the first fall and after the last. */
const HOLD = 0.07;
const toPos = (p: number, n: number) => clamp01((p - HOLD) / (1 - 2 * HOLD)) * (n - 1);
const toProgress = (pos: number, n: number) => HOLD + (1 - 2 * HOLD) * (pos / (n - 1));

/** The card being read: the front one, until it is a quarter of the way into its fall. */
const readable = (pos: number) => Math.floor(pos + 0.25);

const pad = (n: number) => String(n).padStart(2, "0");

function Deck({ progress, start, id }: { progress: MotionValue<number>; start: DoctrineId; id: string }) {
  const cards = doctrineFrom(start);
  const n = cards.length;
  const rootRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const geo = useRef({ h: 200, gap: 48 });
  const [initial] = useState(() => toPos(progress.get(), n));
  const posRef = useRef(initial);
  const [front, setFront] = useState(() => readable(initial));
  const lenis = useLenis();

  const paint = () => {
    const pos = posRef.current;
    const { gap } = geo.current;
    cardRefs.current.forEach((el, k) => {
      if (!el) return;
      const p = cardPose(k, pos, 3);
      el.style.transform = `translate3d(0, ${-p.lift}px, ${p.z * gap}px) rotateX(${p.angle}deg)`;
      el.style.opacity = String(p.opacity);
      el.style.visibility = p.opacity > 0 ? "visible" : "hidden";
      el.style.setProperty("--qd-shade", String(p.flat ? 0.08 : (-p.angle / 90) * 0.08));
      // a card that has tipped past ~30° would show its words upside down: they fade, and it lands as a plain slab
      el.style.setProperty("--qd-face", String(clamp01(1 - (-p.angle - 25) / 35)));
      el.setAttribute("aria-hidden", k === readable(pos) ? "false" : "true");
    });
  };
  const paintRef = useRef(paint);
  useLayoutEffect(() => {
    paintRef.current = paint;
  });

  // fit the card, the deck behind it and the floor card in front inside the stage
  useLayoutEffect(() => {
    const root = rootRef.current;
    const scene = sceneRef.current;
    if (!root || !scene) return;
    const fit = () => {
      const W = root.clientWidth;
      const H = root.clientHeight;
      const aspect = W < 640 ? 1.45 : 1.9;
      const h = Math.max(120, Math.min((W * (W < 640 ? 0.88 : 0.62)) / aspect, H * 0.46, 400));
      const w = h * aspect;
      const top = H / 2 - 0.5 * h;
      geo.current = { h, gap: 0.24 * h };
      scene.style.perspective = `${6 * h}px`;
      scene.style.perspectiveOrigin = `50% ${top - 1.66 * h}px`;
      root.style.setProperty("--qd-w", `${w}px`);
      root.style.setProperty("--qd-h", `${h}px`);
      root.style.setProperty("--qd-top", `${top}px`);
      paintRef.current();
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(root);
    return () => ro.disconnect();
  }, []);

  // follow the page's scroll with a little weight, and settle exactly on it
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let shown = readable(posRef.current);
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const target = toPos(progress.get(), n);
      posRef.current += (target - posRef.current) * (1 - Math.exp(-dt * 9));
      if (Math.abs(target - posRef.current) < 1e-3) posRef.current = target;
      paintRef.current();
      const r = readable(posRef.current);
      if (r !== shown) {
        shown = r;
        setFront(r);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [progress, n]);

  const go = (k: number) => {
    const section = rootRef.current?.closest("section");
    if (!section) return;
    const target = Math.max(0, Math.min(n - 1, k));
    const top = section.getBoundingClientRect().top + window.scrollY;
    const y = top + toProgress(target, n) * (section.offsetHeight - window.innerHeight);
    if (lenis) lenis.scrollTo(y, { duration: 1.1 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      go(front + 1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      go(front - 1);
    }
  };

  const ring = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";
  const btn = cn("grid h-11 w-11 place-items-center rounded-full border border-brass/50 text-sand transition-colors hover:border-gold hover:text-gold disabled:opacity-35", ring);
  return (
    <div className="gutter flex h-full flex-col pb-8 pt-24 lg:pb-10 lg:pt-28">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <Label>The doctrine, in six lines</Label>
        <p className="font-mono text-xs tracking-[0.14em] text-gold" aria-hidden>
          {pad(front + 1)} / {pad(n)}
        </p>
      </div>
      <div
        ref={rootRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="The doctrine, in six lines. Use the arrow keys or the buttons to turn the cards."
        tabIndex={0}
        onKeyDown={onKey}
        className={cn("relative mt-4 min-h-0 flex-1 overflow-hidden", ring)}
      >
        <div ref={sceneRef} className="absolute inset-0 [transform-style:preserve-3d]">
          {cards.map((c, k) => (
            <div
              key={c.id}
              ref={(el) => {
                cardRefs.current[k] = el;
              }}
              role="group"
              aria-roledescription="card"
              aria-label={`${k + 1} of ${n}`}
              className="parchment absolute left-1/2 flex flex-col justify-between overflow-hidden [backface-visibility:visible] [transform-origin:50%_100%] [will-change:transform] after:pointer-events-none after:absolute after:inset-0 after:bg-black after:opacity-[var(--qd-shade,0)] after:content-['']"
              style={{ top: "var(--qd-top)", width: "var(--qd-w)", height: "var(--qd-h)", marginLeft: "calc(var(--qd-w) / -2)", padding: "calc(var(--qd-h) * 0.1) calc(var(--qd-h) * 0.12)" }}
            >
              <div className="flex items-baseline justify-between gap-4" style={{ opacity: "var(--qd-face, 1)" }}>
                <p className="label text-brass" style={{ fontSize: "max(0.6rem, calc(var(--qd-h) * 0.04))" }}>{c.label}</p>
                <p className="font-mono text-brass" style={{ fontSize: "max(0.6rem, calc(var(--qd-h) * 0.035))" }}>{pad(k + 1)}</p>
              </div>
              <p className="t-voice text-balance text-gold" style={{ fontSize: "calc(var(--qd-h) * 0.135)", lineHeight: 1.1, opacity: "var(--qd-face, 1)" }}>
                {c.line}
              </p>
              <div aria-hidden className="hairline w-24" style={{ opacity: "var(--qd-face, 1)" }} />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-4">
        <p className="t-ui text-xs text-dust" aria-live="polite">
          <span className="sr-only">{`Card ${front + 1} of ${n}: ${cards[front].label}. ${cards[front].line}`}</span>
          <span aria-hidden>Scroll to turn the cards</span>
        </p>
        <div className="flex gap-3">
          <button type="button" className={btn} onClick={() => go(front - 1)} disabled={front === 0} aria-label="Previous line" aria-controls={id}>
            <ChevronLeft size={18} strokeWidth={1.5} aria-hidden />
          </button>
          <button type="button" className={btn} onClick={() => go(front + 1)} disabled={front === n - 1} aria-label="Next line" aria-controls={id}>
            <ChevronRight size={18} strokeWidth={1.5} aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}

export function QuoteDeck({ id, start }: { id: string; start: DoctrineId }) {
  const cards = doctrineFrom(start);
  return (
    <PinnedScene
      id={id}
      label="The doctrine, in six lines"
      length={1 + cards.length * 0.55}
      className="bg-night"
      reducedFallback={
        <div className="gutter py-[clamp(5rem,12vh,9rem)]">
          <Label>The doctrine, in six lines</Label>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((c, k) => (
              <li key={c.id} className="parchment flex min-h-48 flex-col justify-between gap-6 p-6">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="label text-[0.62rem] text-brass">{c.label}</p>
                  <p className="font-mono text-[0.62rem] text-brass">{pad(k + 1)}</p>
                </div>
                <p className="t-voice text-2xl leading-snug text-gold">{c.line}</p>
              </li>
            ))}
          </ol>
        </div>
      }
    >
      {(progress) => <Deck progress={progress} start={start} id={id} />}
    </PinnedScene>
  );
}

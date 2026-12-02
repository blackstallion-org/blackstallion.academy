"use client";

import { memo, useEffect, useId, useRef, useState, type ReactNode } from "react";
import type { MotionValue } from "motion/react";

/**
 * Horse tear reveal (owner, 2 Dec 2026), adapted from the "Tiger Tear Reveal" the owner supplied. A sheet of paper carries
 * the feed's one command, SCROLL. As the visitor scrolls, a crack runs out from the middle of the word, the sheet tears in
 * two and the halves pull apart; behind it a black Marwari rises into the gap (lyre-shaped ears, forelock, white star) and
 * opens its eyes. Once it is looking, the eyes follow the pointer and blink; a click makes them narrow. Scroll back and the
 * paper closes.
 *
 * Everything is SVG built from numbers: the coat, the forelock, the eyes, the torn paper. The paper and ink use the role
 * tokens; the horse is an illustration and keeps its own fixed coat colours (as the rank pins keep their metals).
 * Driven by `progress` (0..1, a MotionValue from PinnedScene). With `still`, the sheet is drawn torn and the horse looking
 * ahead, with no movement at all (reduced motion).
 */

type Pt = [number, number];

/** Seeded PRNG (mulberry32), so the tear and the coat are the same every visit. */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const clamp01 = (x: number) => (x <= 0 ? 0 : x > 1 ? 1 : x);
function smooth(a: number, b: number, x: number) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}
/** The eyes open a touch too wide, then settle. */
function easeOutBack(t: number) {
  const c = 1.2;
  const u = clamp01(t) - 1;
  return 1 + (c + 1) * u * u * u + c * u * u;
}

/** One scroll value drives the beats; the last fifth is the horse simply looking. */
function stages(p: number) {
  return {
    crack: smooth(0.04, 0.2, p),
    open: smooth(0.18, 0.6, p),
    rise: smooth(0.24, 0.7, p),
    pop: smooth(0.56, 0.84, p),
    shake: smooth(0.16, 0.21, p) * (1 - smooth(0.24, 0.32, p)),
  };
}

// ---------------------------------------------------------------- geometry

const CX = 500;
const CY = 470;
const FAR = 4000;
const FRAME = "0 0 1000 900";
const EYES: Pt[] = [
  [-248, 4],
  [248, -2],
];

const d = (pts: Pt[], close = true) => "M" + pts.map(([x, y]) => x.toFixed(1) + " " + y.toFixed(1)).join("L") + (close ? "Z" : "");

/** The tear, left to right: a slight rising diagonal, a slow wander, fine fibres and the odd big tooth. */
function tearLine(seed = 11, from = -800, to = 1800, step = 9, angle = -7): Pt[] {
  const r = rng(seed);
  const slope = Math.tan((angle * Math.PI) / 180);
  const out: Pt[] = [];
  for (let x = from; x <= to; x += step) {
    const fibre = (r() - 0.5) * 5;
    const tooth = r() < 0.09 ? (r() - 0.5) * 26 : 0;
    const wander = Math.sin(x * 0.019 + seed) * 10 + Math.sin(x * 0.053 + seed * 2) * 4;
    out.push([x, CY + (x - CX) * slope + wander + fibre + tooth]);
  }
  return out;
}

/** Where each half goes as the tear opens (the frame is tall, so they part further than the tiger's). */
function pieceMotion(open: number) {
  return {
    top: { dx: -10 * open, dy: -300 * open, rot: -2.4 * open },
    bottom: { dx: 12 * open, dy: 290 * open, rot: 2 * open },
  };
}

function fibreWidths(n: number, open: number, seed = 5) {
  const r = rng(seed);
  const k = Math.min(1, open * 4);
  return Array.from({ length: n }, (_, i) => k * (2.5 + 6 * (0.5 + 0.5 * Math.sin(i * 0.37 + seed)) * (0.6 + r() * 0.8)));
}

const LINE = tearLine();

// ---------------------------------------------------------------- the horse

const COAT = "#17110d";
const COAT_HI = "#3d2e23";
const SHADOW = "#070504";
const RIM = "#b8875a";

/** The head, front on: poll at the top, wide at the eyes, narrowing to the muzzle. */
const HEAD =
  "M0 -404 C80 -404 150 -380 196 -320 C250 -250 316 -140 332 -24 C342 60 318 140 290 210 C250 310 206 380 186 478 " +
  "C168 568 92 612 0 612 C-92 612 -168 568 -186 478 C-206 380 -250 310 -290 210 C-318 140 -342 60 -332 -24 " +
  "C-316 -140 -250 -250 -196 -320 C-150 -380 -80 -404 0 -404Z";
/** A lyre ear (left), its tip curling in to meet the other. */
const EAR = "M-196 -300 C-246 -410 -178 -520 -24 -548 C-62 -520 -88 -478 -96 -430 C-102 -400 -96 -378 -76 -360Z";
const EAR_IN = "M-170 -322 C-206 -410 -160 -490 -66 -518 C-100 -480 -118 -430 -112 -376Z";
/** The white star on the forehead, a little uneven. */
const STAR = "M6 -232 C14 -200 30 -178 58 -160 C30 -146 16 -124 8 -86 C-2 -122 -18 -142 -50 -152 C-20 -168 -4 -196 6 -232Z";
/** An almond eye, drawn for the viewer's right eye (outer corner to the right); the other is mirrored. */
const ALMOND = "M-74 8 C-50 -36 30 -50 78 -8 C46 32 -26 44 -74 8Z";

/** Short coat hairs flowing down and out from the forehead, in two tones. */
function buildHairs() {
  const r = rng(53);
  const tones = ["", ""];
  for (let i = 0; i < 2200; i++) {
    const x = (r() - 0.5) * 1900;
    const y = -560 + r() * 1180;
    const a = Math.atan2(y + 300, x) * 0.35 + Math.PI / 2 + (r() - 0.5) * 0.5;
    const l = 8 + r() * 12;
    const seg = "M" + x.toFixed(1) + " " + y.toFixed(1) + "l" + (Math.cos(a) * l).toFixed(1) + " " + (Math.sin(a) * l).toFixed(1);
    tones[r() < 0.6 ? 0 : 1] += seg;
  }
  return tones;
}

/** The forelock: long strands from the poll, parting around the star. */
function buildForelock() {
  const r = rng(17);
  let dark = "";
  let sheen = "";
  for (let i = 0; i < 150; i++) {
    const x0 = (r() - 0.5) * 170;
    const side = x0 < 0 ? -1 : 1;
    const x2 = x0 * 1.5 + side * (30 + r() * 90);
    const y2 = -240 + r() * 80;
    const cx = x0 + side * (r() * 20) - side * 20;
    const s = "M" + x0.toFixed(1) + " -404Q" + cx.toFixed(1) + " -300 " + x2.toFixed(1) + " " + y2.toFixed(1);
    if (r() < 0.75) dark += s;
    else sheen += s;
  }
  return { dark, sheen };
}

/** The mane on both sides of the neck, out past the edge of any screen. */
function buildMane() {
  const r = rng(29);
  let s = "";
  for (const side of [-1, 1]) {
    for (let k = 0; k < 60; k++) {
      const x = side * (340 + r() * 900);
      const y = -640 + r() * 200;
      s += "M" + x.toFixed(1) + " " + y.toFixed(1) + "q" + (side * (30 + r() * 60)).toFixed(1) + " " + (300 + r() * 300).toFixed(1) + " " + (side * (r() * 40)).toFixed(1) + " " + (700 + r() * 500).toFixed(1);
    }
  }
  return s;
}

// deterministic (seeded), so built once for every visit
const hairs = buildHairs();
const forelock = buildForelock();
const mane = buildMane();

const Coat = memo(function Coat({ id }: { id: string }) {
  return (
    <g>
      {/* the neck and mane behind the head */}
      <rect x={-2600} y={-900} width={5200} height={2000} fill={SHADOW} />
      <rect x={-2600} y={-900} width={5200} height={2000} fill={"url(#" + id + "-neck)"} />
      <path d={mane} stroke={COAT_HI} strokeWidth={3} fill="none" opacity={0.35} strokeLinecap="round" />
      {/* the ears, curling in to touch */}
      <path d={EAR} fill={COAT} stroke={RIM} strokeOpacity={0.55} strokeWidth={5} />
      <path d={EAR_IN} fill={SHADOW} opacity={0.9} />
      <g transform="scale(-1 1)">
        <path d={EAR} fill={COAT} stroke={RIM} strokeOpacity={0.55} strokeWidth={5} />
        <path d={EAR_IN} fill={SHADOW} opacity={0.9} />
      </g>
      {/* the head, with the planes of the face caught by warm light */}
      <path d={HEAD} fill={COAT} />
      <path d={HEAD} fill={"url(#" + id + "-face)"} />
      <path d={HEAD} fill={"url(#" + id + "-rim)"} />
      <path d={HEAD} fill="none" stroke={RIM} strokeOpacity={0.35} strokeWidth={6} filter={"url(#" + id + "-blur2)"} />
      <g filter={"url(#" + id + "-soft)"} stroke={COAT_HI} fill="none" strokeLinecap="round" opacity={0.55}>
        <path d="M-196 70 C-206 180 -186 300 -160 420" strokeWidth={26} />
        <path d="M196 70 C206 180 186 300 160 420" strokeWidth={26} />
        <path d="M-300 -70 C-262 -96 -214 -100 -170 -78" strokeWidth={18} />
        <path d="M300 -76 C262 -102 214 -106 170 -84" strokeWidth={18} />
      </g>
      <path d={hairs[0]} stroke="#000" strokeWidth={1.4} opacity={0.4} strokeLinecap="round" />
      <path d={hairs[1]} stroke="#8a6a4e" strokeWidth={1} opacity={0.18} strokeLinecap="round" />
      {/* the white star */}
      <g filter={"url(#" + id + "-rough)"}>
        <path d={STAR} fill="#f4eee4" />
      </g>
      {/* the forelock over it */}
      <path d={forelock.dark} stroke="#050403" strokeWidth={3.4} fill="none" strokeLinecap="round" opacity={0.9} />
      <path d={forelock.sheen} stroke="#6a5340" strokeWidth={1.8} fill="none" strokeLinecap="round" opacity={0.6} />
      {/* nostrils, far below */}
      <ellipse cx={-70} cy={520} rx={26} ry={40} fill={SHADOW} transform="rotate(-14 -70 520)" />
      <ellipse cx={70} cy={520} rx={26} ry={40} fill={SHADOW} transform="rotate(14 70 520)" />
    </g>
  );
});

function Eye({ id, x, y, flip, look, blink, pupil, scale }: { id: string; x: number; y: number; flip: boolean; look: Pt; blink: number; pupil: number; scale: number }) {
  const clip = id + (flip ? "-cl" : "-cr");
  const lx = look[0] * (flip ? -1 : 1);
  return (
    <g transform={"translate(" + x + " " + y + ") scale(" + (flip ? -scale : scale) + " " + scale + ")"}>
      <clipPath id={clip}>
        <path d={ALMOND} />
      </clipPath>
      {/* the socket and the brow bone above it */}
      <path d={ALMOND} fill={SHADOW} stroke={SHADOW} strokeWidth={16} strokeLinejoin="round" />
      <g clipPath={"url(#" + clip + ")"}>
        <rect x={-90} y={-60} width={180} height={120} fill="#120a06" />
        {/* a sliver of white at the inner corner */}
        <ellipse cx={-60} cy={8} rx={16} ry={9} fill="#d8cbb8" opacity={0.85} />
        <g transform={"translate(" + (lx * 9).toFixed(2) + " " + (2 + look[1] * 5).toFixed(2) + ")"}>
          <ellipse cx={0} cy={0} rx={64} ry={46} fill={"url(#" + id + "-iris)"} />
          {/* the horizontal pupil, with the dark corpora nigra along its top */}
          <ellipse cx={0} cy={2} rx={30 * pupil} ry={11 * pupil} fill="#030202" />
          <circle cx={-12} cy={-8} r={5} fill="#030202" />
          <circle cx={0} cy={-10} r={6} fill="#030202" />
          <circle cx={12} cy={-8} r={5} fill="#030202" />
          {/* the light it catches: a window and a spark */}
          <path d="M-36 -24 L-14 -28 L-12 -16 L-34 -12Z" fill="#fff" opacity={0.75} />
          <circle cx={22} cy={14} r={3} fill="#fff" opacity={0.5} />
        </g>
        <ellipse cx={0} cy={-44} rx={92} ry={34} fill={"url(#" + id + "-lid)"} />
        {/* the lid, when it closes */}
        <g transform={"translate(0 " + (-58 + blink * 72).toFixed(2) + ")"}>
          <rect x={-92} y={-90} width={184} height={90} fill={COAT} />
          <path d="M-92 0 H92" stroke={SHADOW} strokeWidth={7} />
        </g>
      </g>
      {/* lashes along the upper lid */}
      {blink < 0.95 ? (
        <path
          d="M-54 -22 q-8 -14 -6 -26 M-34 -32 q-4 -16 0 -28 M-12 -38 q0 -16 6 -28 M10 -38 q4 -16 12 -26 M32 -32 q8 -14 18 -22 M52 -22 q10 -10 22 -14"
          transform={"translate(0 " + (blink * 50).toFixed(1) + ")"}
          stroke={SHADOW}
          strokeWidth={3.2}
          fill="none"
          strokeLinecap="round"
        />
      ) : null}
    </g>
  );
}

// ---------------------------------------------------------------- the paper

const CURLS: Record<"top" | "bottom", [number, number, number][]> = {
  top: [
    [300, 44, 30],
    [575, 30, 20],
    [790, 52, 34],
  ],
  bottom: [
    [205, 50, 32],
    [470, 34, 22],
    [690, 40, 28],
  ],
};

function Half({ id, side, line, open, children }: { id: string; side: "top" | "bottom"; line: Pt[]; open: number; children: ReactNode }) {
  const up = side === "top";
  const m = pieceMotion(open)[side];
  const shape = up
    ? [[line[0][0], -FAR] as Pt, [line[line.length - 1][0], -FAR] as Pt, ...[...line].reverse()]
    : [...line, [line[line.length - 1][0], FAR] as Pt, [line[0][0], FAR] as Pt];
  const widths = fibreWidths(line.length, open, up ? 5 : 8);
  const core = line.concat(line.map(([x, y], i) => [x, y + (up ? -widths[i] : widths[i])] as Pt).reverse());
  const curls = CURLS[side].map(([cx, hw, depth]) => {
    const pts = line.filter(([x]) => Math.abs(x - cx) <= hw);
    const back = pts.map(([x, y]) => {
      const s = Math.cos(((x - cx) / hw) * (Math.PI / 2));
      return [x + (up ? 6 : -6) * s * open, y + (up ? 1 : -1) * depth * s * s * Math.min(1, open * 2.5)] as Pt;
    });
    return d(pts.concat(back.reverse()));
  });
  const transform = "translate(" + m.dx.toFixed(2) + " " + m.dy.toFixed(2) + ") rotate(" + m.rot.toFixed(3) + " " + CX + " " + CY + ")";
  const clip = id + "-" + side;
  return (
    <g transform={transform}>
      {open > 0 ? (
        <path
          d={d(line, false)}
          fill="none"
          stroke="#000"
          strokeOpacity={0.55 * Math.min(1, open * 3)}
          strokeWidth={22}
          transform={"translate(0 " + (up ? 10 : -10) + ")"}
          filter={"url(#" + id + "-soft)"}
        />
      ) : null}
      <clipPath id={clip}>
        <path d={d(shape)} />
      </clipPath>
      <g clipPath={"url(#" + clip + ")"}>{children}</g>
      {open > 0 ? (
        <>
          <path d={d(core)} fill="#fffdf8" />
          {curls.map((c, i) => (
            <path key={i} d={c} fill={"url(#" + id + "-curl-" + side + ")"} stroke="#fffdf8" strokeWidth={1} />
          ))}
        </>
      ) : null}
    </g>
  );
}

// ---------------------------------------------------------------- component

type Frame = { p: number; look: Pt; blink: number; squint: number };

export function HorseTearReveal({
  progress,
  still = false,
  word = "SCROLL",
  tagline = "THE FEED SAYS",
  label,
  className,
}: {
  progress?: MotionValue<number>;
  still?: boolean;
  word?: string;
  tagline?: string;
  label: string;
  className?: string;
}) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const id = "htr" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const [f, setF] = useState<Frame>({ p: still ? 1 : 0, look: [0, 0], blink: 0, squint: 0 });
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const squintAt = useRef(-1e9);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || still) return;
    let raf = 0;
    let visible = true;
    let p = progress?.get() ?? 0;
    let look: Pt = [0, 0];
    let idle: Pt = [0, 0];
    let nextIdle = 0;
    let nextBlink = performance.now() + 2500;
    let last: Frame | null = null;

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(tick);
    });
    io.observe(stage);

    function tick(now: number) {
      raf = 0;
      if (!visible) return;
      const target = clamp01(progress?.get() ?? 1);
      p = p + (target - p) * 0.12;
      if (Math.abs(target - p) < 0.0005) p = target;

      let want: Pt;
      if (pointer.current) {
        const r = stage!.getBoundingClientRect();
        want = [
          Math.max(-1, Math.min(1, (pointer.current.x - r.left - r.width / 2) / (r.width * 0.4))),
          Math.max(-1, Math.min(1, (pointer.current.y - r.top - r.height * 0.52) / (r.height * 0.4))),
        ];
      } else {
        if (now > nextIdle) {
          const g = rng(Math.floor(now));
          idle = [(g() - 0.5) * 1.2, (g() - 0.5) * 0.6];
          nextIdle = now + 1800 + g() * 2200;
        }
        want = idle;
      }
      // the gaze moves slowly and with weight: a horse turns its eye, it does not dart
      look = [look[0] + (want[0] - look[0]) * 0.08, look[1] + (want[1] - look[1]) * 0.08];

      let blink = 0;
      const since = now - nextBlink;
      if (since > 0) blink = since < 110 ? since / 110 : since < 260 ? 1 - (since - 110) / 150 : 0;
      if (since > 260) nextBlink = now + 3200 + Math.random() * 3600;
      const squint = Math.max(0, 1 - (now - squintAt.current) / 1100);

      const next: Frame = { p, look, blink, squint };
      if (
        !last ||
        Math.abs(next.p - last.p) > 1e-4 ||
        Math.abs(next.look[0] - last.look[0]) > 1e-3 ||
        Math.abs(next.look[1] - last.look[1]) > 1e-3 ||
        next.blink !== last.blink ||
        next.squint !== last.squint
      ) {
        last = next;
        setF(next);
      }
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [progress, still]);

  const s = stages(still ? 1 : f.p);
  const pop = still ? 1 : easeOutBack(s.pop);
  const eyeScale = 1.12 + 0.1 * pop;
  const pupil = 1.25 - 0.35 * s.pop + 0.3 * f.squint;
  const blink = still ? 0 : Math.max(1 - clamp01(pop), f.blink, f.squint * 0.5);
  const rise = (1 - s.rise) * 190;
  const shake = still ? 0 : Math.sin(f.p * 900) * 5 * s.shake;
  const crackReach = s.crack * 620;
  const crack = LINE.filter(([x]) => Math.abs(x - CX) <= crackReach);
  const horse = "translate(" + CX + " " + (CY + 150 + rise).toFixed(2) + ") rotate(-5) scale(" + (0.72 - 0.04 * s.rise).toFixed(4) + ")";

  const sheet = (
    <>
      <rect x={-FAR} y={-FAR} width={FAR * 2 + 1000} height={FAR * 2} fill="var(--color-ember)" />
      {tagline ? (
        <text x={CX} y={318} textAnchor="middle" fill="var(--color-brass)" style={{ font: '600 30px var(--font-jakarta), sans-serif', letterSpacing: "0.42em" }}>
          {tagline}
        </text>
      ) : null}
      <text x={CX} y={548} textAnchor="middle" textLength={820} lengthAdjust="spacingAndGlyphs" fill="var(--color-gold)" style={{ fontFamily: "var(--font-display), serif", fontSize: 220, fontWeight: 400, letterSpacing: "0.04em" }}>
        {word}
      </text>
      <path d="M140 640 H860" stroke="var(--color-brass)" strokeOpacity={0.5} strokeWidth={2} />
    </>
  );

  return (
    <div
      ref={stageRef}
      className={className}
      style={{ cursor: !still && s.pop > 0.9 ? "crosshair" : undefined }}
      onPointerMove={(e) => (pointer.current = { x: e.clientX, y: e.clientY })}
      onPointerLeave={() => (pointer.current = null)}
      onPointerDown={() => {
        if (s.pop > 0.5) squintAt.current = performance.now();
      }}
    >
      <svg viewBox={FRAME} preserveAspectRatio="xMidYMid slice" role="img" aria-label={label} className="block h-full w-full">
        <defs>
          <radialGradient id={id + "-face"} cx="0.5" cy="0.32" r="0.55">
            <stop offset="0" stopColor={COAT_HI} stopOpacity={0.55} />
            <stop offset="0.6" stopColor={COAT_HI} stopOpacity={0.12} />
            <stop offset="1" stopColor="#000" stopOpacity={0.35} />
          </radialGradient>
          {/* warm light along the outline, as in the studio plate */}
          <linearGradient id={id + "-rim"} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#b8875a" stopOpacity={0.32} />
            <stop offset="0.12" stopColor="#b8875a" stopOpacity={0} />
            <stop offset="0.88" stopColor="#b8875a" stopOpacity={0} />
            <stop offset="1" stopColor="#b8875a" stopOpacity={0.26} />
          </linearGradient>
          <radialGradient id={id + "-neck"} cx="0.5" cy="0.45" r="0.5">
            <stop offset="0" stopColor="#2a2019" stopOpacity={0.9} />
            <stop offset="1" stopColor="#2a2019" stopOpacity={0} />
          </radialGradient>
          <radialGradient id={id + "-iris"} cx="0.45" cy="0.4" r="0.6">
            <stop offset="0" stopColor="#7a4a26" />
            <stop offset="0.45" stopColor="#4a2914" />
            <stop offset="0.85" stopColor="#1f110a" />
            <stop offset="1" stopColor="#0a0604" />
          </radialGradient>
          <linearGradient id={id + "-lid"} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#000" stopOpacity={0.7} />
            <stop offset="1" stopColor="#000" stopOpacity={0} />
          </linearGradient>
          <linearGradient id={id + "-curl-top"} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fffdf8" />
            <stop offset="1" stopColor="#ddd4c6" />
          </linearGradient>
          <linearGradient id={id + "-curl-bottom"} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#fffdf8" />
            <stop offset="1" stopColor="#ddd4c6" />
          </linearGradient>
          <filter id={id + "-soft"} x="-20%" y="-50%" width="140%" height="200%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
          <filter id={id + "-blur2"} x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="2.5" />
          </filter>
          <filter id={id + "-rough"} x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="4" />
            <feDisplacementMap in="SourceGraphic" scale="10" />
          </filter>
        </defs>

        <g transform={"translate(" + shake.toFixed(2) + " " + (shake * 0.4).toFixed(2) + ")"}>
          {s.open > 0 ? (
            <g transform={horse}>
              <Coat id={id} />
              {EYES.map(([x, y], i) => (
                <Eye key={i} id={id} x={x} y={y} flip={i === 0} look={still ? [0, 0] : f.look} blink={blink} pupil={pupil} scale={eyeScale} />
              ))}
            </g>
          ) : null}

          {s.open > 0 ? (
            <>
              <Half id={id} side="top" line={LINE} open={s.open}>
                {sheet}
              </Half>
              <Half id={id} side="bottom" line={LINE} open={s.open}>
                {sheet}
              </Half>
            </>
          ) : (
            sheet
          )}

          {s.crack > 0 && s.open < 0.15 && crack.length > 1 ? (
            <path d={d(crack, false)} fill="none" stroke="var(--color-bone)" strokeWidth={2.4} strokeLinejoin="bevel" opacity={1 - s.open / 0.15} />
          ) : null}
        </g>
      </svg>
    </div>
  );
}

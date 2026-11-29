"use client";

import { motion, useMotionValueEvent, useTransform, type MotionValue } from "motion/react";
import { useLenis } from "lenis/react";
import { useState, type ReactNode } from "react";
import { FilmImage } from "@/components/film/FilmImage";
import { Headline } from "@/components/film/Headline";
import { Cta, Label } from "@/components/film/Marks";
import { PinnedScene } from "@/components/film/PinnedScene";
import { r } from "@/components/film/range";
import { guardianWindows as g, type GuardianWindow } from "@/lib/content/parents";
import { cn } from "@/lib/utils";

const SECTION_ID = "guardian-windows";
const N = g.windows.length;
/** The share of the pinned scroll over which two windows cross-fade, either side of each boundary. */
const FADE = 0.035;

/**
 * The five windows into a cadet's day on /parents (Act II directive, 29 Nov 2026). The scene pins for one screen of scroll per window
 * and every change is read straight off the scroll position: each picture's opacity and a slight scale, the caption's opacity, and the
 * gold bar on the rail (transform only). Nothing runs on a timer, so scrolling back up plays the same frames in reverse with no
 * snapping, and nothing holds the page. Reduced motion: no pin; the five windows are stacked.
 */
export function GuardianWindows() {
  return (
    <PinnedScene id={SECTION_ID} length={N + 0.6} label={`${g.inscription} ${g.voice}`} className="bg-night" reducedFallback={<Stacked />}>
      {(progress) => <Stage progress={progress} />}
    </PinnedScene>
  );
}

/**
 * A picture's opacity: it fades in over the one before (later windows sit on top) and stays fully opaque until the next one has
 * covered it, so the frame never thins and the dark ground never shows through (review, 29 Nov 2026).
 */
function usePictureOpacity(progress: MotionValue<number>, i: number) {
  const a = i / N;
  const b = (i + 1) / N;
  const input = i === 0 ? r(0, b + FADE, b + FADE + 0.002) : i === N - 1 ? r(a - FADE, a + FADE, 1) : r(a - FADE, a + FADE, b + FADE, b + FADE + 0.002);
  const output = i === 0 ? [1, 1, 0] : i === N - 1 ? [0, 1, 1] : [0, 1, 1, 0];
  return useTransform(progress, input, output);
}

/** A caption's opacity: the outgoing one fades out before the incoming one fades in, so two captions never overlap. */
function useCaptionOpacity(progress: MotionValue<number>, i: number) {
  const a = i / N;
  const b = (i + 1) / N;
  const input = i === 0 ? r(0, b - FADE, b) : i === N - 1 ? r(a, a + FADE, 1) : r(a, a + FADE, b - FADE, b);
  const output = i === 0 ? [1, 1, 0] : i === N - 1 ? [0, 1, 1] : [0, 1, 1, 0];
  return useTransform(progress, input, output);
}

/** The rail bar's position in item heights: it holds on each window and glides across each boundary with the cross-fade. */
function useBarStops() {
  const input: number[] = [0];
  const output: number[] = [0];
  for (let k = 1; k < N; k++) {
    input.push(k / N - FADE, k / N + FADE);
    output.push(k - 1, k);
  }
  input.push(1);
  output.push(N - 1);
  return { input: r(...input), output };
}

function Picture({ w, i, progress }: { w: GuardianWindow; i: number; progress: MotionValue<number> }) {
  const opacity = usePictureOpacity(progress, i);
  const scale = useTransform(progress, r(i / N - FADE, (i + 1) / N + FADE), [1.04, 1]);
  return (
    <motion.div className="absolute inset-0 will-change-[opacity,transform]" style={{ opacity, scale }}>
      <FilmImage name={w.image} sizes="(min-width: 1024px) 60vw, 100vw" />
    </motion.div>
  );
}

function Caption({ w, i, progress }: { w: GuardianWindow; i: number; progress: MotionValue<number> }) {
  const opacity = useCaptionOpacity(progress, i);
  return (
    <motion.div className="col-start-1 row-start-1" style={{ opacity }}>
      <p className="label text-brass">{w.scene}</p>
      <p className="t-voice mt-1 text-2xl text-bone lg:hidden">{w.title}</p>
      {/* On a short phone screen the caption keeps two lines so the picture keeps its room. */}
      <p className="mt-2 max-w-2xl text-sand [@media(max-height:700px)]:line-clamp-2">{w.caption}</p>
    </motion.div>
  );
}

function Stage({ progress }: { progress: MotionValue<number> }) {
  const lenis = useLenis();
  const [active, setActive] = useState(0);
  useMotionValueEvent(progress, "change", (p) => setActive(Math.min(N - 1, Math.max(0, Math.floor(p * N)))));
  const bar = useBarStops();
  const barY = useTransform(progress, bar.input, bar.output.map((v) => `${v * 100}%`));
  const barX = useTransform(progress, bar.input, bar.output.map((v) => `${v * 100}%`));

  /** Scroll to the middle of a window's share of the pinned scene. */
  const go = (i: number) => {
    const section = document.getElementById(SECTION_ID);
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const span = section.offsetHeight - window.innerHeight;
    const y = top + ((i + 0.5) / N) * span;
    if (lenis) lenis.scrollTo(y, { duration: 1.1 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <div className="gutter flex h-full flex-col pb-[clamp(1.25rem,4vh,3rem)] pt-[clamp(5.5rem,11vh,7.5rem)]">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div>
          <Label className="[@media(max-height:700px)]:hidden">{g.label}</Label>
          <Headline id="guardian-windows-h" className="mt-3 [@media(max-height:700px)]:mt-0" inscription={g.inscription} voice={g.voice} size="3" />
        </div>
        <Cta href={g.portal.href} variant="link">
          {g.portal.label}
        </Cta>
      </div>

      {/* Phone rail: five numbered steps with a sliding bar. */}
      <ol className="relative mt-5 grid grid-cols-5 border-b border-line lg:hidden" aria-label="The five windows">
        <motion.span aria-hidden className="absolute bottom-[-1px] left-0 h-0.5 w-1/5 bg-gold will-change-transform" style={{ x: barX }} />
        {g.windows.map((w, i) => (
          <li key={w.id}>
            <button
              type="button"
              onClick={() => go(i)}
              aria-current={active === i ? "step" : undefined}
              aria-label={`${w.n} ${w.title}`}
              className={cn("font-mono flex min-h-11 w-full items-center justify-center text-xs tracking-[0.12em] transition-colors duration-300", active === i ? "text-gold" : "text-dust")}
            >
              {w.n}
            </button>
          </li>
        ))}
      </ol>

      <div className="mt-5 grid min-h-0 flex-1 gap-6 lg:mt-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.7fr)] lg:gap-12">
        {/* Desktop rail: the window titles, with the gold bar gliding between them. */}
        <ol className="relative hidden self-start border-t border-line lg:block" aria-label="The five windows">
          <motion.span aria-hidden className="absolute left-0 top-0 h-14 w-0.5 bg-gold will-change-transform" style={{ y: barY }} />
          {g.windows.map((w, i) => (
            <li key={w.id}>
              <button
                type="button"
                onClick={() => go(i)}
                aria-current={active === i ? "step" : undefined}
                className="flex h-14 w-full items-center gap-4 border-b border-line pl-5 text-left"
              >
                <span className={cn("font-mono text-xs tracking-[0.12em] transition-colors duration-300", active === i ? "text-gold" : "text-dust")}>{w.n}</span>
                <span className={cn("t-voice text-xl transition-colors duration-300", active === i ? "text-gold" : "text-bone hover:text-gold")}>{w.title}</span>
              </button>
            </li>
          ))}
        </ol>

        <div className="flex min-h-0 flex-col">
          <div className="tone-photo relative min-h-[28svh] flex-1 overflow-hidden bg-night">
            {g.windows.map((w, i) => (
              <Picture key={w.id} w={w} i={i} progress={progress} />
            ))}
          </div>
          <div className="mt-4 grid min-h-[5.5rem]">
            {g.windows.map((w, i) => (
              <Caption key={w.id} w={w} i={i} progress={progress} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Reduced motion: the five windows one after another, nothing pinned or moving. */
function Stacked() {
  return (
    <div className="gutter py-[clamp(5rem,12vh,9rem)]">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div>
          <Label>{g.label}</Label>
          <Headline id="guardian-windows-h" className="mt-3" inscription={g.inscription} voice={g.voice} size="3" />
        </div>
        <Cta href={g.portal.href} variant="link">
          {g.portal.label}
        </Cta>
      </div>
      <ol className="mt-12 grid gap-14">
        {g.windows.map((w) => (
          <Row key={w.id} w={w}>
            <FilmImage name={w.image} sizes="(min-width: 1024px) 55vw, 100vw" />
          </Row>
        ))}
      </ol>
    </div>
  );
}

function Row({ w, children }: { w: GuardianWindow; children: ReactNode }) {
  return (
    <li className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end lg:gap-12">
      <div className="tone-photo relative aspect-[16/10] overflow-hidden bg-night">{children}</div>
      <div>
        <p className="font-mono text-xs tracking-[0.12em] text-gold">{w.n}</p>
        <p className="t-voice mt-2 text-3xl text-bone">{w.title}</p>
        <p className="label mt-3 text-brass">{w.scene}</p>
        <p className="mt-3 max-w-xl text-sand">{w.caption}</p>
      </div>
    </li>
  );
}

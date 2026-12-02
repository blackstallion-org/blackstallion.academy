"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { gsap } from "gsap";
import { motion, useMotionValueEvent, useTransform, type MotionValue } from "motion/react";
import { r } from "@/components/film/range";
import { FilmImage } from "@/components/film/FilmImage";
import { PinnedScene } from "@/components/film/PinnedScene";
import type { MediaKey } from "@/lib/content/media";
import { AncestryMap } from "@/components/sections/legend/AncestryMap";
import { SeaLanesFilm } from "@/components/sections/legend/SeaLanesFilm";

/**
 * Full-screen chapters that slide over one another like curtains as the reader scrolls
 * (after the GSAP "Animated Sections" demo, without hijacking the wheel). The scene pins; crossing each
 * scroll threshold brings in the next chapter: the outer and inner wrappers counter-slide so the photo
 * appears to be uncovered in place, and the heading's letters rise in a random order.
 * Scrolling back reverses the direction. Reduced motion: stacked chapters, no pin, no travel.
 * Accessibility: the animated stage is visual only (aria-hidden); every chapter is also rendered once as plain text for
 * screen readers, so no chapter depends on the scroll position to be read.
 */
export type Chapter = {
  /** One of the site's graded stills, or a supplied photograph (`photo`, drawn as it is, with a credit line). */
  image?: MediaKey;
  photo?: { src: string; alt: string; position: string };
  credit?: string;
  time: string;
  title: string;
  line: string;
  /** Names the discipline in the photograph (e.g. "Mounted archery"), shown in the kicker with its cue mark. */
  kicker?: string;
  /** A small drawn mark matching what the rider is doing. */
  cue?: "bow";
  /** A frame drawn in code instead of a photograph (Desert Ancestry scene 02, 30 Nov 2026). */
  art?: "ancestry-map" | "sea-lanes-film";
  /** The film behind `art: "sea-lanes-film"` (2 Dec 2026): it plays once, to the end, and holds the curtain on its frame while it does. */
  film?: ChapterFilm;
};

/** A timed film that fills a curtain frame (scripts/sea-lanes/ makes the one in Desert Ancestry scene 02). */
export type ChapterFilm = {
  /** 16:9 and 4:5 cuts of the same film, and a still of each. */
  wide: string;
  tall: string;
  posterWide: string;
  posterTall: string;
  title: string;
  alt: string;
  seconds: number;
};

/** Recurve bow at full draw, arrow on the string: the cue for mounted archery frames. */
function BowMark() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="mr-1.5 inline-block h-[1.15em] w-[1.15em] -translate-y-[0.08em] align-middle text-gold" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 3c-2 1.5 -2.4 3 -1.6 4.4C15 10 15 14 13.4 16.6c-0.8 1.4 -0.4 2.9 1.6 4.4" />
      <path d="M15 3 7 12l8 9" />
      <path d="M4 12h17" />
      <path d="m19 10 2 2-2 2" />
    </svg>
  );
}

type CurtainChaptersProps = {
  id?: string;
  label: string;
  chapters: Chapter[];
  /** Shown after each time, e.g. "Sample" when the times are illustrative. */
  timeNote?: string;
  /**
   * "curtain" (default): the frames slide over one another. "crossfade": the next frame fades in over the last
   * (/safety, founder's Chapter 10 directive, 29 Nov 2026).
   */
  transition?: "curtain" | "crossfade";
  /** A slow Ken Burns drift: each frame scales from 1 to 1.02 while it is on screen (transform only). */
  drift?: boolean;
};

/** The share of a frame's scroll the reader must pass a boundary by before the frame changes. */
const HYSTERESIS = 0.03;

/** One frame's drift, tied to the scroll through that frame's share of the pinned scene. */
function Drift({ progress, i, total, on, children }: { progress: MotionValue<number>; i: number; total: number; on: boolean; children: ReactNode }) {
  const scale = useTransform(progress, r(i / total, (i + 1) / total), [1, 1.02]);
  if (!on) return <>{children}</>;
  return (
    <motion.div className="absolute inset-0 will-change-transform" style={{ scale }}>
      {children}
    </motion.div>
  );
}

function Frame({ c, i, total, timeNote, progress, onFilmPlaying }: { c: Chapter; i: number; total: number; timeNote?: string; progress?: MotionValue<number>; onFilmPlaying?: (i: number, playing: boolean) => void }) {
  // One stable callback per frame, so the film's effect does not re-run on every render.
  const filmPlaying = useCallback((playing: boolean) => onFilmPlaying?.(i, playing), [onFilmPlaying, i]);
  return (
    <>
      {c.art === "sea-lanes-film" && c.film ? (
        <SeaLanesFilm film={c.film} onPlayingChange={filmPlaying} />
      ) : c.art === "ancestry-map" ? (
        <AncestryMap progress={progress} start={i / total} end={(i + 1) / total} />
      ) : c.photo ? (
        <Image src={c.photo.src} alt="" fill sizes="100vw" className="object-cover [filter:var(--grade-deep)]" style={{ objectPosition: c.photo.position }} />
      ) : c.image ? (
        <FilmImage name={c.image} grade="deep" sizes="100vw" />
      ) : null}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgb(var(--shade-rgb)/0.74)_0%,rgb(var(--shade-rgb)/0.5)_36%,rgb(var(--shade-rgb)/0)_72%)]" />
      <div aria-hidden className="gutter pointer-events-none absolute inset-x-0 bottom-0 pb-[12vh]">
        <p className="label text-sand">
          <span className="font-mono text-gold">{c.time}</span>
          {timeNote ? ` · ${timeNote}` : null} · {String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          {c.kicker ? (
            <>
              {" · "}
              <span className="text-bone">
                {c.cue === "bow" ? <BowMark /> : null}
                {c.kicker}
              </span>
            </>
          ) : null}
        </p>
        <h3 className="t-voice mt-4 max-w-[14ch] text-display-2 text-bone" data-curtain-heading>
          {c.title}
        </h3>
        <p className="t-story mt-4 max-w-xl text-lede text-sand">{c.line}</p>
      </div>
      {c.credit ? (
        <p aria-hidden className="pointer-events-none absolute bottom-3 right-[max(16px,4vw)] max-w-[min(28rem,62vw)] text-right text-[0.62rem] leading-snug text-sand/80">{c.credit}</p>
      ) : null}
    </>
  );
}

function split(el: HTMLElement) {
  if (el.dataset.split) return Array.from(el.querySelectorAll<HTMLElement>("[data-ch]"));
  const text = el.textContent ?? "";
  el.setAttribute("aria-label", text);
  el.textContent = "";
  const words = text.split(" ");
  words.forEach((word, wi) => {
    const w = document.createElement("span");
    w.className = "inline-block overflow-hidden align-bottom";
    w.setAttribute("aria-hidden", "true");
    for (const ch of word) {
      const s = document.createElement("span");
      s.className = "inline-block";
      s.dataset.ch = "";
      s.textContent = ch;
      w.appendChild(s);
    }
    el.appendChild(w);
    if (wi < words.length - 1) el.appendChild(document.createTextNode(" "));
  });
  el.dataset.split = "1";
  return Array.from(el.querySelectorAll<HTMLElement>("[data-ch]"));
}

function Stage({ chapters, progress, timeNote, transition = "curtain", drift = false }: { chapters: Chapter[]; progress: MotionValue<number>; timeNote?: string; transition?: "curtain" | "crossfade"; drift?: boolean }) {
  const [index, setIndex] = useState(0);
  const sections = useRef<(HTMLDivElement | null)[]>([]);
  const outers = useRef<(HTMLDivElement | null)[]>([]);
  const inners = useRef<(HTMLDivElement | null)[]>([]);
  const images = useRef<(HTMLDivElement | null)[]>([]);
  const current = useRef(-1);
  const tl = useRef<gsap.core.Timeline | null>(null);
  /** The frame the running transition came from and went to, so a reversal can run it backwards. */
  const last = useRef<{ from: number; to: number } | null>(null);
  const target = useRef(0);

  /** The frame a playing film holds the curtain on (2 Dec 2026): scrolling cannot move on until it ends, is paused or is skipped. */
  const hold = useRef<number | null>(null);

  // Act II directive (29 Nov 2026): a frame changes only once the scroll is clearly past a boundary (HYSTERESIS of a frame's
  // share), so a reader resting on a boundary or nudging back and forth does not flip the frames to and fro.
  const follow = (p: number) => {
    if (hold.current !== null) return;
    const raw = p * chapters.length;
    const cur = target.current;
    let next = cur;
    if (raw >= cur + 1 + HYSTERESIS) next = Math.min(chapters.length - 1, Math.floor(raw - HYSTERESIS));
    else if (raw < cur - HYSTERESIS) next = Math.max(0, Math.floor(raw + HYSTERESIS));
    if (next !== cur) {
      target.current = next;
      setIndex(next);
    }
  };
  useMotionValueEvent(progress, "change", follow);
  const onFilmPlaying = useCallback((i: number, playing: boolean) => {
    if (playing) { hold.current = i; return; }
    if (hold.current !== i) return;
    hold.current = null;
    follow(progress.get());
    // eslint-disable-next-line react-hooks/exhaustive-deps -- follow reads only refs and the chapter count
  }, [progress, chapters.length]);

  useEffect(() => {
    const prev = current.current;
    if (prev === index) return;
    current.current = index;
    // The first chapter is shown as rendered (its title would otherwise rise at hydration, long before it is on screen);
    // titles rise from the second chapter on.
    if (prev === -1) return;
    const dir = index > prev ? 1 : -1;
    // Scrolling straight back while a frame is still arriving: run that same transition backwards from where it is, instead of
    // snapping it to its end and starting a new one (the jump readers saw when changing direction).
    const running = tl.current;
    if (running && running.isActive() && last.current && last.current.from === index && last.current.to === prev) {
      const arriving = prev;
      last.current = { from: prev, to: index };
      running.eventCallback("onReverseComplete", () => {
        gsap.set(sections.current[arriving], { autoAlpha: 0, zIndex: 0 });
        gsap.set(sections.current[index], { autoAlpha: 1, zIndex: 1 });
      });
      running.reverse();
      return;
    }
    // Settle the previous transition in the direction it was heading, then retire it. A reversed timeline must go to 0 (which
    // applies its reverse end state); progress(1) on it would restart it backwards and its stale callback would later hide the
    // current frame (review, 29 Nov 2026).
    const old = tl.current;
    if (old) {
      if (old.reversed()) old.progress(0);
      else old.progress(1);
      old.kill();
    }
    last.current = { from: prev, to: index };
    const t = gsap.timeline({ defaults: { duration: 1.1, ease: "power2.inOut" } });
    if (transition === "crossfade") {
      // The new frame fades in on top; the last one leaves only once it is covered.
      gsap.set(sections.current[prev], { zIndex: 0 });
      t.fromTo(sections.current[index], { autoAlpha: 0, zIndex: 1 }, { autoAlpha: 1, duration: 1 }, 0).set(sections.current[prev], { autoAlpha: 0 });
      const fadeHeading = sections.current[index]?.querySelector<HTMLElement>("[data-curtain-heading]");
      if (fadeHeading) t.fromTo(split(fadeHeading), { autoAlpha: 0, yPercent: 120 * dir }, { autoAlpha: 1, yPercent: 0, duration: 0.9, ease: "power2.out", stagger: { each: 0.025, from: "random" } }, 0.2);
      tl.current = t;
      return;
    }
    if (prev >= 0) {
      gsap.set(sections.current[prev], { zIndex: 0 });
      t.to(images.current[prev], { yPercent: -15 * dir }, 0).set(sections.current[prev], { autoAlpha: 0 });
    }
    gsap.set(sections.current[index], { autoAlpha: 1, zIndex: 1 });
    if (prev >= 0) {
      t.fromTo([outers.current[index], inners.current[index]], { yPercent: (k: number) => (k ? -100 * dir : 100 * dir) }, { yPercent: 0 }, 0);
      t.fromTo(images.current[index], { yPercent: 15 * dir }, { yPercent: 0 }, 0);
    }
    const heading = sections.current[index]?.querySelector<HTMLElement>("[data-curtain-heading]");
    if (heading) {
      t.fromTo(split(heading), { autoAlpha: 0, yPercent: 120 * dir }, { autoAlpha: 1, yPercent: 0, duration: 0.9, ease: "power2.out", stagger: { each: 0.025, from: "random" } }, 0.2);
    }
    tl.current = t;
  }, [index, transition]);

  useEffect(() => () => void tl.current?.kill(), []);

  // A stage with a film in it has controls, so it cannot be hidden from assistive tech; its captions are (Frame) and the list above them is the text.
  const hasFilm = chapters.some((c) => c.film);
  return (
    <div aria-hidden={hasFilm ? undefined : true} className="relative h-full overflow-hidden">
      {chapters.map((c, i) => (
        <div
          key={c.title}
          ref={(el) => {
            sections.current[i] = el;
          }}
          className="absolute inset-0"
          style={{ visibility: i === 0 ? "visible" : "hidden" }}
        >
          <div ref={(el) => { outers.current[i] = el; }} className="h-full w-full overflow-hidden">
            <div ref={(el) => { inners.current[i] = el; }} className="h-full w-full overflow-hidden">
              <div ref={(el) => { images.current[i] = el; }} className="absolute inset-0">
                <Drift progress={progress} i={i} total={chapters.length} on={drift}>
                  <Frame c={c} i={i} total={chapters.length} timeNote={timeNote} progress={progress} onFilmPlaying={onFilmPlaying} />
                </Drift>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function CurtainChapters({ id, label, chapters, timeNote, transition, drift }: CurtainChaptersProps) {
  const reducedFallback = (
    <div>
      <h2 className="sr-only">{label}</h2>
      {chapters.map((c, i) => (
        <div key={c.title} className="tone-photo relative h-[80svh] min-h-[480px] overflow-hidden bg-night">
          <Frame c={c} i={i} total={chapters.length} timeNote={timeNote} />
        </div>
      ))}
    </div>
  );
  return (
    <PinnedScene id={id} label={label} length={chapters.length + 0.5} className="tone-photo bg-night" reducedFallback={reducedFallback}>
      {(progress) => (
        <>
          <div className="sr-only">
            <h2>{label}</h2>
            <ol>
              {chapters.map((c) => (
                <li key={c.title}>
                  <h3>{c.kicker ? `${c.kicker}: ${c.title}` : c.title}</h3>
                  <p>
                    {c.time}
                    {timeNote ? ` (${timeNote.toLowerCase()})` : ""}: {c.line}
                  </p>
                </li>
              ))}
            </ol>
          </div>
          <Stage chapters={chapters} progress={progress} timeNote={timeNote} transition={transition} drift={drift} />
        </>
      )}
    </PinnedScene>
  );
}

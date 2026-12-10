"use client";

import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { whenNearViewport } from "@/lib/motion/near-viewport";
import { useReducedMotion } from "@/lib/motion/reduced";
import { saveDataMode } from "@/lib/motion/save-data";
import { cn } from "@/lib/utils";

const RING = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";
/** Obsidian glass with an antique-gold hairline: the house controls (same as the Marwari film's). */
const CONTROL = "grid place-items-center rounded-full border border-gold/50 bg-[rgb(var(--shade-rgb)/0.62)] text-gold backdrop-blur-[3px] transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-night";

const noSubscribe = () => () => {};

type Film = { wide: string; phone: string; poster: string; title: string; alt: string; caption: string; seconds: number };

/**
 * The gallop film beside the narrative on /legend (owner, 2 Dec 2026), in the place the Arabian dither panel held.
 *
 * - It downloads nothing until the panel is within half a screen of the viewport, then plays muted and looping, and only while at least
 *   a third of it is on screen and the tab is visible (it pauses otherwise, so nothing plays or sounds unseen).
 * - A sound button turns the sound on and off (pressing it is the gesture browsers want); a pause button stops it for good until pressed
 *   again (an autoplaying film needs one, WCAG 2.2.2).
 * - Reduced motion and Data Saver: the poster only, with a Play button and nothing downloaded or played until it is pressed.
 * - The lighter 480p file is chosen below 640 px. The poster shows until the first frame plays, so the box is never black.
 * - Sticky beside the paragraphs on wide screens (not under reduced motion); above them on phones. Controls sit at the foot of the panel.
 */
export function GallopPanel({ film }: { film: Film }) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const saver = useSyncExternalStore(noSubscribe, saveDataMode, () => false);
  // null on the server and until hydration: nothing is requested before the client knows which file it wants
  const phone = useSyncExternalStore(noSubscribe, () => window.matchMedia("(max-width: 639px)").matches, () => null);
  const file = phone === null ? null : phone ? film.phone : film.wide;
  // Held back: the visitor asked for less motion or less data, so only a press starts the film.
  const held = reduced || saver;
  const [armed, setArmed] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [hasFrame, setHasFrame] = useState(false);
  const [failed, setFailed] = useState(false);
  // Set when the visitor pauses it themselves: scrolling back must not restart what they stopped.
  const userPaused = useRef(false);

  // 1 · load: near the viewport (never when held back: only a press arms it)
  useEffect(() => {
    const el = box.current;
    if (!el || held) return;
    return whenNearViewport(el, () => setArmed(true), "50% 0px");
  }, [held]);

  // 2 · play while seen
  useEffect(() => {
    const v = video.current;
    const el = box.current;
    if (!v || !el || !armed || !file || typeof IntersectionObserver === "undefined") return;
    if (held && !pressed) return;
    let visible = false;
    const blocked = () => {
      // A browser that refuses sound: retry muted. A browser that refuses even that (a low-power mode) leaves the poster and the Play button.
      if (!v.muted) { v.muted = true; setMuted(true); v.play().catch(() => {}); }
    };
    const sync = () => {
      if (visible && !document.hidden && !userPaused.current) v.play().catch(blocked);
      else v.pause();
    };
    const io = new IntersectionObserver(([entry]) => { visible = entry.intersectionRatio >= 0.35; sync(); }, { threshold: [0, 0.35, 0.6, 1] });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", sync); v.pause(); };
  }, [armed, file, held, pressed]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (!armed) { setArmed(true); setPressed(true); userPaused.current = false; return; }
    if (!pressed) setPressed(true);
    if (v.paused) { userPaused.current = false; v.play().catch(() => { v.muted = true; setMuted(true); v.play().catch(() => {}); }); }
    else { userPaused.current = true; v.pause(); }
  };
  const toggleSound = () => {
    const v = video.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted && v.paused && armed && !userPaused.current) v.play().catch(() => {});
  };

  return (
    <figure className="lg:sticky lg:top-28 lg:self-start motion-reduce:lg:static">
      <div ref={box} className="tone-photo relative isolate aspect-video overflow-hidden border border-line bg-night">
        <video
          ref={video}
          className={cn("absolute inset-0 h-full w-full object-cover transition-opacity duration-700", hasFrame ? "opacity-100" : "opacity-0")}
          src={armed && file ? file : undefined}
          muted
          loop
          playsInline
          preload={armed ? "auto" : "none"}
          aria-label={film.alt}
          onPlaying={() => { setPlaying(true); setHasFrame(true); }}
          onPause={() => setPlaying(false)}
          onError={(e) => { const el = e.currentTarget; if (el.error) setFailed(true); }}
        />
        {/* The poster until the film has its first frame. */}
        {!hasFrame && (
          // eslint-disable-next-line @next/next/no-img-element -- a 960 px still, shown while the film has not started
          <img src={film.poster} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
        )}
        {held && !pressed && !failed && (
          <button type="button" onClick={toggle} aria-label={`Play the film · ${film.seconds} s: ${film.title}`} className={cn("group absolute inset-0 grid place-items-center bg-[rgb(var(--shade-rgb)/0.4)] transition-colors duration-500 hover:bg-[rgb(var(--shade-rgb)/0.28)]", RING)}>
            <span className="flex flex-col items-center gap-3 px-4 text-center">
              <span className={cn(CONTROL, "h-14 w-14 group-hover:border-gold group-hover:bg-gold group-hover:text-night")}>
                <Play size={20} strokeWidth={1.4} aria-hidden className="translate-x-[1px]" />
              </span>
              <span className="label text-bone [text-shadow:0_1px_10px_rgb(var(--shade-rgb)/0.85)]">Play the film · {film.seconds} s</span>
            </span>
          </button>
        )}
        {!failed && (!held || pressed) && (
          <div className="absolute bottom-3 left-3 flex items-center gap-2 md:bottom-4 md:left-4">
            <button type="button" onClick={toggle} aria-label={playing ? "Pause the film" : "Play the film"} className={cn(CONTROL, RING, "h-11 w-11")}>
              {playing ? <Pause size={17} strokeWidth={1.4} aria-hidden /> : <Play size={17} strokeWidth={1.4} aria-hidden className="translate-x-[1px]" />}
            </button>
            <button type="button" onClick={toggleSound} aria-pressed={!muted} aria-label={muted ? "Turn the film's sound on" : "Turn the film's sound off"} className={cn(CONTROL, RING, "h-11 w-11")}>
              {muted ? <VolumeX size={17} strokeWidth={1.4} aria-hidden /> : <Volume2 size={17} strokeWidth={1.4} aria-hidden />}
            </button>
          </div>
        )}
        {failed && <p role="alert" className="t-ui absolute inset-x-4 bottom-4 text-sm text-bone [text-shadow:0_1px_8px_rgb(var(--shade-rgb)/0.9)]">The film could not be loaded. The story continues beside it.</p>}
      </div>
      <figcaption className="t-ui mt-3 text-xs text-dust">{film.caption}</figcaption>
    </figure>
  );
}

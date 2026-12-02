"use client";

import { Pause, Play, RotateCcw, SkipForward, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ChapterFilm } from "@/components/motion/fx/CurtainChapters";
import { cn } from "@/lib/utils";

const RING = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";
/** Obsidian glass with an antique-gold hairline: the house controls (same as the Marwari film's). */
const CONTROL = "grid place-items-center rounded-full border border-gold/50 bg-[rgb(var(--shade-rgb)/0.62)] text-gold backdrop-blur-[3px] transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-night";

/**
 * Desert Ancestry scene 02, "Across the sea lanes" (owner, 2 Dec 2026): the antique chart as a 24 s film with a song of its own
 * (made by scripts/sea-lanes/render.mjs from scripts/sea-lanes/chart.html). The still shows first; nothing downloads until the reader
 * presses Play, and that press is the gesture browsers want before sound. It plays once, to the end: while it plays the curtain holds
 * this frame (`onPlayingChange`, CurtainChapters), so scrolling cannot cut the song off; "Skip" lets go of it. If the film scrolls out of
 * view it pauses (never plays on unseen). Reduced motion and Data Saver change nothing here: the film only ever plays on a press.
 */
export function SeaLanesFilm({ film, onPlayingChange }: { film: ChapterFilm; onPlayingChange?: (playing: boolean) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [muted, setMuted] = useState(false);
  const [failed, setFailed] = useState(false);
  const [hasFrame, setHasFrame] = useState(false);

  // The curtain holds this frame while the film plays; it is released when it pauses, ends, fails or leaves.
  useEffect(() => {
    onPlayingChange?.(playing);
    return () => onPlayingChange?.(false);
  }, [playing, onPlayingChange]);

  // A film nobody can see does not play on: pause it when it has mostly left the screen.
  useEffect(() => {
    const el = box.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry && entry.intersectionRatio < 0.2) video.current?.pause();
    }, { threshold: [0, 0.2, 1] });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const play = () => {
    const v = video.current;
    if (!v) return;
    setStarted(true);
    if (ended) { v.currentTime = 0; setEnded(false); }
    v.play().catch(() => {
      // A missing or undecodable file is a failure; anything else (a browser blocking sound) is retried muted.
      if (v.error || v.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) { setFailed(true); return; }
      v.muted = true;
      setMuted(true);
      v.play().catch(() => setFailed(true));
    });
  };
  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (!v.paused && !v.ended) v.pause();
    else play();
  };
  const toggleSound = () => {
    const v = video.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };
  const skip = () => {
    const v = video.current;
    if (!v) return;
    v.pause();
    if (Number.isFinite(v.duration)) v.currentTime = Math.max(0, v.duration - 0.05);
    setStarted(true);
    setHasFrame(true);
    setEnded(true);
  };

  return (
    <div className="absolute inset-0 bg-night">
      {/* On a phone the tall cut (4:5); from the small breakpoint up the wide one (16:9). Below the nav's 80 px, above the caption. */}
      <div
        ref={box}
        className="absolute left-1/2 top-[clamp(5rem,11vh,8rem)] aspect-[4/5] w-[min(100%,calc(50svh*4/5))] -translate-x-1/2 overflow-hidden border border-line bg-night sm:aspect-[16/9] sm:w-[min(100%,calc(55svh*16/9))]"
      >
        <video
          ref={video}
          className={cn("absolute inset-0 h-full w-full object-cover transition-opacity duration-700", hasFrame ? "opacity-100" : "opacity-0")}
          playsInline
          preload="none"
          aria-label={film.title}
          onPlay={() => setPlaying(true)}
          onPlaying={() => setHasFrame(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => { setPlaying(false); setEnded(true); }}
          onError={(e) => { const v = e.currentTarget; if (v.error || v.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) setFailed(true); }}
        >
          <source media="(max-width: 639px)" src={film.tall} type="video/mp4" />
          {/* A <source> error does not bubble to the <video>: the last source reporting one means nothing could play. */}
          <source src={film.wide} type="video/mp4" onError={() => setFailed(true)} />
        </video>
        {/* The chart as it ends, until the film has its first frame. */}
        {!hasFrame && (
          <picture>
            <source media="(min-width: 640px)" srcSet={film.posterWide} />
            <img src={film.posterTall} alt={film.alt} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
          </picture>
        )}
        {!started && !failed && (
          <button type="button" onClick={toggle} aria-label={`Play the film: ${film.title}`} className={cn("group absolute inset-0 grid place-items-center bg-[rgb(var(--shade-rgb)/0.5)] transition-colors duration-500 hover:bg-[rgb(var(--shade-rgb)/0.38)]", RING)}>
            <span className="flex flex-col items-center gap-4 px-4 text-center">
              <span className={cn(CONTROL, "h-16 w-16 group-hover:border-gold group-hover:bg-gold group-hover:text-night")}>
                <Play size={22} strokeWidth={1.4} aria-hidden className="translate-x-[1px]" />
              </span>
              <span className="label text-bone [text-shadow:0_1px_10px_rgb(var(--shade-rgb)/0.85)]">Play the crossing · {film.seconds} s, with sound</span>
            </span>
          </button>
        )}
        {started && !failed && (
          <div className="absolute right-3 top-3 flex items-center gap-2 md:right-4 md:top-4">
            <button type="button" onClick={toggle} aria-label={ended ? "Replay the film" : playing ? "Pause the film" : "Play the film"} className={cn(CONTROL, RING, "h-11 w-11")}>
              {ended ? <RotateCcw size={17} strokeWidth={1.4} aria-hidden /> : playing ? <Pause size={17} strokeWidth={1.4} aria-hidden /> : <Play size={17} strokeWidth={1.4} aria-hidden className="translate-x-[1px]" />}
            </button>
            <button type="button" onClick={toggleSound} aria-pressed={!muted} aria-label="Film sound" className={cn(CONTROL, RING, "h-11 w-11")}>
              {muted ? <VolumeX size={17} strokeWidth={1.4} aria-hidden /> : <Volume2 size={17} strokeWidth={1.4} aria-hidden />}
            </button>
            {!ended && (
              <button type="button" onClick={skip} aria-label="Skip to the end of the film" className={cn(CONTROL, RING, "h-11 w-11")}>
                <SkipForward size={17} strokeWidth={1.4} aria-hidden />
              </button>
            )}
          </div>
        )}
        {failed && <p role="alert" className="t-ui absolute inset-x-4 bottom-4 text-sm text-bone [text-shadow:0_1px_8px_rgb(var(--shade-rgb)/0.9)]">The film could not be loaded. The story continues below.</p>}
      </div>
    </div>
  );
}

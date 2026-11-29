"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";

const RING = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";
/** Obsidian glass with an antique-gold hairline: the house controls (no third-party player chrome). */
const CONTROL = "grid place-items-center rounded-full border border-gold/50 bg-[rgb(var(--shade-rgb)/0.62)] text-gold backdrop-blur-[3px] transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-night";

type Props = {
  desktop: string;
  mobile: string;
  poster: string;
  posterAlt: string;
  title: string;
  caption: string;
};

/**
 * The Marwari film on /legend (owner's directive, 29 Nov 2026, Fix 1): self-hosted MP4 (no YouTube, no suggested videos, no
 * external audio), a studio Marwari poster, and the academy's own play/pause and sound buttons. Nothing downloads until the
 * visitor presses play; it then plays with sound (the press is the gesture browsers ask for).
 */
export function MarwariFilm({ desktop, mobile, poster, posterAlt, title, caption }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [failed, setFailed] = useState(false);
  // The poster stays until the film paints its first frame, so the box is never black.
  const [hasFrame, setHasFrame] = useState(false);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    setStarted(true);
    if (!v.paused) { v.pause(); return; }
    v.play().catch(() => {
      // A missing or undecodable file is a failure; anything else (e.g. a browser blocking sound) is retried muted.
      if (v.error || v.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) { setFailed(true); return; }
      v.muted = true;
      setMuted(true);
      v.play().catch(() => setFailed(true));
    });
  };
  const toggleSound = () => {
    const v = video.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  return (
    <figure>
      <div className="tone-photo relative aspect-video overflow-hidden border border-line bg-night">
        <video
          ref={video}
          className={cn("absolute inset-0 h-full w-full object-cover transition-opacity duration-700", hasFrame ? "opacity-100" : "opacity-0")}
          playsInline
          preload="none"
          aria-label={title}
          onPlay={() => setPlaying(true)}
          onPlaying={() => setHasFrame(true)}
          onPause={() => setPlaying(false)}
          onError={(e) => { const v = e.currentTarget; if (v.error || v.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) setFailed(true); }}
        >
          <source media="(max-width: 767px)" src={mobile} type="video/mp4" />
          {/* A <source> error does not bubble to the <video>: the last source reporting one means nothing could play. */}
          <source src={desktop} type="video/mp4" onError={() => setFailed(true)} />
        </video>
        {/* The studio poster until the film has its first frame. */}
        {!hasFrame && (
          // The studio still is 1064 x 720; contained, not cropped, so the curving ears and the hooves stay in the frame.
          <Image src={poster} alt={posterAlt} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-contain" priority={false} />
        )}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(0deg,rgb(var(--shade-rgb)/0.7),rgb(var(--shade-rgb)/0))]" />
        <div className="absolute bottom-4 left-4 flex items-center gap-3 md:bottom-6 md:left-6">
          <button type="button" onClick={toggle} disabled={failed} aria-label={playing ? `Pause the film: ${title}` : `Play the film: ${title}`} className={cn(CONTROL, RING, "h-14 w-14 disabled:opacity-40 md:h-16 md:w-16")}>
            {playing ? <Pause size={20} strokeWidth={1.4} aria-hidden /> : <Play size={20} strokeWidth={1.4} aria-hidden className="translate-x-[1px]" />}
          </button>
          {started && !failed && (
            <button type="button" onClick={toggleSound} aria-pressed={!muted} aria-label="Film sound" className={cn(CONTROL, RING, "h-12 w-12")}>
              {muted ? <VolumeX size={18} strokeWidth={1.4} aria-hidden /> : <Volume2 size={18} strokeWidth={1.4} aria-hidden />}
            </button>
          )}
          {!started && <span className="label text-bone [text-shadow:0_1px_8px_rgb(var(--shade-rgb)/0.7)]">Play the film</span>}
        </div>
      </div>
      <figcaption aria-live="polite" className="t-ui mt-3 text-xs text-dust">
        {failed ? "The film could not be loaded. The story continues below." : caption}
      </figcaption>
    </figure>
  );
}

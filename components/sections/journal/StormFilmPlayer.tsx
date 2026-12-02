"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { useFilmSound } from "@/lib/audio/film-sound";
import { useReducedMotion } from "@/lib/motion/reduced";
import { saveDataMode } from "@/lib/motion/save-data";
import { cn } from "@/lib/utils";

const noSubscribe = () => () => {};

/**
 * The storm film with its score (owner, 2 Dec 2026). Loops while on screen and pauses off it; the picture has hard edges
 * (no ivory or black fade). Sound follows the site's sound switch (lib/audio/film-sound.ts: the music ducks under it) and the
 * film's own Sound button, which sits in a row below the picture, never over it. Reduced
 * motion or Data Saver: the poster still only, and no Sound button.
 */
export function StormFilmPlayer({ src, phoneSrc, poster, label }: { src: string; phoneSrc: string; poster: string; label: string }) {
  const reduced = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const still = useSyncExternalStore(noSubscribe, saveDataMode, () => false);
  const phone = useSyncExternalStore(noSubscribe, () => window.matchMedia("(max-width: 767px)").matches, () => null);
  const file = phone === null ? null : phone ? phoneSrc : src;
  useFilmSound(videoRef);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !file || reduced || still) return;
    let visible = false;
    const sync = () => { if (visible && !document.hidden) video.play().catch(() => {}); else video.pause(); };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { threshold: 0.2 });
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", sync); video.pause(); };
  }, [reduced, file, still]);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    video.volume = 1;
    video.muted = !video.muted;
    if (!video.muted && video.paused) video.play().catch(() => {});
  };

  const showVideo = !reduced && !still && file;
  return (
    <>
      <div className="relative aspect-video max-h-[86svh] w-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element -- the poster is a decorative still under the film */}
        <img src={poster} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" />
        {showVideo ? (
          <video
            ref={videoRef}
            src={file}
            poster={poster}
            muted
            loop
            playsInline
            preload="metadata"
            tabIndex={-1}
            aria-hidden
            data-storm-film
            onPlaying={() => setPlaying(true)}
            onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
            className={cn("absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-out", playing ? "opacity-100" : "opacity-0")}
          />
        ) : null}
      </div>
      {showVideo ? (
        <div className="gutter mt-4 flex justify-end">
          <button
            type="button"
            data-film-sound
            onClick={toggleSound}
            aria-pressed={!muted}
            aria-label={muted ? `Sound off. Unmute ${label}` : `Sound on. Mute ${label}`}
            className="brass-trace label inline-flex min-h-11 items-center gap-2 rounded-full border border-brass/50 px-4 text-[0.66rem] text-sand transition-colors hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            {muted ? <VolumeX size={16} strokeWidth={1.5} aria-hidden /> : <Volume2 size={16} strokeWidth={1.5} aria-hidden />}
            Sound {muted ? "off" : "on"}
          </button>
        </div>
      ) : null}
    </>
  );
}

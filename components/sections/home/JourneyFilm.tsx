"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { Headline } from "@/components/film/Headline";
import { journeyFilm as film } from "@/lib/content/journey-film";
import { saveDataMode } from "@/lib/motion/save-data";
import { cn } from "@/lib/utils";

type Playback = "idle" | "playing" | "paused" | "failed";

const RING = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";
/** The dark glass the controls sit on: charcoal at 55 %, a hairline of antique gold, no blur-heavy SaaS card. */
const DARK = "border border-gold/35 bg-[rgb(var(--shade-rgb)/0.55)] text-bone backdrop-blur-[3px] transition-colors duration-500 hover:border-gold hover:text-gold";

/**
 * The Marwar Journey ("The Desert", 15 Nov 2026): the owner's film, full screen, looping. Since 28 Nov 2026 it plays on
 * /history/marwar (and /worlds), no longer on the home page.
 *
 * Plays muted (browsers block sound without a gesture) as soon as the loader has gone and the frame is on screen; pauses off screen
 * and in a hidden tab. A dark Play/Pause button and a Sound toggle (nothing else, owner 15 Nov 2026) and a hairline progress sit on
 * the foot of the frame, never in the top 80 px that belongs to the nav.
 * Reduced motion or Data Saver: the poster only, until the visitor presses play.
 */
export function JourneyFilm({ id = film.id, headingAs = "h2" }: { id?: string; headingAs?: "h1" | "h2" } = {}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const userPaused = useRef(false);
  const userStarted = useRef(false);
  const inView = useRef(false);
  const [state, setState] = useState<Playback>("idle");
  const [muted, setMuted] = useState(true);
  const [chapter, setChapter] = useState(0);
  // The <video> stays transparent until its first frame plays, so the device-sized poster underneath shows meanwhile (a video with
  // metadata but no frame paints black); it then crossfades in and keeps its last frame when paused.
  const [hasFrame, setHasFrame] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const saveData = saveDataMode();
    const holding = () => !!document.querySelector(".bsah-loader") || document.documentElement.dataset.bsahIntro === "1";
    const sync = () => {
      const autoplayAllowed = !preference.matches && !saveData;
      const wanted = !document.hidden && inView.current && !userPaused.current && (autoplayAllowed || userStarted.current) && !holding();
      if (wanted && video.paused) video.play().catch(() => setState((s) => (s === "failed" ? s : "paused")));
      else if (!wanted && !video.paused) video.pause();
    };
    const observer = new IntersectionObserver(([entry]) => { inView.current = entry.isIntersecting; sync(); }, { threshold: 0.35 });
    observer.observe(section);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("bsah:loader-gone", sync);
    preference.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("bsah:loader-gone", sync);
      preference.removeEventListener("change", sync);
      video.pause();
    };
  }, []);

  const onTime = () => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;
    if (progressRef.current) progressRef.current.style.transform = `scaleX(${video.currentTime / video.duration})`;
    let next = 0;
    film.chapters.forEach((c, i) => { if (video.currentTime >= c.at) next = i; });
    setChapter((previous) => (previous === next ? previous : next));
  };

  const play = () => {
    const video = videoRef.current;
    if (!video) return;
    userPaused.current = false;
    userStarted.current = true;
    video.play().catch(() => setState((s) => (s === "failed" ? s : "paused")));
  };
  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) play();
    else { userPaused.current = true; video.pause(); }
  };
  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    // Turning the sound on is a request to watch: start it if it was waiting on its poster.
    if (!video.muted && video.paused) play();
  };
  // Watchdog (28 Nov 2026): a browser that reports "playing" but decodes no frames would show a black box; the poster stays instead.
  const checkFrames = (video: HTMLVideoElement) => {
    window.setTimeout(() => {
      const quality = typeof video.getVideoPlaybackQuality === "function" ? video.getVideoPlaybackQuality() : null;
      const noFrames = video.videoWidth === 0 || (quality !== null && quality.totalVideoFrames === 0 && video.currentTime > 1);
      if (!video.paused && noFrames) setHasFrame(false);
    }, 2500);
  };
  const playing = state === "playing";
  const current = film.chapters[chapter];

  return (
    <section
      ref={sectionRef}
      id={id}
      tabIndex={-1}
      aria-labelledby="journey-film-h"
      data-playback={state}
      data-parallax-skip
      className="tone-photo relative h-[100svh] min-h-[40rem] w-full overflow-hidden bg-night outline-none md:h-[115svh]"
    >
      <picture className="absolute inset-0">
        <source media="(max-width: 767px)" srcSet={film.posterMobile} />
        {/* Above the fold on /worlds (the h1): fetched at once there; lazily further down /history/marwar. */}
        <img src={film.poster} alt="" loading={headingAs === "h1" ? "eager" : "lazy"} fetchPriority={headingAs === "h1" ? "high" : "auto"} className="h-full w-full object-cover" />
      </picture>
      <video
        ref={videoRef}
        className={cn("absolute inset-0 h-full w-full object-cover transition-opacity duration-1000", hasFrame && state !== "failed" ? "opacity-100" : "opacity-0")}
        muted
        loop
        playsInline
        preload="metadata"
        poster={film.poster}
        aria-label={`${film.label}: ${film.posterAlt}`}
        onPlaying={(e) => { setHasFrame(true); setState("playing"); checkFrames(e.currentTarget); }}
        onPause={() => setState((s) => (s === "failed" ? s : "paused"))}
        // React also reports a <source> whose media query does not match as an error on the video: only a real failure counts.
        onError={(e) => { const v = e.currentTarget; if (v.error || v.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) setState("failed"); }}
        onTimeUpdate={onTime}
        onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
      >
        <source media="(max-width: 767px)" src={film.mobile} type="video/mp4" />
        <source src={film.desktop} type="video/mp4" />
      </video>

      {/* Gradients hold the type: a soft vignette at the top under the nav, a deep fade at the foot. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,rgb(var(--shade-rgb)/0.5),rgb(var(--shade-rgb)/0))]" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-[linear-gradient(0deg,rgb(var(--shade-rgb)/0.88)_0%,rgb(var(--shade-rgb)/0.55)_38%,rgb(var(--shade-rgb)/0)_100%)]" />

      <div className="no-print gutter absolute inset-x-0 bottom-0 z-10 pb-6 pt-24 md:pb-10">
        <p className="label text-brass">
          A film · {film.label}
          <span className="ml-3 text-sand">{current.n} · {current.title}</span>
        </p>
        {/* 17 Nov 2026 (owner: remove "From the desert / to the citadel gate."): no words over the film; the heading stays for screen readers. */}
        <div className="sr-only">
          <Headline id="journey-film-h" as={headingAs} size="3" inscription={film.inscription} voice={film.voice} />
        </div>

        {/* 15 Nov 2026 (owner): fewer buttons. The chapter pills and "Skip the film" are gone; the chapter shows in the label above,
            and the film keeps one Sound and one Play/Pause. */}
        <div className="mt-6 flex items-center gap-3 md:mt-8">
          <button
            type="button"
            disabled={state === "failed"}
            onClick={togglePlay}
            aria-label={playing ? `Pause ${film.label}` : `Play ${film.label}`}
            className={cn("grid h-14 w-14 place-items-center rounded-full disabled:opacity-40 md:h-16 md:w-16", DARK, RING)}
          >
            {playing ? <Pause size={20} strokeWidth={1.4} aria-hidden /> : <Play size={20} strokeWidth={1.4} aria-hidden className="translate-x-[1px]" />}
          </button>
          <button
            type="button"
            disabled={state === "failed"}
            onClick={toggleSound}
            aria-pressed={!muted}
            aria-label={`${film.label} sound`}
            className={cn("grid h-12 w-12 place-items-center rounded-full disabled:opacity-40", DARK, RING)}
          >
            {muted ? <VolumeX size={18} strokeWidth={1.4} aria-hidden /> : <Volume2 size={18} strokeWidth={1.4} aria-hidden />}
          </button>
        </div>
        {state === "failed" ? <p role="status" className="mt-4 text-sm text-sand">The film is unavailable. The story continues below.</p> : null}
      </div>

      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[2px] bg-[rgb(var(--shade-rgb)/0.5)]">
        <span ref={progressRef} className="absolute inset-0 origin-left bg-gold" style={{ transform: "scaleX(0)" }} />
      </div>
    </section>
  );
}

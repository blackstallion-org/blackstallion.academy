"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Arrow, Label } from "@/components/film/Marks";
import { avifTwin, mediaSrc, type MediaKey } from "@/lib/content/media";
import { whenNearViewport } from "@/lib/motion/near-viewport";
import { asset } from "@/lib/content/asset";

export interface ReelSlide {
  id: string;
  reelNum?: string;
  badge?: string;
  subtitle: string;
  titleLine1: string;
  titleLine2?: string;
  imageKey: MediaKey | string;
  alt: string;
  align?: "left" | "right";
  caption?: string;
  /** a side gradient (shade-l / shade-r) behind the title, for a bright photograph that would not hold white type */
  shade?: boolean;
}

export interface CinematicStoryReelProps {
  sectionId?: string;
  sectionLabel: string;
  sectionSubLabel?: string;
  slides: ReelSlide[];
  exploreHref?: string;
  exploreLabel?: string;
  heightClass?: string;
  className?: string;
  /**
   * Below 768 px, set each title at the foot of the frame over a bottom shade instead of across the middle (owner, 29 Nov 2026,
   * /fleet: no display text across a horse's face or eyes; on a phone the head fills the middle of every portrait).
   */
  titlesClearOfFaces?: boolean;
}


export function CinematicStoryReel({
  sectionId,
  sectionLabel,
  sectionSubLabel,
  slides,
  exploreHref,
  exploreLabel = "Explore chronicle",
  heightClass = "h-[85vh] min-h-[580px] max-h-[960px]",
  className = "",
  titlesClearOfFaces = false,
}: CinematicStoryReelProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const slidesRef = useRef<(HTMLDivElement | null)[]>([]);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);

  const activeTlRef = useRef<gsap.core.Timeline | null>(null);
  const isAnimatingRef = useRef(false);
  const touchStartXRef = useRef<number | null>(null);
  const playSlideSequenceRef = useRef<(index: number) => void>(() => {});
  // The loop only runs while the reel is on screen: it starts the first time the section is visible and pauses
  // whenever it scrolls away (an offscreen loop kept the main thread busy on every frame since page load).
  const visibleRef = useRef(false);
  const startedRef = useRef(false);
  // Only the first slide's photograph is in the server HTML; the hidden slides (2 and 3, up to ~1 MB of 2K stills)
  // receive theirs once the reel is about a screen away, well before the loop first hands over to them.
  const [armed, setArmed] = useState(false);

  const totalSlides = slides.length;

  // Play cinematic sequence from a given slide index
  const playSlideSequence = useCallback(
    (index: number) => {
      const slideEls = slidesRef.current;
      const progressLine = progressLineRef.current;
      const counterEl = counterRef.current;

      const currentSlide = slideEls[index];
      const nextIndex = (index + 1) % totalSlides;
      const nextSlide = slideEls[nextIndex];

      if (!currentSlide || !nextSlide) return;

      isAnimatingRef.current = true;
      setActiveIndex(index);

      const currentTitle = currentSlide.querySelector<HTMLElement>(".slide-title");
      const currentSub = currentSlide.querySelector<HTMLElement>(".slide-subtitle");
      const currentBg = currentSlide.querySelector<HTMLElement>(".slide-bg");

      const nextTitle = nextSlide.querySelector<HTMLElement>(".slide-title");
      const nextSub = nextSlide.querySelector<HTMLElement>(".slide-subtitle");
      const nextBg = nextSlide.querySelector<HTMLElement>(".slide-bg");

      if (!currentTitle || !currentSub || !currentBg || !nextTitle || !nextSub || !nextBg) return;

      if (counterEl) {
        counterEl.textContent = `0${index + 1} / 0${totalSlides}`;
      }

      // Kill any existing timeline
      if (activeTlRef.current) {
        activeTlRef.current.kill();
      }

      const tl = gsap.timeline({
        onComplete: () => {
          // Reset previous slide cleanly
          currentSlide.classList.remove("is-active");
          gsap.set(currentSlide, { visibility: "hidden", opacity: 0 });
          gsap.set(currentTitle, { scale: 1, opacity: 0 });
          gsap.set(currentSub, { scale: 1, opacity: 0 });
          gsap.set(currentBg, { scale: 1, opacity: 0 });

          // Promote next slide to active
          nextSlide.classList.add("is-active");
          setActiveIndex(nextIndex);
          isAnimatingRef.current = false;

          // Loop cleanly to next slide
          playSlideSequenceRef.current(nextIndex);
        },
      });

      activeTlRef.current = tl;
      if (!visibleRef.current) tl.pause();

      const HOLD_TIME = 2.4;
      const ZOOM_TIME = 1.8;
      const FADE_TIME = 0.7;
      const TITLE_ZOOM = 1.35;
      const TITLE_FADE = 0.6;
      const activeDuration = HOLD_TIME + ZOOM_TIME; // 4.2s
      const TITLE_OUT_END = activeDuration - 0.6; // 3.6s: the outgoing title is fully gone before the 3.85s handoff

      const prefersReducedMotion =
        typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (prefersReducedMotion) {
        // Reduced motion: no zoom and no automatic advance (WCAG 2.2.2). The shown slide is fully visible (title and
        // photograph included; the old cross-fade left them at opacity 0) and the visitor changes slides with the
        // arrows or a swipe.
        tl.kill();
        activeTlRef.current = null;
        gsap.set(currentSlide, { visibility: "visible", opacity: 1 });
        gsap.set([currentTitle, currentSub], { scale: 1, opacity: 1 });
        gsap.set(currentBg, { scale: 1.05, opacity: 1 });
        if (progressLine) gsap.set(progressLine, { width: "0%" });
        isAnimatingRef.current = false;
        return;
      }

      // 1. Readable Hold Phase & Progress Bar
      if (progressLine) {
        tl.fromTo(
          progressLine,
          { width: "0%" },
          { width: "100%", duration: activeDuration, ease: "linear" },
          0
        );
      }

      // Subtle initial background drift during readable hold
      tl.to(currentBg, { scale: 1.08, duration: HOLD_TIME, ease: "sine.out" }, 0);

      // 2. Forward-Zoom Effect: the photograph pushes in; the title leans forward a little (capped so it never grows past its own
      // frame) and is gone before the next slide arrives. Chapter 16 directive (30 Nov 2026): at 4.2x the outgoing title was still
      // fading when the next one appeared, so LANCES DOWN sat over GRANDSTAND TURN. Only one title is ever visible now.
      tl.to(currentTitle, { scale: TITLE_ZOOM, duration: ZOOM_TIME, ease: "power2.in" }, HOLD_TIME);
      tl.to(currentSub, { scale: 1.15, duration: ZOOM_TIME, ease: "power2.in" }, HOLD_TIME);
      tl.to(currentBg, { scale: 1.48, duration: ZOOM_TIME, ease: "power2.in" }, HOLD_TIME);

      // 3. The title fades out first (done by TITLE_OUT_END); the photograph follows near the end of the zoom.
      tl.to([currentTitle, currentSub], { opacity: 0, duration: TITLE_FADE, ease: "power2.in" }, TITLE_OUT_END - TITLE_FADE);
      const fadeStartTime = HOLD_TIME + ZOOM_TIME - FADE_TIME;
      tl.to(currentBg, { opacity: 0, duration: FADE_TIME, ease: "power2.inOut" }, fadeStartTime);

      // 4. Handoff: the next photograph cross-fades in, and its title fades in only after the outgoing title has gone.
      const handoffTime = activeDuration - 0.35;
      tl.call(
        () => {
          if (counterEl) {
            counterEl.textContent = `0${nextIndex + 1} / 0${totalSlides}`;
          }
        },
        undefined,
        handoffTime
      );

      tl.set(nextSlide, { visibility: "visible", opacity: 0 }, handoffTime);
      tl.set(nextBg, { scale: 1.05, opacity: 0 }, handoffTime);
      tl.set(nextTitle, { scale: 0.96, opacity: 0 }, handoffTime);
      tl.set(nextSub, { scale: 0.96, opacity: 0 }, handoffTime);

      tl.to(nextSlide, { opacity: 1, duration: 0.55, ease: "power2.out" }, handoffTime);
      tl.to(nextBg, { opacity: 1, duration: 0.55, ease: "power2.out" }, handoffTime);
      tl.to(
        [nextTitle, nextSub],
        { scale: 1.0, opacity: 1, duration: 0.65, ease: "power2.out" },
        Math.max(handoffTime + 0.2, TITLE_OUT_END + 0.15)
      );
    },
    [totalSlides]
  );

  // Jump or swipe directly to a target slide index
  const goToSlide = useCallback(
    (targetIndex: number) => {
      if (activeTlRef.current) {
        activeTlRef.current.kill();
        activeTlRef.current = null;
      }

      const slideEls = slidesRef.current;
      const progressLine = progressLineRef.current;
      const counterEl = counterRef.current;

      slideEls.forEach((slide, idx) => {
        if (!slide) return;
        const title = slide.querySelector<HTMLElement>(".slide-title");
        const sub = slide.querySelector<HTMLElement>(".slide-subtitle");
        const bg = slide.querySelector<HTMLElement>(".slide-bg");

        if (idx === targetIndex) {
          slide.classList.add("is-active");
          gsap.set(slide, { visibility: "visible", opacity: 1 });
          if (title) gsap.set(title, { scale: 1, opacity: 1 });
          if (sub) gsap.set(sub, { scale: 1, opacity: 1 });
          if (bg) gsap.set(bg, { scale: 1.05, opacity: 1 });
        } else {
          slide.classList.remove("is-active");
          gsap.set(slide, { visibility: "hidden", opacity: 0 });
          if (title) gsap.set(title, { scale: 1, opacity: 0 });
          if (sub) gsap.set(sub, { scale: 1, opacity: 0 });
          if (bg) gsap.set(bg, { scale: 1.05, opacity: 0 });
        }
      });

      if (progressLine) gsap.set(progressLine, { width: "0%" });
      if (counterEl) counterEl.textContent = `0${targetIndex + 1} / 0${totalSlides}`;

      setActiveIndex(targetIndex);
      isAnimatingRef.current = false;

      // Resume cinematic loop from chosen slide
      startedRef.current = true;
      playSlideSequence(targetIndex);
    },
    [playSlideSequence, totalSlides]
  );

  const nextSlide = useCallback(() => {
    const nextIdx = (activeIndex + 1) % totalSlides;
    goToSlide(nextIdx);
  }, [activeIndex, goToSlide, totalSlides]);

  const prevSlide = useCallback(() => {
    const prevIdx = (activeIndex - 1 + totalSlides) % totalSlides;
    goToSlide(prevIdx);
  }, [activeIndex, goToSlide, totalSlides]);

  // Touch swipe support for smartphone devices ("sp")
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartXRef.current - touchEndX;

    // Minimum swipe threshold of 45px
    if (Math.abs(diff) > 45) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
    touchStartXRef.current = null;
  };

  // Mount & initialize GSAP timeline
  useEffect(() => {
    playSlideSequenceRef.current = playSlideSequence;
    const slideEls = slidesRef.current;
    if (!slideEls.length) return;

    // The slide states are applied when the reel approaches the viewport (the server HTML already shows slide 1 and
    // hides the others); doing it during hydration cost a style recalculation per element on every page using it.
    let prepared = false;
    const prepare = () => {
      if (prepared) return;
      prepared = true;
      slideEls.forEach((slide, idx) => {
        if (!slide) return;
        const title = slide.querySelector<HTMLElement>(".slide-title");
        const sub = slide.querySelector<HTMLElement>(".slide-subtitle");
        const bg = slide.querySelector<HTMLElement>(".slide-bg");

        if (idx === 0) {
          slide.classList.add("is-active");
          gsap.set(slide, { visibility: "visible", opacity: 1 });
          if (title) gsap.set(title, { scale: 1, opacity: 1 });
          if (sub) gsap.set(sub, { scale: 1, opacity: 1 });
          if (bg) gsap.set(bg, { scale: 1.05, opacity: 1 });
        } else {
          slide.classList.remove("is-active");
          gsap.set(slide, { visibility: "hidden", opacity: 0 });
          if (title) gsap.set(title, { scale: 1, opacity: 0 });
          if (sub) gsap.set(sub, { scale: 1, opacity: 0 });
          if (bg) gsap.set(bg, { scale: 1.05, opacity: 0 });
        }
      });

      if (counterRef.current) {
        counterRef.current.textContent = `01 / 0${totalSlides}`;
      }
    };

    // Start the playback sequence on slide 0 once the reel is visible; pause it while it is offscreen.
    const section = containerRef.current;
    const cancelArm = section ? whenNearViewport(section, () => { prepare(); setArmed(true); }) : () => {};
    const observer = section && typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(([entry]) => {
          visibleRef.current = entry.isIntersecting;
          if (!entry.isIntersecting) { activeTlRef.current?.pause(); return; }
          prepare();
          if (!startedRef.current) { startedRef.current = true; playSlideSequence(0); }
          else activeTlRef.current?.resume();
        })
      : null;
    if (observer && section) observer.observe(section);
    else { prepare(); visibleRef.current = true; startedRef.current = true; playSlideSequence(0); }

    return () => {
      cancelArm();
      observer?.disconnect();
      startedRef.current = false;
      if (activeTlRef.current) {
        activeTlRef.current.kill();
        activeTlRef.current = null;
      }
    };
  }, [playSlideSequence, totalSlides]);

  return (
    <section
      data-parallax-skip
      id={sectionId}
      aria-label={sectionLabel}
      className={`tone-photo relative w-full overflow-hidden select-none isolate text-white ${className}`}
    >
      {/* Viewport Container */}
      <div
        ref={containerRef}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={`relative w-full ${heightClass} overflow-hidden bg-black`}
      >
        {/* Top Minimal Editorial Bar */}
        <div className="tone-dark pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-4 border-b border-line bg-night px-6 py-5 sm:px-10">
          <div className="flex items-center gap-3">
            <Label className="tracking-[0.28em] text-[0.68rem] text-gold/90">{sectionLabel}</Label>
            {sectionSubLabel && (
              <>
                <span className="hidden sm:inline-block h-1 w-1 rounded-full bg-gold/40" />
                <span className="hidden sm:inline-block font-mono text-[0.68rem] tracking-[0.2em] text-dust uppercase">
                  {sectionSubLabel}
                </span>
              </>
            )}
          </div>

          {exploreHref && (
            <div className="pointer-events-auto">
              <Link
                href={exploreHref}
                className="group inline-flex items-center gap-2 rounded-full border border-line px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-widest text-sand-md transition-all hover:border-gold hover:text-gold"
              >
                <span>{exploreLabel}</span>
                <Arrow className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          )}
        </div>

        {/* Story Slides */}
        {slides.map((slide, idx) => {
          // Resolve image URL
          const resolvedSrc =
            typeof slide.imageKey === "string" && slide.imageKey.startsWith("/")
              ? slide.imageKey
              : mediaSrc(slide.imageKey as MediaKey) || asset(`/media/${slide.imageKey}.png`);

          const isLeft = slide.align ? slide.align === "left" : idx % 2 === 0;

          return (
            <div
              key={slide.id}
              ref={(el) => {
                slidesRef.current[idx] = el;
              }}
              className={`slide absolute inset-0 w-full h-full overflow-hidden pointer-events-none ${
                idx === 0 ? "is-active" : ""
              } ${isLeft ? "slide--left" : "slide--right"}`}
              style={{
                opacity: idx === 0 ? 1 : 0,
                visibility: idx === 0 ? "visible" : "hidden",
              }}
            >
              {/* Drifting Background Image - Full screen clear with zero fade */}
              {(() => {
                const live = idx === 0 || armed;
                // Shipped stills have an AVIF copy at the same size (about a third of the bytes). Its <source> is only present once the
                // slide is live, so a slide that is not armed yet still fetches nothing.
                const twin = live ? avifTwin(resolvedSrc) : null;
                const bg = (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={live ? resolvedSrc : undefined}
                    alt={slide.alt}
                    loading="lazy"
                    decoding="async"
                    className="slide-bg absolute inset-0 w-full h-full object-cover will-change-transform"
                    style={{ transform: "scale(1.0)" }}
                  />
                );
                return twin ? (
                  <picture className="contents">
                    <source srcSet={twin} type="image/avif" />
                    {bg}
                  </picture>
                ) : bg;
              })()}

              {slide.shade && <div aria-hidden className={`absolute inset-0 z-[1] pointer-events-none ${isLeft ? "shade-l" : "shade-r"}`} />}
              {titlesClearOfFaces && <div aria-hidden className="shade-b pointer-events-none absolute inset-0 z-[1] md:hidden" />}

              {/* Vertically Centered Text Container */}
              <div
                className={`slide-content absolute inset-0 flex flex-col justify-center px-[clamp(2rem,8.5vw,9.5rem)] z-[2] overflow-hidden pointer-events-none ${
                  isLeft ? "items-start text-left" : "items-end text-right"
                } ${titlesClearOfFaces ? "max-md:justify-end max-md:pb-24" : ""}`}
              >
                <span className="slide-subtitle" aria-hidden="true" />

                {/* Light Editorial Headline */}
                <h2
                  className="slide-title font-serif font-light text-[clamp(2rem,4.5vw,4.2rem)] leading-[1.08] tracking-[-0.01em] uppercase text-[#FAF7F0] [text-shadow:0_2px_14px_rgba(0,0,0,0.75)] will-change-transform inline-block w-fit max-w-3xl m-0"
                  style={{
                    fontFamily:
                      'var(--font-display)',
                    transformOrigin: isLeft ? "left center" : "right center",
                  }}
                >
                  {slide.titleLine1}
                  {slide.titleLine2 && (
                    <>
                      <br />
                      {slide.titleLine2}
                    </>
                  )}
                </h2>


              </div>
            </div>
          );
        })}

        {/* Floating Navigation & Progress Indicators (Bottom-Right) */}
        <div className="ui-controls absolute bottom-6 right-6 sm:bottom-10 sm:right-10 flex items-center gap-4 sm:gap-6 z-20 text-[0.85rem] tracking-[0.15em] text-white/60">
          {/* Slide Counter */}
          <span ref={counterRef} className="counter font-mono tabular-nums text-xs sm:text-sm text-sand/90">
            01 / 0{totalSlides}
          </span>

          {/* Cinematic Progress Bar */}
          <div className="progress-bar w-[60px] h-[2px] bg-white/20 relative overflow-hidden rounded-full">
            <div ref={progressLineRef} className="progress-line absolute left-0 top-0 h-full w-0 bg-white" />
          </div>

          {/* Interactive Next / Prev Switchers */}
          <div className="flex items-center gap-2 pointer-events-auto">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/60 text-sand/80 hover:text-white hover:border-gold hover:bg-gold/20 transition-all text-xs"
            >
              ←
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/60 text-sand/80 hover:text-white hover:border-gold hover:bg-gold/20 transition-all text-xs"
            >
              →
            </button>
          </div>
        </div>

      </div>
      <div className="tone-light editorial-reel-notes gutter">
        {slides.map((slide, index) => (
          <article key={slide.id} aria-current={activeIndex === index ? "true" : undefined}>
            <h3>{slide.titleLine1} {slide.titleLine2}</h3>
            <p>{slide.subtitle}</p>
            {slide.caption && <p>{slide.caption}</p>}
            {(slide.badge || slide.reelNum) && <small>{slide.reelNum} {slide.badge}</small>}
          </article>
        ))}
      </div>
    </section>
  );
}

import Image from "next/image";
import { Headline } from "./Headline";

type StoryPosterProps = {
  /** The key art: one painting that tells the whole story. */
  src: string;
  alt: string;
  width: number;
  height: number;
  /** object-position of the subject, kept in frame on narrow screens (for example "64% 50%"). */
  focal?: string;
  /** A tiny blurred copy of the art (about 48 px wide) for the wide-screen backdrop of a portrait painting; none leaves the plain canvas. */
  backdrop?: string;
  label: string;
  inscription: string;
  voice: string;
  /** id of the element "Begin" scrolls to. */
  beginId: string;
  beginLabel?: string;
  /** id of the h1, so the page can point aria-labelledby at it. */
  headingId?: string;
};

/*
 * Ken Burns push-in and the text fade. React 19 hoists and dedupes a <style> with href + precedence, so the component
 * stays self-contained. Reduced motion: the image is still and only the text fades (the headline's rise is already off).
 */
const css = `
@keyframes story-poster-push { from { transform: scale(1.0); } to { transform: scale(1.09); } }
@keyframes story-poster-fade { from { opacity: 0; } to { opacity: 1; } }
.story-poster-img { animation: story-poster-push 32s cubic-bezier(0.22, 0.61, 0.36, 1) both; will-change: transform; }
.story-poster-fade { animation: story-poster-fade 1.6s cubic-bezier(0.16, 1, 0.3, 1) var(--fade-delay, 0s) both; }
@media (prefers-reduced-motion: reduce) {
  .story-poster-img { animation: none; will-change: auto; }
}
`;

/**
 * A full-screen film-poster opening: the story's key art fills the viewport with a slow push-in, and the label and
 * two-voice title sit bottom-left on a charcoal gradient. Always dark (`tone-photo`), role tokens only. The top 120 px
 * stay clear for the fixed nav.
 *
 * Portrait art (taller than wide, for example the 3:4 painted posters of 2 Dec 2026) is never cropped to a strip: from `lg` up the
 * whole painting stands in a frame, full height, on a dimmed and blurred copy of itself (`backdrop`), with the label and title on
 * the other side; below `lg` it is shown whole at the top, edge to edge under the nav, with the title on the plain canvas beneath it
 * (the height is capped so the title stays on the first screen, which crops only the foot of the painting on a short phone).
 * It is the same one image either way, so nothing downloads twice. The frame never rises into the nav's 120 px.
 */
export function StoryPoster({
  src,
  alt,
  width,
  height,
  focal = "50% 50%",
  backdrop,
  label,
  inscription,
  voice,
  beginId,
  beginLabel = "Begin",
  headingId = "story-poster-title",
}: StoryPosterProps) {
  const portrait = height > width;
  const image = (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      // landscape: object-cover on a tall screen needs the image as wide as 16/9 of the viewport height, not just 100vw;
      // portrait: the frame is about 60% of the viewport height wide from lg up, the whole screen below
      sizes={portrait ? "(min-width: 1024px) 62vh, 100vw" : "(max-aspect-ratio: 16/9) 178vh, 100vw"}
      priority
      quality={80}
      draggable={false}
      className={portrait ? "story-poster-img absolute inset-0 h-full w-full object-cover" : "story-poster-img h-full w-full object-cover"}
      style={{ objectPosition: focal, transformOrigin: focal }}
    />
  );
  /* Gradients hold the text: the house shades plus a deeper wash of the canvas token at the foot and left edge. */
  const washes = (
    <>
      <div aria-hidden className="shade-b absolute inset-0" />
      <div aria-hidden className="shade-l absolute inset-0" />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background: [
            "linear-gradient(0deg, color-mix(in srgb, var(--color-night) 92%, transparent) 0%, color-mix(in srgb, var(--color-night) 62%, transparent) 26%, transparent 58%)",
            "linear-gradient(90deg, color-mix(in srgb, var(--color-night) 72%, transparent) 0%, color-mix(in srgb, var(--color-night) 40%, transparent) 30%, transparent 55%)",
            "linear-gradient(180deg, color-mix(in srgb, var(--color-night) 45%, transparent) 0%, transparent 18%)",
          ].join(", "),
        }}
      />
    </>
  );
  const text = (
    <div className={portrait ? "max-w-[40rem] lg:mb-[clamp(0.5rem,3vh,2rem)]" : "max-w-[40rem]"}>
      <p className="story-poster-fade label text-sand" style={{ ["--fade-delay" as string]: "0.1s" }}>
        {label}
      </p>
      <Headline
        as="h1"
        id={headingId}
        size="2"
        animate="mount"
        delay={0.2}
        inscription={inscription}
        voice={voice}
        className="mt-5"
      />
      <a
        href={`#${beginId}`}
        className="story-poster-fade label mt-9 inline-flex min-h-11 items-center gap-3 border border-[var(--color-line)] px-5 text-bone transition-colors duration-500 hover:border-[var(--color-gold)] hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-gold)]"
        style={{ ["--fade-delay" as string]: "0.9s" }}
      >
        {beginLabel}
        <span aria-hidden>↓</span>
      </a>
    </div>
  );

  if (portrait) {
    // The nav's clearance above the frame; the frame's height is the viewport minus that and the foot margin.
    const top = "max(120px,clamp(7.5rem,14vh,10rem))";
    const foot = "clamp(1.25rem,4vh,2.5rem)";
    return (
      <section
        aria-labelledby={headingId}
        className="tone-photo relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-night text-bone"
      >
        <style href="story-poster" precedence="medium">
          {css}
        </style>

        {/* Wide screens: a dimmed, blurred copy of the painting under the framed one. */}
        <div aria-hidden className="absolute inset-0 -z-10 hidden overflow-hidden lg:block">
          {backdrop && (
            <div
              className="absolute -inset-[8%] blur-2xl"
              style={{ backgroundImage: `url(${backdrop})`, backgroundSize: "cover", backgroundPosition: "center" }}
            />
          )}
          <div className="absolute inset-0" style={{ background: "color-mix(in srgb, var(--color-night) 66%, transparent)" }} />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(90deg, color-mix(in srgb, var(--color-night) 70%, transparent) 0%, transparent 60%)" }}
          />
        </div>

        <div
          className="gutter relative flex flex-1 flex-col justify-start pb-[clamp(2.5rem,7vh,4rem)] pt-16 lg:justify-end lg:pb-[var(--pp-foot)] lg:pt-[max(120px,clamp(7.5rem,14vh,10rem))]"
          style={{ ["--pp-foot" as string]: foot, ["--pp-h" as string]: `calc(100svh - ${top} - ${foot})` }}
        >
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-12">
            {text}
            {/* Below lg: the whole painting, edge to edge under the nav (64 px), the title on the plain canvas beneath it, so the text needs
                no wash over the art (measured: a wash left the label under AA on the bright India plate). From lg: the framed painting. */}
            <figure
              className="relative order-first -mx-[max(16px,4vw)] m-0 max-h-[max(16rem,calc(100svh-24rem))] overflow-hidden lg:order-none lg:mx-0 lg:h-[var(--pp-h)] lg:max-h-none lg:w-auto lg:border lg:border-[var(--color-line)] lg:shadow-[0_30px_80px_-24px_rgb(0_0_0/0.75)]"
              style={{ aspectRatio: `${width} / ${height}` }}
            >
              {image}
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-1/4 lg:hidden"
                style={{ background: "linear-gradient(0deg, var(--color-night) 0%, transparent 100%)" }}
              />
            </figure>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-labelledby={headingId}
      className="tone-photo relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-night text-bone"
    >
      <style href="story-poster" precedence="medium">
        {css}
      </style>

      <div className="absolute inset-0 -z-10 overflow-hidden">
        {image}
        {washes}
      </div>

      <div className="gutter relative pb-[clamp(2.5rem,9vh,5.5rem)] pt-[max(120px,clamp(7.5rem,14vh,10rem))]">
        <div className="mx-auto max-w-7xl">{text}</div>
      </div>
    </section>
  );
}

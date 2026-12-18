"use client";

import Link from "next/link";
import { FilmImage } from "@/components/film/FilmImage";
import { Arrow } from "@/components/film/Marks";
import { CommandTeaser } from "@/components/sections/command/CommandExperience";
import { compass, finale } from "@/lib/content/home";
import { chapterFor, entity, numberedPage, subpages } from "@/lib/content/site";
import { cn } from "@/lib/utils";
import { BrassBorder } from "@/components/motion/fx/BrassBorder";

/** §7 The Command Terminal (owner's blueprint): seeded with the seven-question Q&A bank. */
export function HomeCommand() {
  return <CommandTeaser />;
}

/** §8 Finale · S15 The Arena is Open · Stealth Bomber & Snow Gallop Finale */
export function Finale() {
  return (
    <section aria-label="The arena is open" className="relative tone-photo surface-leather min-h-[100svh] overflow-hidden bg-night">
      <FinaleFrame />
      <ChapterCompass />
    </section>
  );
}

/**
 * The Chapter Compass (chairman's Master Update Document, Dec 2026): a calm band under the finale, in the same section, so a
 * first-time visitor sees the site is a chronicle of chapters. Each stop shows its page's real chapter number and title from
 * site.ts; the brief's label sits under it as a description.
 */
function ChapterCompass() {
  const stops = compass.stops.map((s) => {
    const n = chapterFor(s.href)?.n;
    const title = numberedPage(s.href)?.title ?? subpages.find((p) => p.href === s.href)?.title ?? s.line;
    return { ...s, n, title };
  });
  return (
    <div className="tone-dark relative border-t border-brass/30 bg-night">
      <div className="gutter py-[clamp(4rem,10vh,7rem)]">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <p className="label text-brass">{compass.eyebrow}</p>
            <h2 className="mt-5">
              <span className="t-inscribe block text-[clamp(1.5rem,1.1rem+1.6vw,2.6rem)] text-bone">{compass.inscription}</span>
              <span className="t-voice mt-1 block text-[clamp(1.6rem,1.1rem+2vw,3rem)] leading-tight text-gold">{compass.voice}</span>
            </h2>
            <p className="t-story mt-6 max-w-xl text-lg leading-relaxed text-sand">{compass.body}</p>
          </div>
          <nav aria-label="Explore the chapters">
            <ol className="flex flex-col">
              {stops.map((s) => (
                <li key={s.href} className="border-t border-line last:border-b">
                  <Link
                    href={s.href}
                    className="group grid min-h-16 grid-cols-[3.25rem_minmax(0,1fr)_auto] items-center gap-4 py-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    <span className="font-mono text-sm tracking-[0.12em] text-brass">{s.n ? String(s.n).padStart(2, "0") : ""}</span>
                    <span>
                      <span className="t-voice block text-[clamp(1.25rem,1rem+0.8vw,1.7rem)] leading-tight text-bone transition-colors group-hover:text-gold">{s.title}</span>
                      <span className="label mt-1 block text-[0.66rem] text-dust">{s.line}</span>
                    </span>
                    <Arrow className="text-gold transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </div>
    </div>
  );
}

function FinaleFrame({ inline = false }: { inline?: boolean }) {
  return (
    <div className={cn("relative min-h-[100svh] w-full flex items-center justify-center py-12 md:py-16 overflow-hidden bg-night", inline && "min-h-full py-0")}>
      {/* Edge-to-edge full screen cinematic background image */}
      <FilmImage name="duneSilhouette" grade="deep" className="opacity-100" />
      {/* A soft dark pool behind the copy so the headline and its gold second line read on the pale sky (2 Nov 2026). */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_60%_45%_at_50%_45%,rgb(23_21_19/0.62),rgb(23_21_19/0.25)_60%,transparent_85%)]" />

      {/* Minimized, Elegant Editorial Content */}
      <div data-home-final-copy className="relative mx-auto max-w-5xl px-6 py-8 text-center z-20 flex flex-col items-center">
        {/* R13 (2 Nov 2026): "The arena is open." is the headline, large and bold; the legacy line is its quieter second voice. */}
        <h2 data-home-final-title className="[text-shadow:0_2px_18px_rgba(0,0,0,0.85)]">
          <span className="t-inscribe block text-[clamp(2.6rem,8vw,6.5rem)] font-semibold leading-[0.95] tracking-[0.02em] text-bone">
            {finale.inscription}
          </span>
          <span className="t-voice mt-4 block text-[clamp(1.35rem,3.2vw,2.4rem)] leading-tight text-gold [text-shadow:0_1px_10px_rgba(0,0,0,0.9)]">
            {finale.voice}
          </span>
        </h2>

        {/* Action Buttons - Sleek, Compact Luxury Pills */}
        <div data-home-detail className="mt-8 flex flex-wrap justify-center gap-3">
          {finale.ctas.map((c, i) => (
            // 3 Dec 2026 (owner): only the main button, the first, carries the travelling gold light.
            <BrassBorder key={c.href} as={Link} href={c.href} glow={i === 0} className="tone-dark group bg-night px-5 py-3 text-bone sm:px-7 sm:py-4">
              <span>{c.label}</span>
              <Arrow className="transition-transform group-hover:translate-x-1" />
            </BrassBorder>
          ))}
        </div>

        {/* Motto & chapter one link (from md up; on phones they sit on the ground below the horse, see below) */}
        <p className="mt-5 hidden font-serif italic text-xs sm:text-sm text-sand/80 [text-shadow:0_1px_8px_rgba(0,0,0,0.8)] md:block">
          {entity.motto}. {entity.mottoEn}.
        </p>
        <Link
          href="/legend"
          className="mt-2 hidden min-h-6 items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.22em] text-gold hover:text-bone transition-colors md:inline-flex"
        >
          <span>Begin at chapter one</span>
          <Arrow />
        </Link>
      </div>

      {/* Phones (owner, 1 Dec 2026): the horse stands in the middle of the frame, so the motto and "Begin at chapter one" move down onto
          the ground below it instead of running behind it. Same words; the horse and the picture are unchanged. */}
      <div className="tone-photo absolute inset-x-0 bottom-0 z-20 flex flex-col items-center gap-1 px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-center md:hidden">
        <p className="font-serif text-xs italic text-bone/90 [text-shadow:0_1px_8px_rgba(0,0,0,0.9)]">
          {entity.motto}. {entity.mottoEn}.
        </p>
        <Link href="/legend" className="inline-flex min-h-11 items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.22em] text-gold transition-colors hover:text-bone [text-shadow:0_1px_8px_rgba(0,0,0,0.9)]">
          <span>Begin at chapter one</span>
          <Arrow />
        </Link>
      </div>
    </div>
  );
}

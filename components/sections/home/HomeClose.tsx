"use client";

import Link from "next/link";
import { FilmImage } from "@/components/film/FilmImage";
import { Arrow } from "@/components/film/Marks";
import { CommandTeaser } from "@/components/sections/command/CommandExperience";
import { finale } from "@/lib/content/home";
import { entity } from "@/lib/content/site";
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
    </section>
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
          {finale.ctas.map((c, i) =>
            i === 0 ? (
              <BrassBorder key={c.href} as={Link} href={c.href} className="tone-dark group gap-2 bg-night px-4 py-2.5 text-bone sm:gap-3 sm:px-7 sm:py-4">
                <span>{c.label}</span>
                <Arrow className="transition-transform group-hover:translate-x-1" />
              </BrassBorder>
            ) : (
              <Link
                key={c.href}
                href={c.href}
                className="brass-trace tone-dark label group inline-flex items-center gap-2 border border-line bg-night/85 px-4 py-2.5 text-sand transition-colors hover:border-gold hover:text-bone sm:gap-3 sm:px-7 sm:py-4"
              >
                <span>{c.label}</span>
                <Arrow className="transition-transform group-hover:translate-x-1" />
              </Link>
            ),
          )}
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

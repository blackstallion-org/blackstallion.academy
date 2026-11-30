"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { FilmImage } from "@/components/film/FilmImage";
import { Headline } from "@/components/film/Headline";
import { Label } from "@/components/film/Marks";
import { stableCare } from "@/lib/content/academy";
import { useReducedMotion } from "@/lib/motion/reduced";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * "Care before every ride." on /safety (founder's Chapter 10 directive, 29 Nov 2026): one studio plate (no horse, so no anatomy
 * to go wrong) beside the five-step pre-ride checklist. Hover, focus or click a step to open its check;
 * one step is open at a time. Words sit beside the photograph, never on it. Reduced motion: the check appears without travel.
 */
export function StableCare() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();

  return (
    <section id="stable-care" aria-labelledby="stable-h" className="gutter relative scroll-mt-24 py-[clamp(6rem,14vh,12rem)]">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
        <div>
          <Label>{stableCare.label}</Label>
          <Headline id="stable-h" className="mt-4" inscription={stableCare.inscription} voice={stableCare.voice} />
          <p className="t-story mt-6 max-w-xl text-lg leading-relaxed text-sand">{stableCare.lede}</p>
          <p className="label mt-10 text-brass">The pre-ride check · five steps</p>
          <ol className="mt-4 border-t border-line">
            {stableCare.steps.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.n} className="relative border-b border-line">
                  {/* The gold rule marks the open step. */}
                  <span aria-hidden className={cn("absolute inset-y-0 left-0 w-px origin-top bg-gold transition-transform duration-500", on ? "scale-y-100" : "scale-y-0")} />
                  <button
                    type="button"
                    id={`stable-step-${i}`}
                    aria-expanded={on}
                    aria-controls={`stable-check-${i}`}
                    onClick={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    className="group flex min-h-12 w-full items-baseline gap-4 py-4 pl-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    <span className={cn("font-mono w-8 shrink-0 text-xs tracking-[0.12em] transition-colors", on ? "text-gold" : "text-dust")}>{s.n}</span>
                    <span className={cn("t-voice text-[clamp(1.25rem,1.9vw,1.6rem)] transition-colors", on ? "text-gold" : "text-bone group-hover:text-gold")}>{s.title}</span>
                  </button>
                  <div id={`stable-check-${i}`} role="region" aria-labelledby={`stable-step-${i}`} hidden={!on}>
                    {on && (
                      <motion.p
                        className="t-story max-w-[46ch] pb-5 pl-16 text-sand"
                        initial={{ opacity: 0, y: reduced ? 0 : 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: reduced ? 0.2 : 0.5, ease: EASE }}
                      >
                        {s.check}
                      </motion.p>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
        <div className="tone-photo relative aspect-[4/5] overflow-hidden bg-night">
          {/* Interim (owner, 29 Nov 2026): the studio still of the helmet and gloves, until a clean saddle-room still replaces it
              (the directive's plate; the image service had no credits). Swap the key here, nothing else. */}
          <FilmImage name="safetyKit" grade="film" sizes="(min-width: 1024px) 45vw, 92vw" />
        </div>
      </div>
    </section>
  );
}

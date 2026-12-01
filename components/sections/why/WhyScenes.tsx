"use client";

import { ScrollRevealText } from "@/components/motion/ScrollRevealText";
import { DitherBackdrop } from "@/components/motion/fx/DitherBackdrop";
import { ditherFor } from "@/lib/content/backdrops";

import { motion } from "motion/react";
import { useReducedMotion } from "@/lib/motion/reduced";
import { Fragment, useState } from "react";
import { FilmImage } from "@/components/film/FilmImage";
import { Headline } from "@/components/film/Headline";
import { Hoof, Label, ReelMark } from "@/components/film/Marks";
import { PaintedBackdrop } from "@/components/film/PaintedBackdrop";
import { Reveal } from "@/components/film/Reveal";
import { CompareSlider } from "@/components/sections/shared/CompareSlider";
import { entity, reelNo } from "@/lib/content/site";
import { crucible, why } from "@/lib/content/science";
import { ease } from "@/lib/motion/tokens";
import { cn } from "@/lib/utils";

/** Title card · The Sovereign Truth: a threshold still (boy, stable door, waiting horse) with rising text and the central seam of light. */
export function WhyTitle() {
  const reducedMotion = useReducedMotion();

  return (
    <section aria-labelledby="why-h" className="editorial-scene">
<div className="tone-photo editorial-visual relative min-h-[100svh] overflow-hidden bg-black text-bone">
      {/* Background plate (2 Nov 2026, R26): a boy walking out of the dark toward a stable door and a waiting Marwari. It replaced
          the stock "portal" film, which had no horse in it. A slow push-in stands in for the film's motion (still under reduced motion). */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="why-threshold absolute inset-0">
          <FilmImage name="whyThreshold" grade="none" priority sizes="100vw" />
        </div>

        {/* Deep bottom gradient for strong text contrast on screen */}
        <div
          className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/90 via-black/45 to-transparent z-[1]"
        />
      </div>

      {/* Top veil keeps the site navigation legible without white fade */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-black/75 via-black/25 to-transparent z-10"
      />

      {/* Section badges: The crisis (left) & The cure (right) */}
      <motion.span
        className="label absolute left-[max(16px,4vw)] top-24 text-frost z-20 [text-shadow:0_2px_10px_rgba(0,0,0,0.9)]"
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: ease.citadel, delay: 0.2 }}
      >
        The crisis
      </motion.span>
      <motion.span
        className="label absolute right-[max(16px,4vw)] top-24 text-gold z-20 [text-shadow:0_2px_10px_rgba(0,0,0,0.9)]"
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: ease.citadel, delay: 0.2 }}
      >
        The cure
      </motion.span>

      {/* Editorial Content: Highly visible rising typography allowing portal video to breathe */}
      <div className="gutter relative flex min-h-[100svh] flex-col items-center justify-end pb-12 sm:pb-16 text-center z-20">
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: ease.citadel, delay: 0.1 }}
        >
          
        </motion.div>

        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, ease: ease.citadel, delay: 0.25 }}
          className="mt-4 max-w-2xl mx-auto"
        >
          <Headline
            id="why-h"
            as="h1"
            size="2"
            animate="mount"
            delay={0.3}
            inscription={why.title.inscription}
            voice={why.title.voice}
            className="[text-shadow:0_4px_24px_rgba(0,0,0,0.95)]"
            inscriptionClassName="text-bone font-medium tracking-[0.2em]"
            voiceClassName="text-gold"
          />
        </motion.div>

        
      </div>
    </div>
<div className="tone-light editorial-details gutter"><ReelMark n={reelNo("/why")} act="citadel" className="justify-center " />
<motion.p
          className="t-story mt-3 text-sm sm:text-base text-bone/90 max-w-lg mx-auto "
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: ease.citadel, delay: 0.4 }}
        >
          {why.title.sub}
        </motion.p></div>
</section>
  );
}

/** §1 · S31 phone glass. Signature: notifications pour down the glass while the copy holds still. */
export function Glass() {
  const reduced = useReducedMotion();
  const items = [...why.glass.notifications, ...why.glass.notifications];
  return (
    <section aria-labelledby="glass-h" className="gutter relative py-[clamp(6rem,14vh,12rem)]">
      <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-center">
        <div>
          <Label>The crisis</Label>
          <Headline id="glass-h" className="mt-4" inscription={why.glass.inscription} voice={why.glass.voice} voiceColor="bone" voiceClassName="text-frost" />
          <Reveal>
            <ScrollRevealText className="t-story mt-6 max-w-lg text-sand">{why.glass.body}</ScrollRevealText>
          </Reveal>
        </div>
        <div className="tone-photo relative mx-auto h-[560px] w-[280px] rounded-[44px] border border-frost/30 bg-charcoal p-3 shadow-[0_40px_100px_-20px_rgb(73_49_38/0.55)]">
          <div className="relative h-full w-full overflow-hidden rounded-[34px] bg-gradient-to-b from-umber to-night">
            <div aria-hidden className="absolute left-1/2 top-3 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />
            <p className="font-mono absolute left-0 right-0 top-12 text-center text-4xl font-light text-frost/80">03:12</p>
            <div className="absolute inset-x-3 bottom-0 top-28 overflow-hidden [mask-image:linear-gradient(transparent,black_15%,black_85%,transparent)]">
              <motion.ul
                className="flex flex-col gap-2"
                animate={reduced ? undefined : { y: ["0%", "-50%"] }}
                transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
                aria-label="Notifications"
              >
                {items.map((n, k) => (
                  <li key={k} className="t-ui rounded-2xl bg-frost/10 px-4 py-3 text-[0.8rem] text-frost/90">
                    <span className="mr-2 inline-block h-2 w-2 rounded-full bg-blood/80 align-middle" aria-hidden />
                    {n}
                  </li>
                ))}
              </motion.ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Clean joins in the comparison table (owner, 29 Nov 2026). The display face's italic has no visible slash (it rendered
 * "EFI/STPCI" as "EFI STPCI"), so a slash is set in the body serif; a hyphenated pair ("Tech-neck") never breaks at its hyphen.
 */
function unbroken(text: string) {
  return text.split(" ").map((word, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      {word.split("/").map((part, j) => (
        <Fragment key={j}>
          {j > 0 && <span className="font-[family-name:var(--font-serif)]">/</span>}
          {/-/.test(part) && part.length <= 12 ? <span className="whitespace-nowrap">{part}</span> : part}
        </Fragment>
      ))}
    </Fragment>
  ));
}

/** §2 · S05 full-screen slider + metric table. */
export function BigSlider() {
  const [pct, setPct] = useState(50);
  const cured = pct < 50;
  return (
    <section aria-labelledby="slider-h" className="relative py-[clamp(4rem,10vh,8rem)]">
      <div className="gutter">
        <Headline id="slider-h" inscription={why.slider.inscription} voice={why.slider.voice} />
      </div>
      {/* 29 Nov 2026 (owner): the cure framed on the rider, helmet to stirrup, at every width and divider position. */}
      <CompareSlider left="whyCrisis" right="whyCure" rightPosition="26% 28%" leftLabel="Digital crisis" rightLabel="Sovereign cure" onChange={setPct} className="mt-10 h-[78svh] w-full" />
      <div className="gutter mt-10">
        <div className="grid grid-cols-[6rem_1fr_1fr] gap-4 border-b border-line pb-3 md:grid-cols-[10rem_1fr_1fr]">
          <span />
          <span className="label text-frost">Digital crisis</span>
          <span className="label text-gold">Sovereign cure</span>
        </div>
        {why.slider.table.map((row) => (
          // 29 Nov 2026 (owner): clean word spacing and joins. Rows align on the baseline; the cure column drops the display face's
          // negative tracking (it fused "EFI/STPCI-verified"), and both columns wrap as balanced, unbroken phrases.
          <div key={row.k} className="grid grid-cols-[6rem_1fr_1fr] items-baseline gap-4 border-b border-line py-5 md:grid-cols-[10rem_1fr_1fr]">
            <span className="label text-brass">{row.k}</span>
            <span className={cn("text-pretty leading-snug transition-colors duration-700 md:text-lg", cured ? "text-frost/40 line-through decoration-1" : "text-frost")}>{unbroken(row.a)}</span>
            <span className={cn("t-voice text-pretty leading-snug tracking-normal [word-spacing:0.06em] transition-colors duration-700 md:text-xl", cured ? "text-gold" : "text-bone/70")}>{unbroken(row.b)}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/**
 * The grounding line between the checklist and the Sovereign Truth (owner, 29 Nov 2026). 1 Dec 2026 (owner): set over an
 * ordered-dither picture that breathes ("Ink Garden", lib/content/backdrops.ts `why-anchor`), the words on a scrim.
 */
export function AnchorLine() {
  const backdrop = ditherFor("why-anchor");
  return (
    <section
      aria-label="The difference"
      data-parallax-skip
      className={cn(
        "gutter relative isolate overflow-hidden py-[clamp(4rem,10vh,7rem)]",
        backdrop && "tone-photo flex min-h-[55svh] items-center bg-night",
      )}
    >
      {backdrop && (
        <>
          <DitherBackdrop src={backdrop.src} recipe={backdrop.recipe} maxLuma={backdrop.maxLuma} focus={backdrop.focus} className="-z-10" />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,color-mix(in_srgb,var(--color-night)_78%,transparent),color-mix(in_srgb,var(--color-night)_40%,transparent))]"
          />
        </>
      )}
      <Reveal
        as="p"
        className="t-story relative mx-auto max-w-3xl text-balance text-center text-[clamp(1.35rem,1.1rem+1vw,1.9rem)] italic leading-snug text-bone [text-shadow:0_1px_16px_color-mix(in_srgb,var(--color-night)_85%,transparent)]"
      >
        {why.anchor}
      </Reveal>
    </section>
  );
}

/** §4 · S33 hoofprint checklist. Signature: hoofprints stamp down the list like a horse walking past. */
export function TrainList() {
  return (
    <PaintedBackdrop slot="why-train" aria-labelledby="train-h" className="gutter relative py-[clamp(6rem,14vh,12rem)]">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div>
          <Label>The cure</Label>
          <Headline id="train-h" className="mt-4" inscription={why.train.inscription} voice={why.train.voice} />
          <p className="t-story mt-6 max-w-sm italic text-dust">
            {entity.motto}. {entity.mottoEn}.
          </p>
        </div>
        <ol className="flex flex-col">
          {why.train.items.map((it, k) => (
            <Reveal as="li" key={it} delay={k * 0.12} className="flex items-center gap-6 border-b border-line py-6" y={0}>
              <motion.span initial={{ scale: 1.6, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.2 + k * 0.12 }} style={{ rotate: k % 2 ? 12 : -12 }}>
                <Hoof className="h-6 w-6 text-gold" />
              </motion.span>
              <span className="t-voice text-[clamp(1.3rem,2.6vw,2.2rem)] leading-tight text-bone">{it}</span>
            </Reveal>
          ))}
        </ol>
      </div>
    </PaintedBackdrop>
  );
}


/** §2b · S32 the Sovereign Crucible. The core narrative engine: desert endurance, the three modern crises, the answer in the saddle. */
export function SovereignCrucible() {
  return (
    <PaintedBackdrop slot="why-crucible" aria-labelledby="crucible-h" className="relative py-[clamp(6rem,14vh,12rem)]" plainClassName="bg-umber/40">
      <div className="gutter">
        <Label>{crucible.label}</Label>
        <Headline id="crucible-h" className="mt-4 max-w-5xl" inscription={crucible.inscription} voice={crucible.voice} />
        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            {crucible.paras.map((t) => (
              <Reveal key={t.slice(0, 24)}>
                <ScrollRevealText className="t-story mt-6 max-w-xl text-sand first:mt-0">{t}</ScrollRevealText>
              </Reveal>
            ))}
            <Reveal>
              <ScrollRevealText className="t-story mt-10 max-w-xl text-bone">{crucible.stallion}</ScrollRevealText>
            </Reveal>
          </div>
          <ol className="self-start border-t border-frost/25">
            {crucible.crises.map((c, i) => (
              <Reveal as="li" key={c.name} delay={i * 0.12} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-frost/25 py-6">
                <span className="font-mono pt-1 text-sm text-frost">0{i + 1}</span>
                <span>
                  <span className="t-voice block text-2xl text-frost">{c.name}</span>
                  <span className="mt-2 block text-sand">{c.text}</span>
                </span>
              </Reveal>
            ))}
          </ol>
        </div>
        {/* The three manifesto lines, set in the home page's numbered cadence (01 · 02 · 03, gold hairlines; owner, 30 Nov 2026). */}
        <ol aria-label="From the saddle to society" className="mt-20 max-w-4xl">
          <li aria-hidden className="hairline list-none" />
          {crucible.closing.map((line, i) => (
            <Reveal as="li" key={line} delay={i * 0.15} className="list-none">
              <div className="grid grid-cols-[2.5rem_1fr] items-baseline gap-4 py-7 md:grid-cols-[3.5rem_1fr] md:gap-6">
                <span className="font-mono text-xs tracking-[0.14em] text-gold">{String(i + 1).padStart(2, "0")}</span>
                <p className={cn("t-voice text-[clamp(1.5rem,2.8vw,2.5rem)] leading-tight", i === 2 ? "text-gold" : "text-bone")}>{line}</p>
              </div>
              <div aria-hidden className="hairline" />
            </Reveal>
          ))}
        </ol>
      </div>
    </PaintedBackdrop>
  );
}

/**
 * §4b Holistic development (owner's cross-chapter directive, 30 Nov 2026), right below "What we train for".
 * Three numbered columns in the home page's Difference grammar. Signature: each column's rule draws in from the left.
 */
export function HealthBenefits() {
  const h = why.health;
  return (
    <section aria-labelledby="health-h" className="gutter relative bg-umber/40 py-[clamp(6rem,14vh,12rem)]">
      <Label>{h.label}</Label>
      <Headline id="health-h" className="mt-4 max-w-5xl" inscription={h.inscription} voice={h.voice} />
      <ol className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
        {h.items.map((it, i) => (
          <Reveal as="li" key={it.t} delay={i * 0.12} className="relative pt-6">
            <motion.span
              aria-hidden
              className="absolute inset-x-0 top-0 h-px origin-left bg-brass/60"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease: ease.citadel, delay: 0.1 + i * 0.12 }}
            />
            <p className="font-mono text-xs tracking-[0.14em] text-gold">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="t-voice mt-3 text-[clamp(1.5rem,2.2vw,2rem)] leading-tight text-bone">{it.t}</h3>
            <p className="t-story mt-4 max-w-[38ch] text-lg leading-relaxed text-sand">{it.d}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

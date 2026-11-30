"use client";

import Image from "next/image";

import { ScrollRevealText } from "@/components/motion/ScrollRevealText";

import Link from "next/link";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { FilmImage } from "@/components/film/FilmImage";
import { Headline } from "@/components/film/Headline";
import { Arrow, Label, ReelMark } from "@/components/film/Marks";
import { PinnedScene } from "@/components/film/PinnedScene";
import { r } from "@/components/film/range";
import { Reveal } from "@/components/film/Reveal";
import { cadetsClosing, creed, day, passport, reels, spotlights, uniform } from "@/lib/content/academy";
import { ease } from "@/lib/motion/tokens";
import { cn } from "@/lib/utils";
import { PassportBook } from "@/components/sections/cadets/PassportBook";
import { StaticImageReel, type StaticImageReelItem } from "@/components/sections/shared/StaticImageReel";
import { asset } from "@/lib/content/asset";
import { reelNo } from "@/lib/content/site";
/** Title card: the Hall of Valour opens on the cadet still (Higgsfield placeholder art), the headline beside it. */
export function CadetsTitle() {
  return (
    <section aria-labelledby="cadets-h" className="tone-dark relative min-h-[100svh] overflow-hidden bg-night pb-[clamp(3rem,9vh,6.5rem)] pt-[clamp(5.5rem,9vh,7.5rem)]">
      <div className="gutter grid min-h-[calc(100svh-clamp(5.5rem,9vh,7.5rem)-clamp(3rem,9vh,6.5rem))] gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end">
        <div className="pb-[4vh]">
          <ReelMark n={reelNo("/cadets")} act="citadel" />
          <Headline id="cadets-h" as="h1" size="poster" animate="mount" className="mt-6" inscription="The hall" voice="of valour." />
          <p className="t-story mt-6 max-w-lg text-sand">Cadets earn their place: hour by hour, rank by rank, sealed in brass.</p>
        </div>
        <motion.div className="tone-photo relative h-[62svh] overflow-hidden lg:h-[min(76svh,52rem)]" initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} transition={{ duration: 1.6, ease: ease.citadel, delay: 0.3 }}>
          <Image src={asset("/images/academy-uniforms/ceremonial-reference-lyre.webp")} alt="A cadet in navy and gold ceremonial dress standing beside a black Marwari with lyre-curved ears" fill preload sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover object-[50%_14%]" />
          {/* Act II directive (29 Nov 2026): the label sits on a dark gradient in the photo scope, legible in both themes. */}
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/75 to-transparent" />
          <p className="label absolute inset-x-4 bottom-4 text-bone">Sample cadet · AI placeholder</p>
        </motion.div>
      </div>
    </section>
  );
}

/** §1 · S43 staggered portraits. */
export function Spotlights() {
  return (
    <section aria-labelledby="spot-h" className="gutter relative py-[clamp(6rem,14vh,12rem)]">
      <Label>Spotlights</Label>
      <Headline id="spot-h" className="mt-4" inscription="Hours earned," voice="names remembered." />
      <ol className="mt-16 grid gap-14 md:grid-cols-3 md:gap-8">
        {spotlights.map((s, i) => (
          <Reveal as="li" key={s.name} delay={i * 0.12} className={cn(i === 1 && "md:mt-24", i === 2 && "md:mt-48")}>
            <div className="relative aspect-[3/4] overflow-hidden">
              <FilmImage name={s.image} sizes="(min-width: 768px) 30vw, 100vw" />
              <div aria-hidden className="absolute inset-0 shade-b" />

            </div>
            <p className="label mt-5 text-brass">{s.rank} · {s.hours} HRS</p>
            <p className="t-voice mt-1 text-3xl text-bone">{s.name}</p>
            <p className="mt-2 text-sand">
              {/* Act II directive (29 Nov 2026): every STPCI mention on /cadets opens the council's page. */}
              {s.honour.includes("STPCI") ? (
                <Link href="/stpci" className="underline decoration-line underline-offset-4 hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
                  {s.honour}
                </Link>
              ) : (
                s.honour
              )}
            </p>
            <p className="t-ui mt-1 text-sm text-dust">{s.hub}</p>
            <Link href={`/verify/${s.code}`} className="label mt-4 inline-flex items-center gap-3 text-gold hover:text-bone">
              Verify record <Arrow />
            </Link>
          </Reveal>
        ))}
      </ol>
      <p className="t-ui mt-12 text-xs text-dust">Spotlights are sample records with invented callsigns, not real cadets; authentic training and equestrian discipline photography.</p>
    </section>
  );
}

/** §1b · Cadet stills replace the fluid effect so the action stays legible. */
export function CadetDrillShowcase() {
  const cadetImages: StaticImageReelItem[] = [
    {
      image: "cadetZayd",
      title: "Cadet Alpha (Zayd)",
      copy: "Target interception at full gallop with a lowered lance.",
      cta: "Explore curriculum",
      href: "/curriculum",
    },
    {
      image: "cadetAnanya",
      title: "Cadet Bravo (Ananya)",
      copy: "Recurve release at the sitting canter, in a still that makes the form visible.",
      cta: "Tournament records",
      href: "/tournaments",
    },
    {
      image: "cadetRohan",
      title: "Cadet Echo (Rohan)",
      copy: "A first unassisted canter: balance, pace and attention held in one frame.",
      cta: "Science of the seat",
      href: "/science",
    },
    {
      image: "currBatch",
      title: "The Sovereign Cohort",
      copy: "Synchronized line work for distance control and quiet communication.",
      cta: "Cadet admissions",
      href: "/parents",
    },
  ];

  return (
    <StaticImageReel
      id="cadet-gallery"
      label="Cadets at work"
      title="Field studies."
      items={cadetImages}
      variant="editorial"
    />
  );
}

/** §2 · S44 passport object. Signature: the leather cover swings open as you scroll, revealing the seals. */
export function PassportObject() {
  return (
    <PinnedScene id="passport" length={2.6} label="The Sovereign Passport" className="tone-dark surface-leather" reducedFallback={<PassportFrame open />}>
      {(p) => <PassportFrame progress={p} />}
    </PinnedScene>
  );
}

function PassportFrame({ progress, open = false }: { progress?: MotionValue<number>; open?: boolean }) {
  const { scrollYProgress } = useScroll();
  const p = progress ?? scrollYProgress;
  // 14 Nov 2026 (owner): no photograph behind the passport; the book itself is the object (PassportBook, CSS 3D).
  return (
    <div className={cn("relative flex h-full items-center", open && "min-h-[100svh] py-24")}>
      <div className="gutter relative grid w-full gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-12">
        <div>
          <Label>The passport</Label>
          <Headline className="mt-4" inscription={passport.inscription} voice={passport.voice} />
          <ScrollRevealText className="t-story mt-6 max-w-md text-sand">{passport.body}</ScrollRevealText>
        </div>
        <PassportBook progress={p} open={open} />
      </div>
    </div>
  );
}

/** §3 · S45 day clock. Signature: a sun marker travels down the day as you scroll. */
export function DayClock() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.6", "end 0.6"] });
  const top = useTransform(scrollYProgress, r(0, 1), ["0%", "100%"]);
  return (
    <section aria-labelledby="day-h" className="gutter relative py-[clamp(6rem,14vh,12rem)]">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
        <div className="lg:sticky motion-reduce:lg:static lg:top-28 lg:self-start">
          <Label>The daily cadence</Label>
          <Headline id="day-h" className="mt-4" inscription="A cadet's" voice="day." />
        </div>
        <div ref={ref} className="relative pl-10">
          <span aria-hidden className="absolute bottom-0 left-3 top-0 w-px bg-line/25" />
          <motion.span aria-hidden className="absolute left-3 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" style={{ top }} />
          <ol className="flex flex-col gap-10">
            {/* Act II directive (29 Nov 2026): six stages in sequence, no clock times (each campus sets its own hours). */}
            {day.map((d) => (
              <Reveal as="li" key={d.n} className="grid gap-2 sm:grid-cols-[6rem_1fr] sm:gap-6">
                <span className="font-mono text-xl text-gold">{d.n}</span>
                <span>
                  <span className="label block text-brass">{d.stage}</span>
                  <span className="t-voice mt-1 block text-2xl text-bone">{d.title}</span>
                  <span className="mt-1 block text-sand">{d.text}</span>
                </span>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** §4 · S46 creed card. Signature: each line of the creed is set as if by letterpress. */
export function CreedCard() {
  return (
    <section aria-labelledby="creed-h" className="gutter relative py-[clamp(6rem,14vh,12rem)]">
      <div className="parchment mx-auto max-w-3xl px-8 py-12 md:px-16 md:py-16">
        <p className="label text-center text-[#6b5130]">Dominus Sui, Dominus Equi</p>
        <h2 id="creed-h" className="t-inscribe mt-3 text-center text-3xl text-ink md:text-4xl">
          The Sovereign Cadet Creed
        </h2>
        <ol className="mt-10 flex flex-col gap-6">
          {creed.map((c, i) => (
            <Reveal as="li" key={c} delay={i * 0.08} className="grid grid-cols-[2.5rem_1fr] gap-3">
              <span className="t-inscribe text-xl text-[#6b5130]">{["I", "II", "III", "IV", "V", "VI"][i]}</span>
              <span className="text-lg leading-relaxed text-ink">{c}</span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/**
 * §5 · S02 film strip (second use, native horizontal scroll). Ten-second milestone reels. Act II directive (29 Nov 2026): the
 * drawn gold posture skeleton over the photographs is gone, so the riding reads clean; captions sit in the photo scope.
 */
export function MilestoneReels() {
  return (
    <section aria-labelledby="reels-h" className="relative py-[clamp(6rem,14vh,12rem)]">
      <div className="gutter">
        <Label>Milestone reels</Label>
        <Headline id="reels-h" className="mt-4" inscription="Ten seconds" voice="that prove it." />
      </div>
      <ol tabIndex={0} aria-label="Cadet field reels" className="no-scrollbar mt-12 flex snap-x scroll-pl-[max(16px,4vw)] gap-0 overflow-x-auto bg-ember/60 py-5 pl-[max(16px,4vw)]">
        {reels.map((rl) => (
          <li key={rl.title} className="relative w-[80vw] shrink-0 snap-start border-x-8 border-ember/80 sm:w-[46vw] lg:w-[30vw]">
            <div className="tone-photo relative aspect-[9/12] overflow-hidden">
              <FilmImage name={rl.image} sizes="(min-width: 1024px) 30vw, 80vw" priority />
              <div aria-hidden className="absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-black/60 to-transparent" />
              <span className="font-mono absolute right-3 top-3 text-[0.65rem] text-bone">0:10</span>
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="t-voice text-xl text-bone">{rl.title}</p>
                <p className="label mt-1 text-sand">{rl.who}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}


/** §2b · S45 the uniform. The cadet uniform specification as a tailor's docket (Master Refinement §7). */
export function UniformSpec() {
  return (
    <section aria-labelledby="uniform-h" className="relative bg-umber/40 py-[clamp(6rem,14vh,12rem)]">
      <div className="gutter grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
        <div className="tone-photo relative aspect-[3/4] w-full max-w-md overflow-hidden lg:order-2">
          {/* Act II directive (29 Nov 2026): the same cadet from the same shoot, standing alone, replaces the portrait whose horse had
              distorted ears (owner's choice until the clean-ear version is supplied). */}
          <Image src={asset("/images/academy-uniforms/navy-standing.webp")} alt="Cadet standing in an archway in the academy’s navy bandhgala with gold embroidery, cream breeches, white gloves and black riding boots" fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover object-top" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/70 to-transparent" />
          <p className="font-mono absolute bottom-4 left-5 text-[0.6rem] tracking-[0.14em] text-bone">BSAH CADET UNIFORM · SPEC 2026</p>
        </div>
        <div className="lg:order-1">
          <Label>The uniform</Label>
          <Headline id="uniform-h" className="mt-4" inscription="Midnight wool," voice="gold and brass." />
          <dl className="mt-10 border-t border-line">
            {uniform.map((u, i) => (
              <div key={u.item} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <dt className="pt-1">
                  <span className="font-mono mr-3 text-xs text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <span className="label text-dust">{u.item}</span>
                </dt>
                <dd className="text-sand">{u.spec}</dd>
              </div>
            ))}
          </dl>
          <p className="t-ui mt-6 text-xs text-dust">Issued with the Cadet Welcome Kit; sizing at the assessment ride.</p>
        </div>
      </div>
    </section>
  );
}

/** The signature closing line (Act II directive, 29 Nov 2026), set as a quiet statement above the closing headline. */
export function ValourLine() {
  return (
    <section aria-label="The signature line" className="gutter relative py-[clamp(4rem,10vh,7rem)]">
      <Reveal className="mx-auto max-w-4xl">
        <blockquote className="border-l-2 border-gold pl-6 md:pl-10">
          <p className="t-voice text-[clamp(1.6rem,3vw,2.6rem)] leading-snug text-bone">{cadetsClosing}</p>
        </blockquote>
      </Reveal>
    </section>
  );
}

"use client";

import Image from "next/image";
import { ModelPlate } from "@/components/3d/ModelPlate";
import { asset } from "@/lib/content/asset";
import { ScrollRevealText } from "@/components/motion/ScrollRevealText";

import Link from "next/link";
import { motion } from "motion/react";
import { FilmImage } from "@/components/film/FilmImage";
import { Headline } from "@/components/film/Headline";
import { Arrow, Label, ReelMark } from "@/components/film/Marks";
import { PaintedBackdrop } from "@/components/film/PaintedBackdrop";
import { Reveal } from "@/components/film/Reveal";
import { council } from "@/lib/content/council";
import { fixtureStatusLabel, laurels, qualifyingDisciplines, tournaments } from "@/lib/content/records";
import { ease } from "@/lib/motion/tokens";
import { cn } from "@/lib/utils";
import { CinematicStoryReel, type ReelSlide } from "@/components/film/CinematicStoryReel";
import { reelNo } from "@/lib/content/site";

/**
 * Title card (14 Nov 2026, owner): the council's bronze medal is the hero, large and centred on the dark ground with a warm rim
 * light behind it; the charge photograph and the speed streaks are gone. The medal sways slowly (the flat seal is its fallback).
 */
export function CircuitTitle() {
  return (
    <section aria-labelledby="circuit-title" className="relative overflow-hidden bg-night">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 42% 46% at 50% 44%, color-mix(in srgb, var(--color-gold) 20%, transparent), transparent 72%)" }}
      />
      <div className="gutter relative flex min-h-[100svh] flex-col items-center justify-center gap-6 pb-[7vh] pt-28 text-center md:gap-8 md:pt-32">
        {/* Chapter 16 directive (30 Nov 2026): the medal fades in on opacity alone (no scale), on its own compositing layer; the GLB is
            preloaded by the page, so the flat seal hands over to the turning medal without a jump. */}
        <motion.figure
          className="relative [transform:translateZ(0)] [will-change:opacity]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: ease.citadel }}
        >
          <ModelPlate
            src={asset("/models/stpci-medal.glb")}
            label="The School Tent Pegging Council of India's bronze medal, turning slowly"
            mode="sway"
            fill={0.96}
            className="h-[min(46svh,82vw)] w-[min(46svh,82vw)]"
            fallback={<Image src="/brand/stpci-medal.webp" alt="" width={720} height={745} priority className="h-full w-full object-contain" />}
          />
        </motion.figure>
        <Headline id="circuit-title" as="h1" size="2" animate="mount" delay={0.5} className="text-center" inscription="Lances down." voice="Zones on the circuit." />
        <p className="label text-dust">Sanctioned by the {council.name} ({council.short})</p>
      </div>
      <div className="editorial-details gutter flex flex-wrap items-center justify-between gap-x-12 gap-y-8 pb-16">
        <div className="min-w-0 max-w-2xl">
          <ReelMark n={reelNo("/tournaments")} act="ledger" />
          {/* 18 Dec 2026 (SEO, chairman's message) */}
          <h2 className="label mt-6 text-brass">Tent pegging training in India&rsquo;s schools</h2>
          <ScrollRevealText className="t-story mt-6 text-sand">The STPCI interscholastic circuit: tent pegging, barrel racing and mounted archery between India&rsquo;s schools.</ScrollRevealText>
        </div>
      </div>
    </section>
  );
}

/**
 * §1 · The governing council (Chapter 16 directive, 30 Nov 2026): the charter of the council that sanctions the circuit, directly
 * under the title card, for principals, parents and officials. The council's duties and federation pathway stay on /stpci.
 */
export function CouncilCharter() {
  const c = council.charter;
  return (
    <PaintedBackdrop slot="tournaments-council" id="council" aria-labelledby="council-h" className="relative scroll-mt-24 py-[clamp(5rem,12vh,9rem)]" plainClassName="bg-umber">
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div>
          <Label>{c.label}</Label>
          <h2 id="council-h" className="t-voice mt-4 max-w-[18ch] text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.08] text-bone">{c.heading}</h2>
        </div>
        <div className="border-l-2 border-gold pl-6 md:pl-10">
          <p className="t-story text-[clamp(1.15rem,1.6vw,1.4rem)] leading-relaxed text-sand">{c.body}</p>
          <Link
            href={c.link.href}
            className="label mt-8 inline-flex min-h-11 items-center gap-3 text-gold hover:text-bone focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            {c.link.label} <Arrow />
          </Link>
        </div>
      </div>
    </PaintedBackdrop>
  );
}

/**
 * §2 · The inaugural circuit's qualifying disciplines (Chapter 16 directive, 30 Nov 2026). Replaces the former standings table: the circuit
 * has not run, so there are no points or positions to publish.
 */
export function QualifyingDisciplines() {
  return (
    <section aria-labelledby="disciplines-h" className="gutter relative py-[clamp(6rem,14vh,12rem)]">
      <Label>Inaugural circuit</Label>
      <Headline id="disciplines-h" className="mt-4" inscription="Qualifying" voice="disciplines." />
      <ol className="mt-14 grid gap-px bg-line md:grid-cols-3">
        {qualifyingDisciplines.map((d, i) => (
          <Reveal as="li" key={d.n} delay={i * 0.08} className="flex flex-col bg-night p-6 md:p-8">
            <span aria-hidden className="t-inscribe text-[clamp(3rem,5vw,4.5rem)] leading-none text-gold">{d.n}</span>
            <h3 className="t-voice mt-6 text-[clamp(1.45rem,2vw,1.9rem)] leading-tight text-bone">
              <span className="sr-only">{d.n} · </span>
              {d.title}
            </h3>
            <p className="mt-4 max-w-[40ch] leading-relaxed text-sand">{d.line}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

/** One grid for the header and every row, so the column labels sit over their columns. */
const FIXTURE_COLS = "md:grid-cols-[11rem_minmax(0,1fr)_minmax(0,1fr)_12rem]";

/**
 * §3 · S58 departure board: the inaugural season's fixtures. Chapter 16 directive (30 Nov 2026): no dates and no open entries until
 * STPCI announces each fixture, and the text renders at once (the letter-scramble that briefly showed garbled characters is gone).
 */
export function FixtureBoard() {
  return (
    <section aria-labelledby="fixtures-h" className="tone-dark surface-leather relative py-[clamp(6rem,14vh,12rem)]">
      <div className="gutter">
        <Label>Fixtures</Label>
        <Headline id="fixtures-h" className="mt-4" inscription="Next" voice="on the circuit." />
        <ol className="plate mt-12 font-mono">
          <li aria-hidden className={cn("hidden gap-4 border-b border-line px-5 py-3 text-[0.65rem] uppercase tracking-[0.18em] text-dust md:grid", FIXTURE_COLS)}>
            <span>Window</span>
            <span>Fixture</span>
            <span>Circuit zone</span>
            <span>Status</span>
          </li>
          {tournaments.map((t) => (
            <li key={t.slug}>
              <Link
                href={`/tournaments/${t.slug}`}
                className={cn(
                  "group grid gap-2 border-b border-line px-5 py-5 uppercase tracking-[0.08em] transition-colors hover:bg-umber/70 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gold md:gap-4",
                  FIXTURE_COLS,
                )}
              >
                <span className="text-gold">{t.window}</span>
                <span className="text-bone">{t.name}</span>
                <span className="text-sand">{t.zone}</span>
                <span className="whitespace-nowrap text-dust">
                  {fixtureStatusLabel[t.status]} <Arrow className="ml-1 inline h-2 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** §3 · S59 course diagram. Signature: the rider marker gallops down the lane to the peg. */
/** §3b · Cinematic Forward-Zoom Tournament Circuit Action Showcase */
export function TournamentActionGallery() {
  const slides: ReelSlide[] = [
    {
      id: "charge",
      imageKey: "bgCharge",
      subtitle: "SCENE 01 · TENT-PEGGING",
      titleLine1: "LANCES",
      titleLine2: "DOWN",
      alt: "A cadet at the gallop lowers the lance to the peg, schoolchildren watching from a covered stand",
      caption: "Thunder down the lane at the gallop. Hand-eye calibration to strike a wooden peg a few centimetres wide.",
      align: "left",
    },
    {
      id: "crowd",
      imageKey: "tournCrowd",
      subtitle: "SCENE 02 · INTER-SCHOOL DERBY",
      titleLine1: "GRANDSTAND",
      titleLine2: "TURN",
      alt: "School student bodies, coaches, and trustees lining the sand rail",
      caption: "School student bodies, coaches, and trustees lining the sand rail as regional hubs compete.",
      align: "right",
    },
    {
      id: "podium",
      imageKey: "tournPodium",
      subtitle: "SCENE 03 · GOVERNOR'S LAURELS",
      titleLine1: "CHAMPIONSHIP",
      titleLine2: "PODIUM",
      alt: "Top-scoring cadet lancers receive medals on the podium",
      caption: "Top-scoring cadet lancers receive medals and perpetual laurels after three rigorous circuit days.",
      align: "left",
    },
  ];

  return (
    <CinematicStoryReel
      sectionId="circuit-gallery-h"
      sectionLabel="Circuit Action Archive"
      sectionSubLabel="STPCI Interscholastic League"
      slides={slides}
      exploreHref="/tournaments"
      exploreLabel="Circuit schedule"
    />
  );
}

/**
 * §4 · The Governor's Laurels (Chapter 16 directive, 30 Nov 2026): the three honours awaiting their inaugural recipients, beside the
 * medal photograph. No winner is named until the circuit has run.
 */
export function Laurels() {
  return (
    <section aria-labelledby="laurels-h" className="relative overflow-hidden py-[clamp(6rem,14vh,12rem)]">
      <div className="gutter grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center">
        <div className="relative">
          <div className="relative aspect-[16/10] overflow-hidden">
            <FilmImage name="tournPodium" sizes="(min-width: 1024px) 60vw, 100vw" />
          </div>
        </div>
        <div>
          <Label>Championship honours</Label>
          <Headline id="laurels-h" className="mt-4" inscription="The Governor’s laurels" voice="inaugural honours." />
          <ol className="mt-10 flex flex-col">
            {laurels.map((l, i) => (
              <li key={l.title} className="grid grid-cols-[3rem_1fr] items-baseline gap-4 border-b border-line py-5">
                <span className="t-inscribe text-3xl text-gold">{i + 1}</span>
                <span>
                  <span className="t-voice block text-xl leading-snug text-bone">{l.title}</span>
                  <span className="mt-2 block text-sand">{l.line}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

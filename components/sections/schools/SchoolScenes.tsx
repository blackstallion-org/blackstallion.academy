"use client";

import { ScrollRevealText } from "@/components/motion/ScrollRevealText";

import Link from "next/link";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useLenis } from "lenis/react";
import { Headline } from "@/components/film/Headline";
import { Arrow, Cta, Label, ReelMark } from "@/components/film/Marks";
import { benchmark, hubPublicLine, hubs, model, network, partnership } from "@/lib/content/schools";
import { ease } from "@/lib/motion/tokens";
import { cn } from "@/lib/utils";
import { StaticImageReel, type StaticImageReelItem } from "@/components/sections/shared/StaticImageReel";
import { useNearViewport } from "@/lib/motion/use-near-viewport";
import { hubCoordinates, satelliteCopy, type HubId } from "@/lib/content/satellite-map";
import { reelNo } from "@/lib/content/site";

// The satellite map (MapLibre GL JS and its stylesheet) loads in a chunk of its own, three screens ahead of its section.
const SatelliteZoneMap = dynamic(() => import("./SatelliteZoneMap").then((m) => m.SatelliteZoneMap), { ssr: false });

/** Title card · T11 Pan-India Sovereign Hub Network: the MapTiler satellite map of India, edge to edge, is the first screen (it replaced the lit relief model, 3 Nov 2026). */
export function SchoolsTitle() {
  const ref = useRef<HTMLElement>(null);
  const lenis = useLenis();
  // "N circuits mapped": a handled scroll (Chapter 13 directive: the bare #network jump fought Lenis and landed short while the map
  // section above it was still sizing itself). One smooth scroll to the section's final position; the address bar keeps the anchor.
  const toNetwork = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("network");
    if (!target) return;
    e.preventDefault();
    // Lenis's own anchor handler (anchors: true) listens above React's root and would start a second, competing scroll.
    e.stopPropagation();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (lenis) {
      // The page grows as its sections load; Lenis clamps to the height it last measured, so measure again first.
      lenis.resize();
      lenis.scrollTo(target, { duration: reduced ? 0 : 1.6, force: true });
    }
    else target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", "#network");
  };
  return (
    <section ref={ref} aria-labelledby="schools-title" className="editorial-scene">
      <div className="tone-photo relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-black isolate">
        <SatelliteZoneMap variant="hero" initialMode="india" className="absolute inset-0" />
      </div>
      <div className="tone-light editorial-details gutter">
        <ReelMark n={reelNo("/schools")} act="ledger" />
        <Headline id="schools-title" as="h1" size="1" animate="mount" inscription="Your campus" voice="becomes a citadel." />
        {/* 18 Dec 2026 (SEO, chairman's message): the phrases schools search for, as the page's first subheading. */}
        <h2 className="label text-brass">School horse riding program in Hyderabad · Equestrian training for schools across India</h2>
        <ScrollRevealText className="t-story text-sand">Your school builds the arena to BSAH’s specification; BSAH brings the programme: ex-cavalry instructors, school-master horses, daily veterinary care and the STPCI/EFI curriculum.</ScrollRevealText>
        <div className="flex flex-wrap items-center gap-4">
          <Cta href="/schools/access" variant="solid">School Board &amp; Partnership Brief</Cta>
          <a href="#network" onClick={toNetwork} className="label inline-flex items-center gap-2 text-gold"><span>{network.length} circuits mapped</span><Arrow /></a>
        </div>
        <p className="label text-brass">Pan-India sovereign network · {network.length} target circuits · satellite map</p>
      </div>
    </section>
  );
}

/** §1 · S53 flow. Signature: connectors draw from node to node. */
export function ModelFlow() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  return (
    <section aria-labelledby="model-h" className="gutter relative py-[clamp(6rem,14vh,12rem)]">
      <Label>For school boards</Label>
      <Headline id="model-h" className="mt-4" inscription={partnership.inscription} voice={partnership.voice} />
      <div ref={ref} className="relative mt-16 grid gap-12 md:grid-cols-3 md:gap-0">
        <svg aria-hidden viewBox="0 0 1000 20" preserveAspectRatio="none" className="absolute left-[16%] right-[16%] top-8 hidden h-5 w-[68%] md:block">
          <motion.path d="M0 10 H1000" stroke="var(--color-gold)" strokeWidth="1.5" strokeDasharray="6 8" initial={{ pathLength: 0 }} animate={inView ? { pathLength: 1 } : {}} transition={{ duration: 1.8, ease: ease.citadel, delay: 0.3 }} />
        </svg>
        {model.map((m, i) => (
          <motion.div key={m.n} className="relative flex flex-col items-start md:items-center md:px-6 md:text-center" initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: i * 0.35 }}>
            <span className="t-inscribe relative z-10 grid h-16 w-16 place-items-center rounded-full border border-gold bg-night text-xl text-gold">{m.n}</span>
            <p className="t-voice mt-6 text-2xl text-bone">{m.title}</p>
            <p className="mt-2 max-w-xs text-sand">{m.line}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/** §3b · Six architectural studies, kept static and fully framed (16 Nov 2026: the campus set in output/imagegen/school-campus-v2; the circuit hub, stables and training ground have keys of their own so /tournaments, /fleet and /curriculum keep theirs). */
export function SchoolArenaShowcase() {
  const arenaImages: StaticImageReelItem[] = [
    {
      image: "schoolAerial",
      title: "Campus Master Plan",
      copy: "About 0.18–0.21 acre beside your existing sports fields, to BSAH's specification: built by the school, run by BSAH.",
      cta: "Campus specifications",
      href: "/schools/access",
    },
    {
      image: "schoolArenaNight",
      title: "Regulation Silica Arena",
      copy: "Laser-graded geotextile sand for calm, floodlit evening sessions.",
      cta: "Arena specifications",
      href: "/schools/access",
    },
    {
      image: "schoolCircuitHub",
      title: "National Circuit Hub",
      copy: "A competition-ready arena with spectator railings; a scoring pavilion is a bespoke addition.",
      cta: "Circuit calendar",
      href: "/tournaments",
    },
    {
      image: "schoolStallsInterior",
      title: "Biometric Equine Stalls",
      copy: "Timber stabling, automated watering and round-the-clock care for the horses.",
      cta: "Studbook registry",
      href: "/fleet",
    },
    { image: "bgPavilion", title: "Spectator pavilion (bespoke)", copy: "Tailored with each school during the campus visit; not part of the 6-stall base." },
    { image: "schoolTrainingGround", title: "Training ground", copy: "A considered arena where each group has room to learn." },
  ];

  return (
    <StaticImageReel
      id="arena-showcase"
      label="CAMPUS ARCHITECTURAL PLATES"
      title="Campus, in six views."
      intro="Six views of a partner campus. Spectator stands and pavilions are bespoke, shaped with each school during the campus visit."
      items={arenaImages}
    />
  );
}

/**
 * §4 · The Zones section: a real satellite map (MapTiler Hybrid, drawn by MapLibre GL JS) of the two proposed Hyderabad corridors,
 * 01A Narsingi and 01B Begumpet–Jubilee Hills–Gachibowli, that zooms out to the ten planned circuits across India (01C is at Vijayawada).
 * The directory on the right flies the map to a corridor; nothing on the map is an operating campus.
 */
export function HubMap() {
  const [activeHubId, setActiveHubId] = useState<HubId | null>(null);
  const [hover, setHover] = useState<HubId | null>(null);
  const [focus, setFocus] = useState<{ hubId: HubId; nonce: number } | null>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const mapNear = useNearViewport(frameRef);
  const mapSoon = useNearViewport(frameRef, "300% 0px");
  useEffect(() => {
    if (mapSoon) void import("./SatelliteZoneMap").catch(() => {});
  }, [mapSoon]);

  const flyTo = (hubId: HubId) => {
    setActiveHubId(hubId);
    setFocus({ hubId, nonce: Date.now() });
    // On a phone the directory sits below the map: bring the map back into view so the move is seen.
    const frame = frameRef.current;
    if (frame && window.innerWidth < 1024) {
      const r = frame.getBoundingClientRect();
      if (r.bottom < 160 || r.top > window.innerHeight * 0.5) {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const top = Math.max(0, r.top + window.scrollY - 96);
        if (lenis) lenis.scrollTo(top, { duration: reduced ? 0 : 1.2 });
        else window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
      }
    }
  };

  return (
    <section id="hubs" aria-labelledby="hubs-h" className="relative scroll-mt-20 py-[clamp(6rem,14vh,12rem)]">
      <div className="gutter grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-start">
        {/* Satellite map */}
        <div ref={frameRef} className="min-w-0">
          {mapNear ? (
            <SatelliteZoneMap
              focus={focus}
              highlightHubId={hover ?? activeHubId}
              onSelectHub={(id) => setActiveHubId(id)}
              className="w-full"
            />
          ) : (
            // The same footprint as the map and its caption, so nothing below moves when the map arrives (the scroll glitch).
            <div className="flex flex-col gap-3" aria-hidden="true">
              <div className="aspect-[4/3] min-h-[500px] w-full rounded-2xl border border-line/60 bg-umber/40 lg:min-h-[620px]" />
              <p className="t-ui invisible text-xs">{satelliteCopy.hint} {satelliteCopy.sources}</p>
            </div>
          )}
        </div>

        {/* Right Editorial Hub List & Navigation */}
        <div>
          <Label>Hubs</Label>
          <Headline id="hubs-h" className="mt-4" inscription="Zone 01," voice="first in Hyderabad." />
          <ul className="mt-10 border-t border-line">
            {hubs.map((h) => {
              const hubId = hubCoordinates[h.slug].id;
              const isActive = activeHubId === hubId || hover === hubId;
              return (
                <li key={h.slug} className="flex items-stretch gap-2 border-b border-line">
                  <button
                    type="button"
                    aria-pressed={activeHubId === hubId}
                    onMouseEnter={() => setHover(hubId)}
                    onMouseLeave={() => setHover(null)}
                    onFocus={() => setHover(hubId)}
                    onBlur={() => setHover(null)}
                    onClick={() => flyTo(hubId)}
                    className={cn(
                      "group grid min-w-0 flex-1 grid-cols-[1fr_auto] items-center gap-4 rounded-xl px-3 py-5 -mx-3 text-left transition-all duration-300",
                      isActive ? "bg-umber/40" : "hover:bg-umber/20"
                    )}
                  >
                    <span>
                      <span className="font-mono text-xs uppercase tracking-wider text-copper">{hubId}</span>
                      <span className={cn("t-voice mt-0.5 block text-xl transition-colors md:text-2xl", isActive ? "text-gold" : "text-bone")}>
                        {h.name}
                      </span>
                      <span className="t-ui mt-1 block text-sm text-dust">
                        {hubPublicLine}
                      </span>
                    </span>
                    <Arrow className={cn("text-gold transition-transform", isActive ? "translate-x-1" : "group-hover:translate-x-1")} />
                  </button>
                  <Link
                    href={`/schools/${h.slug}`}
                    aria-label={`Open the ${h.short} hub page`}
                    className="label self-center whitespace-nowrap px-1 text-copper underline underline-offset-4"
                  >
                    Page
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="t-ui mt-6 text-sm text-dust">
            01C, the Vijayawada–Amaravati corridor, and Zones 02–10, from the NCR and Rajasthan to Kerala and Kolkata, are open for campus surveys (planned corridors, not operating campuses). Zoom the map out, or choose All India, to see them.
          </p>
        </div>
      </div>
    </section>
  );
}


/** §4b · S57 the Pan-India network. Ten regional circuits (Chapter 13 directive, 29 Nov 2026); target corridors, not signed partners. */
export function PanIndiaNetwork() {
  return (
    <section id="network" aria-labelledby="network-h" className="relative scroll-mt-20 bg-umber/40 py-[clamp(6rem,14vh,12rem)]">
      <div className="gutter">
        <Label>The Sovereign Pan-India Regional Hub Network</Label>
        <Headline id="network-h" className="mt-4" inscription="Ten circuits," voice="one national standard." />
        <div className="mt-8 max-w-3xl">
          <ScrollRevealText className="t-story text-sand">{benchmark.lines[0]}</ScrollRevealText>
          <ScrollRevealText className="t-story mt-4 text-sand">{benchmark.lines[1]}</ScrollRevealText>
        </div>
        <div className="mt-14 grid gap-px bg-line md:grid-cols-2 xl:grid-cols-3">
          {network.map((z) => (
            // Ten circuits: on three columns the tenth takes the whole last row rather than leaving two empty cells.
            <div key={z.code} className="bg-night p-6 md:p-8 xl:last:col-span-3">
              <p className="font-mono text-sm text-copper">ZONE {z.code}</p>
              <h3 className="t-voice mt-2 text-2xl text-bone">{z.name}</h3>
              <p className="t-ui mt-1 text-sm text-dust">{z.cities}</p>
              <ul className="mt-6 flex flex-col gap-4 border-t border-line pt-5">
                {z.subzones.map((sz) => (
                  <li key={sz.code}>
                    <p className="label text-gold">
                      {sz.code} <span className="ml-1 text-sand">{sz.name}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="label mt-6 text-dust">Planned corridors · no school partnership signed</p>
      </div>
    </section>
  );
}

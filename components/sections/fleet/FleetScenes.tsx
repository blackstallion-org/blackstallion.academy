"use client";

import { FleetWorlds } from "@/components/sections/fleet/FleetWorlds";

import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { FilmImage } from "@/components/film/FilmImage";
import { Headline } from "@/components/film/Headline";
import { Label, StatusDot } from "@/components/film/Marks";
import { careLog, CHIP_LABEL, coatRegistry, feeds, fleet, registryClosing, stableLogBridge, statusLabel, swatchBackground, type Family, type Stallion } from "@/lib/content/fleet";
import { hubs } from "@/lib/content/schools";
import { ease } from "@/lib/motion/tokens";
import { cn } from "@/lib/utils";
import { CinematicStoryReel, type ReelSlide } from "@/components/film/CinematicStoryReel";

const hubName = (slug: string) => hubs.find((h) => h.slug === slug)?.short ?? slug;

/**
 * Title card: the stallion in his world (R32, 2 Nov 2026). The same rigged Marwari stands in front of three photographic worlds the
 * visitor chooses (cavalry, village, field), each with its own light and location sound (FleetWorlds). It replaces the glass "cloak"
 * exhibit (31 Oct 2026) and its copy.
 */
export function FleetTitle() {
  return (
    // no sitewide parallax here: the plate must stay still under the horse's hooves
    <section aria-labelledby="fleet-h" data-parallax-skip className="tone-photo relative overflow-hidden bg-night">
      <FleetWorlds>
        <Headline id="fleet-h" as="h1" size="2" animate="mount" className="[text-shadow:0_2px_18px_rgba(0,0,0,0.6)]" inscription="Twenty-one stallions." voice="Every one has a name." />
        <p className="t-story mt-4 max-w-[36ch] text-sand [text-shadow:0_1px_10px_rgba(0,0,0,0.7)]">Indigenous Marwari and Kathiawari horses, vet-checked daily and watched over around the clock.</p>
      </FleetWorlds>
    </section>
  );
}

/** A coat as a swatch: the stand-in where a stallion's unified portrait is not made yet (Chapter 14, owner, 29 Nov 2026). */
function CoatSwatch({ s, className }: { s: Stallion; className?: string }) {
  return <span aria-hidden className={cn("block border border-line", className)} style={{ background: swatchBackground(s) }} />;
}

/** The portrait, or the coat swatch until the portrait exists. */
function Portrait({ s, sizes, className }: { s: Stallion; sizes: string; className?: string }) {
  return s.image ? <FilmImage name={s.image} sizes={sizes} grade="none" /> : <CoatSwatch s={s} className={cn("absolute inset-0", className)} />;
}

const FAMILIES: Family[] = ["Marwari", "Kathiawari"];

/**
 * §1 · The registry (Chapter 14 directive, 29 Nov 2026): the roster's seven Marwari and five Kathiawari stallions, grouped by breed
 * under the All / Marwari / Kathiawari tabs, each with its portrait (or coat swatch), name, title, coat and microchip standard, and the
 * directive's closing line under the table. Opening a horse slides its studbook page in from the right.
 */
export function Registry() {
  const [filter, setFilter] = useState<"All" | Family>("All");
  const [open, setOpen] = useState<Stallion | null>(null);
  const groups = FAMILIES.filter((f) => filter === "All" || f === filter).map((f) => ({ family: f, horses: fleet.filter((s) => s.family === f) }));

  return (
    <section id="registry" aria-labelledby="registry-h" className="gutter relative scroll-mt-24 py-[clamp(6rem,14vh,12rem)]">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Label>The registry</Label>
          <Headline id="registry-h" className="mt-4" inscription="The" voice="studbook." />
        </div>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Filter by breed" data-sound="snort">
          {(["All", ...FAMILIES] as const).map((f) => (
            <button key={f} type="button" role="radio" aria-checked={filter === f} onClick={() => setFilter(f)} className={cn("label border px-4 py-2.5", filter === f ? "border-gold text-gold" : "border-line text-sand hover:text-bone")}>
              {f}
              <span className="font-mono ml-2 text-[0.7rem] text-dust">{f === "All" ? fleet.length : fleet.filter((s) => s.family === f).length}</span>
            </button>
          ))}
        </div>
      </div>

      <div tabIndex={0} role="region" aria-label="Stallion registry" className="relative mt-10 overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <caption className="sr-only">Stallion registry: {fleet.filter((s) => s.family === "Marwari").length} Marwari and {fleet.filter((s) => s.family === "Kathiawari").length} Kathiawari stallions</caption>
          <thead>
            <tr className="border-b border-line">
              {["", "Name", "Breed · Coat", "Microchip", "Hub", "Status", ""].map((h, k) => (
                <th key={k} scope="col" className="label py-3 pr-4 font-semibold text-dust">
                  {h || <span className="sr-only">{k === 0 ? "Portrait" : "Details"}</span>}
                </th>
              ))}
            </tr>
          </thead>
          {groups.map((g) => (
            <tbody key={g.family}>
              <tr className="border-b border-line">
                <th colSpan={7} scope="rowgroup" className="label pb-3 pt-8 text-left text-brass">
                  {g.family} <span className="font-mono ml-2 text-dust">{g.horses.length}</span>
                </th>
              </tr>
              {g.horses.map((s) => (
                <tr key={s.id} className="group border-b border-line transition-colors hover:bg-umber/60">
                  <td className="py-3 pr-4">
                    <div className="relative h-14 w-12 overflow-hidden">
                      <Portrait s={s} sizes="48px" />
                    </div>
                  </td>
                  <th scope="row" className="pr-4 text-left font-normal">
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-dust">{s.n}</span>
                      <span className="t-voice text-2xl font-semibold text-bone">{s.name}</span>
                    </span>
                    <span className="t-story block pl-7 text-sm italic text-gold">{s.title}</span>
                  </th>
                  <td className="t-ui pr-4 text-sm text-sand">
                    {s.family} · {s.coat}
                  </td>
                  <td className="font-mono pr-4 text-xs text-gold">{s.chip ?? CHIP_LABEL}</td>
                  <td className="t-ui pr-4 text-sm text-sand">{hubName(s.hub)}</td>
                  <td className="label pr-4 text-sand">
                    <span className="flex items-center gap-2">
                      <StatusDot status={s.status} />
                      {statusLabel[s.status]}
                    </span>
                  </td>
                  <td className="text-right">
                    <button type="button" data-sound="neigh" onClick={() => setOpen(s)} className="label border border-line px-3 py-2 text-gold hover:border-gold">
                      Open
                      <span className="sr-only"> {s.name}</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      <p className="t-story mt-6 text-lg italic text-sand">{registryClosing}</p>

      <AnimatePresence>{open && <Drawer s={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}

/**
 * §1b · The stallion spotlight: the roster's stallions that have a portrait, in roster order. Eyebrow per the Chapter 14 directive
 * ("The Stallion Registry · Marwari & Kathiawari lineage"); the title sits low at the edge, clear of the horse's face (`titleSafe`).
 */
export function StallionGallery() {
  const slides: ReelSlide[] = fleet
    .filter((s) => s.image)
    .map((s, i) => ({
      id: s.id,
      imageKey: s.image!,
      subtitle: `${s.n} · ${s.family.toUpperCase()}`,
      titleLine1: s.name.toUpperCase(),
      titleLine2: s.title.toUpperCase(),
      alt: `${s.name}, ${s.title.toLowerCase()}: a ${s.coat.toLowerCase()} ${s.family} stallion`,
      caption: s.description,
      align: i % 2 === 0 ? "left" : "right",
    }));

  return (
    <CinematicStoryReel
      sectionId="stallion-gallery-h"
      sectionLabel="The Stallion Registry"
      sectionSubLabel="Marwari & Kathiawari Lineage"
      slides={slides}
      exploreHref="/fleet#registry"
      exploreLabel="Full registry"
      titleSafe
    />
  );
}

function Drawer({ s, onClose }: { s: Stallion; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      opener?.focus();
    };
  }, [onClose]);

  return (
    <>
      <motion.div className="fixed inset-0 z-[75] bg-charcoal/55" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} aria-hidden />
      <motion.aside
        role="dialog"
        aria-modal="true"
        aria-label={`${s.name}, studbook page`}
        className="fixed inset-y-0 right-0 z-[76] w-full max-w-xl overflow-y-auto border-l border-line bg-umber"
        initial={{ x: "100%" }}
        animate={{ x: "0%" }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.7, ease: ease.citadel }}
        data-lenis-prevent
      >
        <div className={cn("relative", s.image ? "aspect-[4/5]" : "aspect-[16/10]")}>
          <Portrait s={s} sizes="36rem" />
          <div aria-hidden className="shade-b absolute inset-0" />
          <button ref={closeRef} type="button" onClick={onClose} className="label absolute right-4 top-4 bg-night/70 px-3 py-2 text-bone hover:text-gold z-10">
            Close ✕
          </button>
          <div className="tone-photo absolute inset-x-0 bottom-0 p-6 z-10">
            <p className="label text-brass [text-shadow:0_1px_4px_rgba(0,0,0,0.85)]">
              {s.n} · {s.family}
            </p>
            <p className="t-voice mt-1 text-5xl text-bone [text-shadow:0_2px_10px_rgba(0,0,0,0.85)]">{s.name}</p>
            <p className="t-story mt-1 text-xl italic text-gold [text-shadow:0_1px_6px_rgba(0,0,0,0.85)]">{s.title}</p>
          </div>
        </div>
        <div className="p-6 md:p-8">
          <p className="t-story text-lg leading-relaxed text-sand">{s.description}</p>
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5">
            {[
              ["Breed", s.family],
              ["Coat", s.coat],
              ["Hub", hubName(s.hub)],
              ["Status", statusLabel[s.status]],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="label text-dust">{k}</dt>
                <dd className="t-ui mt-1 text-sand">{v}</dd>
              </div>
            ))}
            <div className="col-span-2">
              <dt className="label text-dust">Microchip</dt>
              <dd className="font-mono mt-1 text-lg text-gold">{s.chip ?? CHIP_LABEL}</dd>
            </div>
          </dl>
          <button type="button" disabled className="label mt-8 w-full border border-line py-3 text-dust">
            Stall-cam · planned
          </button>
        </div>
      </motion.aside>
    </>
  );
}

function Clock() {
  const [t, setT] = useState<string>("--:--:--");
  useEffect(() => {
    const tick = () => setT(new Date().toLocaleTimeString("en-GB", { hour12: false, timeZone: "Asia/Kolkata" }));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{t}</span>;
}

/** §2 · S41 CCTV grid. Signature: four live-looking feeds tick in IST with a pulsing REC dot. */
export function CctvGrid() {
  const positions = ["30% 40%", "70% 60%", "50% 30%", "45% 70%"];
  return (
    <section aria-labelledby="cctv-h" className="tone-dark relative bg-night py-[clamp(6rem,14vh,12rem)]">
      {/* Chapter 14 §6: the app bridge, directly above "On camera, all night." */}
      <div className="gutter mb-16 md:mb-20">
        <div className="max-w-3xl border-l-4 border-gold pl-[clamp(1.25rem,3vw,2rem)]">
          <h2 id="stable-log-app-h" className="label text-brass">
            {stableLogBridge.title} <span aria-hidden>—</span> <span className="text-sand">{stableLogBridge.subtitle}</span>
          </h2>
          <p className="t-story mt-4 text-lg leading-relaxed text-sand">{stableLogBridge.body}</p>
        </div>
      </div>
      <div className="gutter grid gap-6 md:grid-cols-[1fr_minmax(0,26rem)] md:items-end">
        <div>
          <Label>Stall-cam</Label>
          <Headline id="cctv-h" className="mt-4" inscription="On camera" voice="all night." />
        </div>
        <p className="text-sand">Planned: a camera in every stall, so parents can watch their child&rsquo;s assigned stallion rest, eat and sleep from the parent app (in development).</p>
      </div>
      <div className="gutter mt-12 grid gap-2 sm:grid-cols-2">
        {feeds.map((f, i) => (
          <figure key={f.cam} className="relative aspect-video overflow-hidden bg-black">
            <FilmImage name="fleetStallcam" grade="none" position={positions[i]} scale={1.2 + i * 0.08} />
            <div aria-hidden className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgb(0_0_0/0.25)_0_1px,transparent_1px_3px)]" />
            <figcaption className="font-mono absolute inset-0 flex flex-col justify-between p-3 text-[0.68rem] uppercase tracking-[0.1em] text-[#D9D5CD]">
              <span className="flex justify-between">
                <span>
                  {f.cam} · {f.horse}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-[#FFFFFF]" aria-hidden /> REC
                </span>
              </span>
              <span className="flex justify-between">
                <span>
                  {f.place} · {f.status}
                </span>
                <span>
                  IST <Clock />
                </span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/** §3 · S42 care log. Signature: entries type in one after another like a duty officer's log. */
export function CareLog() {
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  return (
    <section aria-labelledby="log-h" className="gutter relative py-[clamp(6rem,14vh,12rem)]">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
        <div>
          <Label>Daily</Label>
          <Headline id="log-h" className="mt-4" inscription="The stable" voice="log." />
          <p className="mt-6 max-w-sm text-sand">Horses are checked before cadets, every day.</p>
        </div>
        <ol ref={ref} className="font-mono border-t border-line text-sm">
          {careLog.map((l, i) => (
            <motion.li
              key={l.time}
              className="grid grid-cols-[4rem_1fr] gap-4 border-b border-line py-4 sm:grid-cols-[4.5rem_10rem_1fr_auto]"
              initial={{ opacity: 0, x: -10 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.18 }}
            >
              <span className="text-gold">{l.time}</span>
              <span className="text-bone">{l.item}</span>
              <span className="col-start-2 text-sand/80 sm:col-start-auto">{l.detail}</span>
              <span className={cn("col-start-2 sm:col-start-auto", l.result.includes("bruise") ? "text-blood" : "text-[#D9D5CD]")}>{l.result}</span>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}


/** §2b · S42 traditional Marwar coat names, six inked swatch plates. */
export function CoatRegistry() {
  return (
    <section aria-labelledby="coats-h" className="gutter relative py-[clamp(6rem,14vh,12rem)]">
      <Label>Traditional colour names</Label>
      <Headline id="coats-h" className="mt-4" inscription="The colour" voice="registry." />
      <ul className="mt-14 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
        {coatRegistry.map((c) => (
          <li key={c.n} className="flex gap-5 bg-night p-6">
            <span
              aria-hidden
              className="mt-1 h-12 w-12 shrink-0 rounded-full border border-line"
              style={{ background: c.hex === "dual" ? "conic-gradient(#d9d5cd 0 50%, #2a1d15 50% 100%)" : c.hex }}
            />
            <span>
              <span className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-gold">{c.n}</span>
                <span className="t-voice text-xl text-bone">{c.name}</span>
              </span>
              <span className="label mt-1 block text-dust">
                {c.coat} · <span className="font-mono normal-case tracking-normal text-sand">{c.hex === "dual" ? "Dual-tone" : c.hex.toUpperCase()}</span>
              </span>
              <span className="mt-3 block text-sm text-sand">{c.line}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="t-ui mt-6 text-xs text-dust">Traditional names as used in Marwar; shades indicative. White horses cannot be registered as Marwari.</p>
    </section>
  );
}

"use client";

import { FleetWorlds } from "@/components/sections/fleet/FleetWorlds";

import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { FilmImage } from "@/components/film/FilmImage";
import { Headline } from "@/components/film/Headline";
import { Label } from "@/components/film/Marks";
import { careLog, coatRegistry, feeds, fleet, fleetPortraits, registryClose, stableLogBridge, type Stallion } from "@/lib/content/fleet";
import { ease } from "@/lib/motion/tokens";
import { cn } from "@/lib/utils";
import { CinematicStoryReel, type ReelSlide } from "@/components/film/CinematicStoryReel";

/**
 * A stallion's portrait: its own studio portrait once made (`fleetPortraits`), else a photograph already on the site, else a plain
 * named plate (never another horse's picture).
 */
function StallionPortrait({ s, sizes, className }: { s: Stallion; sizes: string; className?: string }) {
  const own = fleetPortraits[s.id];
  if (own) {
    // eslint-disable-next-line @next/next/no-img-element -- a fixed local studio portrait
    return <img src={own} alt="" className={cn("absolute inset-0 h-full w-full object-cover", className)} />;
  }
  if (s.photo) return <FilmImage name={s.photo} sizes={sizes} grade="none" />;
  return (
    <div aria-hidden className={cn("absolute inset-0 grid place-items-center bg-umber", className)}>
      <span className="t-voice text-[1.4em] leading-none text-gold">{s.name.charAt(0)}</span>
    </div>
  );
}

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
        <p className="t-story mt-4 max-w-[36ch] text-sand [text-shadow:0_1px_10px_rgba(0,0,0,0.7)]">A Marwari horse riding academy: indigenous Marwari and Kathiawari horses, vet-checked daily and watched over around the clock.</p>
      </FleetWorlds>
    </section>
  );
}

/** §1 · S40 registry + drawer. Signature: opening a horse slides its studbook page in from the right. */
export function Registry() {
  const [filter, setFilter] = useState<"All" | "Marwari" | "Kathiawari">("All");
  const [open, setOpen] = useState<Stallion | null>(null);
  // Owner, 29 Nov 2026: the seven Marwari and five Kathiawari shown as two groups under All, one group under each breed tab.
  const groups = (["Marwari", "Kathiawari"] as const)
    .filter((family) => filter === "All" || filter === family)
    .map((family) => ({ family, horses: fleet.filter((s) => s.family === family) }));

  return (
    <section aria-labelledby="registry-h" className="gutter relative py-[clamp(6rem,14vh,12rem)]">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Label>The registry</Label>
          <Headline id="registry-h" className="mt-4" inscription="The" voice="studbook." />
        </div>
        <div className="flex gap-2" role="radiogroup" aria-label="Filter by breed" data-sound="snort">
          {(["All", "Marwari", "Kathiawari"] as const).map((f) => (
            <button key={f} type="button" role="radio" aria-checked={filter === f} onClick={() => setFilter(f)} className={cn("label border px-4 py-2.5", filter === f ? "border-gold text-gold" : "border-line text-sand hover:text-bone")}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div tabIndex={0} role="region" aria-label="Stallion registry table" className="relative mt-10 overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left">
          <caption className="sr-only">Stallion registry: {fleet.filter((s) => s.family === "Marwari").length} Marwari and {fleet.filter((s) => s.family === "Kathiawari").length} Kathiawari stallions</caption>
          <thead>
            <tr className="border-b border-line">
              {["", "Name", "Breed · coat", "Microchip (ISO 11784)", ""].map((h, k) => (
                <th key={k} scope="col" className={cn("label py-3 pr-4 font-semibold text-dust", k === 0 && "w-20")}>
                  {h || <span className="sr-only">{k === 0 ? "Portrait" : "Details"}</span>}
                </th>
              ))}
            </tr>
          </thead>
          {groups.map(({ family, horses }) => (
            <tbody key={family}>
              <tr>
                <th scope="rowgroup" colSpan={5} className="label pb-2 pt-8 text-left text-brass">
                  {family} · {horses.length} stallions
                </th>
              </tr>
              {horses.map((s) => (
                <tr key={s.id} className="group border-b border-line transition-colors hover:bg-umber/60">
                  <td className="py-3 pr-4">
                    <div className="relative h-16 w-14 overflow-hidden text-2xl">
                      <StallionPortrait s={s} sizes="56px" />
                    </div>
                  </td>
                  <th scope="row" className="pr-4 text-left font-normal">
                    <span className="t-voice block text-2xl leading-tight text-bone">{s.name}</span>
                    <span className="t-story block text-sm italic text-sand">{s.title}</span>
                  </th>
                  <td className="t-ui pr-4 text-sm text-sand">
                    {s.family} · {s.coat}
                  </td>
                  <td className="label pr-4 text-gold">Registered</td>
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
      <p className="t-story mt-6 italic text-dust">{registryClose}</p>

      <AnimatePresence>{open && <Drawer s={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}

/**
 * §1b · The stallion spotlight. Titles sit on the side away from each horse's head (owner, 29 Nov 2026: no display text across a
 * face or eyes); the names are the owner's roster.
 */
export function StallionGallery() {
  const slides: ReelSlide[] = [
    {
      id: "shoorveer",
      imageKey: "fleetChetak",
      subtitle: "SCENE 01 · MARWARI · DARK BAY, BLAZE",
      titleLine1: "SHOORVEER",
      titleLine2: "THE FEARLESS",
      alt: "Shoorveer, a bay Marwari stallion with a wide white blaze and inward-curving ears, in a leather halter against a grey studio wall",
      caption: "Broad-chested desert lineage known for bold heart, clean transitions, and steady nerve under the lance.",
      align: "right",
    },
    {
      id: "ranbanka",
      imageKey: "fleetVeer",
      subtitle: "SCENE 02 · KATHIAWARI · CHESTNUT GOLD",
      titleLine1: "RANBANKA",
      titleLine2: "THE VALIANT",
      alt: "Ranbanka, a chestnut-gold Kathiawari stallion",
      caption: "Alert Kathiawari profile with crisp lateral balance and clean corner geometry for intermediate arena schooling.",
      align: "right",
    },
    {
      id: "kesar",
      imageKey: "fleetKesar",
      subtitle: "SCENE 03 · MARWARI · SKEWBALD / ABLAK",
      titleLine1: "KESAR",
      titleLine2: "THE WARRIOR",
      alt: "Kesar, a skewbald Marwari stallion",
      caption: "Striking dual-tone coat paired with steady, courageous discipline; helps developing riders read balance and cadence clearly.",
      align: "right",
    },
    {
      id: "arbudh",
      imageKey: "fleetArbudh",
      subtitle: "SCENE 04 · MARWARI · LIGHT BAY, 4 SOCKS",
      titleLine1: "ARBUDH",
      titleLine2: "THE PILLAR",
      alt: "Arbudh, a light bay Marwari with four white socks",
      caption: "Four white stockings and calm, unshakeable poise; a patient foundational mount that teaches cadets trust and steady posture.",
      align: "left",
    },
  ];

  return (
    <CinematicStoryReel
      sectionId="stallion-gallery-h"
      sectionLabel="The stallion registry"
      sectionSubLabel="Marwari & Kathiawari lineage"
      slides={slides}
      exploreHref="#registry-h"
      exploreLabel="Full registry"
      titlesClearOfFaces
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
        <div className="tone-photo relative aspect-[4/5] text-[6rem]">
          <StallionPortrait s={s} sizes="36rem" />
          {(s.photo || fleetPortraits[s.id]) && <div aria-hidden className="absolute inset-0 shade-b" />}
          <button ref={closeRef} type="button" onClick={onClose} className="label absolute right-4 top-4 bg-night/70 px-3 py-2 text-bone hover:text-gold z-10">
            Close ✕
          </button>
          <div className="absolute inset-x-0 bottom-0 p-6 z-10">
            <p className="label text-brass [text-shadow:0_1px_4px_rgba(0,0,0,0.85)]">{s.title}</p>
            <p className="t-voice mt-1 text-5xl text-bone [text-shadow:0_2px_10px_rgba(0,0,0,0.85)]">{s.name}</p>
          </div>
        </div>
        <div className="p-6 md:p-8">
          <p className="t-story text-lede text-bone">{s.description}</p>
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5">
            {[
              ["Breed", s.family],
              ["Coat", s.coat],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="label text-dust">{k}</dt>
                <dd className="t-ui mt-1 text-sand">{v}</dd>
              </div>
            ))}
            <div className="col-span-2">
              <dt className="label text-dust">Microchip · ISO 11784/11785</dt>
              <dd className="label mt-1 text-gold">Registered</dd>
            </div>
          </dl>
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
  return (
    <section aria-labelledby="cctv-h" className="tone-dark relative bg-night py-[clamp(6rem,14vh,12rem)]">
      {/* Owner, 29 Nov 2026: a short bridge into the night-vision feed, introducing the parent and cadet app. */}
      <div className="gutter mb-[clamp(3rem,7vh,5rem)]">
        <div className="max-w-3xl border-l-2 border-gold pl-5">
          <p className="label text-brass">From the stable to the app</p>
          <h3 className="t-voice mt-3 text-[clamp(1.5rem,1.1rem+1.4vw,2.3rem)] leading-tight text-bone">{stableLogBridge.title}</h3>
          <p className="t-story mt-4 text-lede text-sand">{stableLogBridge.body}</p>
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
        {feeds.map((f) => (
          <figure key={f.cam} className="relative aspect-video overflow-hidden bg-black">
            {/* Owner's four pictures (2 Dec 2026), one per camera, shown whole: the feed is the frame. */}
            <FilmImage name={f.image} grade="none" sizes="(min-width: 640px) 50vw, 100vw" />
            <div aria-hidden className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgb(0_0_0/0.25)_0_1px,transparent_1px_3px)]" />
            {/* The new frames carry bright whitewashed walls at their edges: a dark wash at the top and foot holds the monitor's labels. */}
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgb(0_0_0/0.82)_0%,rgb(0_0_0/0.55)_14%,transparent_34%,transparent_66%,rgb(0_0_0/0.55)_86%,rgb(0_0_0/0.82)_100%)]" />
            <figcaption className="font-mono absolute inset-0 flex flex-col justify-between p-3 text-[0.68rem] uppercase tracking-[0.1em] text-[#D9D5CD] [text-shadow:0_1px_3px_rgb(0_0_0/0.9)]">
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
          <p className="mt-6 max-w-sm text-sand">Horses are checked before cadets, every day: the routine every mount follows, logged from first water check to night feed.</p>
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
              <span className="col-start-2 text-sand sm:col-start-auto">{l.result}</span>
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

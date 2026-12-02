import { asset } from "./asset";
import { media, mediaSrc, type MediaKey } from "./media";
import type { RecipeName } from "@/lib/motion/dither";

/**
 * Pictures behind text (owner, 1 Dec 2026). Two kinds:
 *  - `dither`: the large quotation sections (ReplayHeadline, the /why anchor line) carry an ordered-dither picture that breathes
 *    ("Ink Garden"), and the Desert Ancestry on /legend shows an Arabian horse in the shimmering "Portrait art" recipe.
 *    components/motion/fx/DitherBackdrop.tsx draws them.
 *  - `painted`: a chosen set of text-only story sections sit on a dark oil painting, text in light ink
 *    (components/film/PaintedBackdrop.tsx).
 *
 * Every slot's own picture comes from the 1 Dec Gemini pack (docs/reference/generation/GEMINI_PROMPTS_2026-12-01.md, jobs in
 * scripts/gemini-jobs.json) and ships as public/images/backdrops/[dither/]<slug>.webp + .avif. Until a slot's `ready` is true its
 * section renders exactly as before (painted) or on an interim picture the site already has (dither, `interim`): never one that the
 * same page already shows, so no page repeats a picture (tests/backdrops.test.mjs). tests/backdrops.test.mjs keeps files, flags, jobs and slugs in step.
 */

export type DitherSlot = {
  slug: string;
  route: string;
  /** What the section says, for the prompt pack and the tests. */
  section: string;
  recipe: RecipeName;
  /** Luminance cap: 0.5 behind text (measured: the label and headline keep AA), 1 where no text sits on the picture. */
  maxLuma: number;
  focus: string;
  /** The pack's own picture has been delivered (public/images/backdrops/dither/<slug>.webp). */
  ready: boolean;
  /** Shown until then; null leaves the section as it was. */
  interim: MediaKey | null;
  /** A supplied photograph instead of a generated one (the Arabian horse): its credit and licence. */
  credit?: string;
  /** What the delivered picture shows, where the section describes it (the Arabian panel's caption). */
  alt?: string;
};

export const dither = {
  "why-replay": { slug: "why-truth", route: "/why", section: "The sovereign truth · A horse cannot be deceived by an algorithm.", recipe: "inkGarden", maxLuma: 0.5, focus: "70% 45%", ready: true, interim: "nightField" },
  "why-anchor": { slug: "why-anchor", route: "/why", section: "A screen rewards speed and distraction; a horse demands presence, patience, and self-command.", recipe: "inkGarden", maxLuma: 0.5, focus: "40% 50%", ready: true, interim: "journalRein" },
  "curriculum-replay": { slug: "curriculum-trait", route: "/curriculum", section: "The warrior trait · Every drill maps to a character a leader needs.", recipe: "inkGarden", maxLuma: 0.5, focus: "50% 55%", ready: true, interim: "bgArena" },
  "tournaments-replay": { slug: "tournaments-doctrine", route: "/tournaments", section: "The circuit doctrine · Victory belongs to the disciplined rein.", recipe: "inkGarden", maxLuma: 0.5, focus: "50% 50%", ready: true, interim: "currTentpeg" },
  "fleet-replay": { slug: "fleet-registry", route: "/fleet", section: "Beyond the registry · No two horses tell the same story.", recipe: "inkGarden", maxLuma: 0.5, focus: "50% 38%", ready: true, interim: "ledgerBond" },
  "cadets-replay": { slug: "cadets-hello", route: "/cadets", section: "The first lesson, remembered · Confidence begins with a quiet hello.", recipe: "inkGarden", maxLuma: 0.5, focus: "50% 50%", ready: true, interim: "bondField" },
  "parents-replay": { slug: "parents-vow", route: "/parents", section: "The guardian vow · You watch them discover who they are.", recipe: "inkGarden", maxLuma: 0.5, focus: "50% 30%", ready: true, interim: "cadetZayd" },
  "desert-ancestry": { slug: "legend-arabian", route: "/legend", section: "The Desert Ancestry · Before the crest of Marwar, there was the wind of Arabia.", recipe: "portraitArt", maxLuma: 1, focus: "66% 45%", ready: true, interim: "rearing", alt: "An Arabian stallion rearing" },
} satisfies Record<string, DitherSlot>;

export type DitherId = keyof typeof dither;

/**
 * The picture a quotation (or the Arabian panel) dithers, or null while it has none. `alt` describes the picture actually shown:
 * the delivered one's own description, or the interim's (so the Arabian panel never announces a breed it is not showing).
 */
export function ditherFor(id: string): { src: string; recipe: RecipeName; maxLuma: number; focus: string; alt: string } | null {
  const slot = (dither as Record<string, DitherSlot>)[id];
  if (!slot) return null;
  const src = slot.ready ? asset(`/images/backdrops/dither/${slot.slug}.webp`) : slot.interim ? mediaSrc(slot.interim) : null;
  const alt = (slot.ready ? slot.alt : slot.interim ? media[slot.interim].alt : undefined) ?? slot.section;
  return src ? { src, recipe: slot.recipe, maxLuma: slot.maxLuma, focus: slot.focus, alt } : null;
}

export type Scrim = "left" | "right" | "center" | "full";

export type PaintedSlot = {
  slug: string;
  route: string;
  section: string;
  /** The painting has been delivered (public/images/backdrops/<slug>.webp + .avif). */
  ready: boolean;
  focus: string;
  /** Where the darkness sits: "left"/"right" for text set on that side, "center" for centred text, "full" for text across the width. */
  scrim: Scrim;
  /** Pin the painting while a long section scrolls over it (not under reduced motion). */
  sticky?: boolean;
};

const p = (slug: string, route: string, section: string, scrim: Scrim, extra: Partial<PaintedSlot> = {}): PaintedSlot => ({
  slug,
  route,
  section,
  ready: true,
  focus: "70% 50%",
  scrim,
  ...extra,
});

/** Seventeen sections (no more than two painted in a row on any page; paper documents and UI-heavy sections are left as they are). */
export const painted = {
  "home-difference": p("home-difference", "/", "Why we exist · Not a recreational riding club. A character crucible.", "left"),
  "about-creed": p("about-creed", "/about", "The Sovereign Creed · Master yourself first. Then the horse.", "left"),
  "safety-doctrine": p("safety-doctrine", "/safety", "Cavalry shield doctrine · Safety is never the absence of challenge.", "left"),
  "legend-1193": p("legend-1193", "/legend", "1193 · Out of Kannauj, into the Thar.", "right", { focus: "30% 50%" }),
  "legend-1576": p("legend-1576", "/legend", "1576 · The horse that would not leave the field.", "right", { focus: "30% 50%" }),
  "legend-eight-hundred": p("legend-eight-hundred", "/legend", "Eight hundred years, handed to your child.", "left"),
  "why-crucible": p("why-crucible", "/why", "The Sovereign Crucible", "left", { sticky: true }),
  "why-train": p("why-train", "/why", "What we train for.", "left"),
  "tournaments-council": p("tournaments-council", "/tournaments", "The governing council · School Tent Pegging Council of India (STPCI)", "left"),
  "fleet-welfare": p("fleet-welfare", "/fleet", "Welfare · the six principles", "full"),
  "cadets-pathway": p("cadets-pathway", "/cadets", "From the school arena to the federation", "full"),
  "director-origin": p("director-origin", "/director", "The Director · origin", "left"),
  "stpci-pathway": p("stpci-pathway", "/stpci", "The federation pathway · From the school arena to the federation.", "left"),
  "app-pillars": p("app-pillars", "/app", "One record, three audiences.", "left"),
  "journal-vow": p("journal-vow", "/journal", "They called the black horse an omen. We call it a vow.", "center"),
  "story-pratap-afterword": p("story-pratap-afterword", "/story/pratap-chetak", "Pratap & Chetak · afterword", "left"),
  "story-lakshmibai-afterword": p("story-lakshmibai-afterword", "/story/rani-lakshmibai", "Rani Lakshmibai · afterword", "left"),
} satisfies Record<string, PaintedSlot>;

export type PaintedId = keyof typeof painted;

/** The painting behind a section, or null while it has not been delivered (the section then renders as before). */
export function paintedFor(id: PaintedId): { webp: string; avif: string; focus: string; scrim: Scrim; sticky: boolean } | null {
  const slot: PaintedSlot = painted[id];
  if (!slot.ready) return null;
  return {
    webp: asset(`/images/backdrops/${slot.slug}.webp`),
    avif: asset(`/images/backdrops/${slot.slug}.avif`),
    focus: slot.focus,
    scrim: slot.scrim,
    sticky: slot.sticky === true,
  };
}

/**
 * The aged-paper texture laid over the Chapter 06 chart (components/sections/chapters/TradeRouteMap.tsx). It carries no geography,
 * so the chart drawn in code stays exact; until it is delivered the chart sits on the site's parchment.
 */
const MAP_PAPER = "map-paper";
export const mapTexture = { slug: MAP_PAPER, ready: true, src: asset(`/images/backdrops/${MAP_PAPER}.webp`) };

/**
 * The painted relief map under the Chapter 06 chart (owner, 2 Dec 2026: "like the Alexander route map": teal sea, painted
 * mountains and desert). Text-free, painted in Gemini over docs/reference/maps/horse-roads-guide.png (the chart's exact
 * coastline), job chapters-horse-roads-relief. Until it is delivered (`ready: false`) the chart keeps its parchment look.
 */
const MAP_RELIEF = "horse-roads-relief";
export const mapRelief = {
  slug: MAP_RELIEF,
  ready: false,
  webp: asset(`/images/backdrops/${MAP_RELIEF}.webp`),
};

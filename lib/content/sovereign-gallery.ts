import scene from "@/public/gallery/scene.json";
import { asset } from "./asset";

/**
 * The Sovereign Gallery (owner, 1 Dec 2026): the owner's 51 artworks in one Panini-style royal equestrian gallery, explored by deep zoom.
 * The ninth homepage section (owner's override of the eight-section rule, 1 Dec 2026). How the painting is made:
 * docs/reference/sovereign-gallery.md. The canvas, tiles and hotspots are generated (scripts/gallery/); this file only shapes them.
 *
 * 2 Dec 2026: the room is still the TEMPORARY stand-in hall (scripts/gallery/standin-hall.py). When the AI-painted hall arrives, re-run
 * compose.py and tiles.mjs; nothing here changes.
 */

type Hotspot = {
  id: string;
  wall: string;
  quad: number[][];
  title: string;
  collection: string | null;
  zoom: string[];
};

export type GalleryWork = {
  id: string;
  title: string;
  collection: string;
  /** Canvas-normalised bounding box (0..1 across and down). */
  box: { x: number; y: number; w: number; h: number };
  /** Frontal works have a native flat the viewer lays over the master when zoomed in. */
  flat: string | null;
  next: string[];
  kind: "painting" | "object";
};

const COLLECTIONS: Record<string, string> = {
  "00_master": "The centrepiece",
  A_architecture: "Architecture",
  B_legends: "Legends",
  C_the_marwari: "The Marwari",
  D_the_instrument: "The instrument",
  E_the_academy: "The academy",
  F_assembly_assets: "The hall",
};

const hotspots = (scene as { canvas: number[]; hotspots: Hotspot[] }).hotspots;

export const galleryCanvas = { width: scene.canvas[0], height: scene.canvas[1] };

export const galleryWorks: GalleryWork[] = hotspots.map((h) => {
  const xs = h.quad.map((p) => p[0]);
  const ys = h.quad.map((p) => p[1]);
  const x = Math.min(...xs);
  const y = Math.min(...ys);
  const painting = !h.id.startsWith("F");
  return {
    id: h.id,
    title: h.title,
    collection: COLLECTIONS[h.collection ?? ""] ?? "The hall",
    box: { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y },
    flat: painting && h.wall === "back" ? asset(`/gallery/flats/${h.id}.webp`) : null,
    next: h.zoom ?? [],
    kind: painting ? "painting" : "object",
  };
});

/** The order the list shows the collections in. */
export const galleryCollections = ["The centrepiece", "Legends", "Architecture", "The Marwari", "The instrument", "The academy", "The hall"];

/** The manifest's example zoom chain, walked by the guided tour. */
export const galleryTour = ["00", "A01", "B01", "C02", "C04", "D07", "D01"];

export const sovereignGallery = {
  id: "sovereign-gallery",
  label: "The Sovereign Gallery",
  inscription: "Fifty-one works,",
  voice: "one hall.",
  lede: "Eight hundred years of horsemanship hung in one room: the legends, the Marwari, the science of the horse and the academy itself. Choose a work, or take the tour.",
  dzi: asset("/gallery/sovereign.dzi"),
  still: { webp: asset("/gallery/sovereign-still.webp"), avif: asset("/gallery/sovereign-still.avif") },
  alt: "A royal equestrian picture gallery: a wine-red hall hung with paintings of Rajput legends, Marwari horses, equine anatomy studies and academy scenes, a black horse sculpture on the floor, curtains and carved pillars framing the view.",
};

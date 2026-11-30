import type { HubSlug } from "./fleet";
import { hubPublicLine, hubs, network } from "./schools";

/**
 * Data for the satellite map in the Zones section of /schools (components/sections/schools/SatelliteZoneMap.tsx).
 * Nothing is invented here. Hub copy and planning figures come from `hubs` in schools.ts; the ten circuits and their corridors from
 * `network` (founder's Chapter 13 directive, 29 Nov 2026). Each circuit marker sits on its primary city's published centre; the
 * Hyderabad corridor markers mark a neighbourhood, within about a kilometre, not a surveyed parcel, and no hub has a site yet.
 * Zone boundaries are deliberately absent: the project has no surveyed boundary for any zone, so none is drawn. The animated ring
 * around a marker is a marker halo, not a boundary.
 */

export type HubId = "01A" | "01B";

/** [longitude, latitude] of the neighbourhood the corridor is proposed for. 01B sits between Begumpet, Jubilee Hills and Gachibowli. */
export const hubCoordinates: Record<HubSlug, { id: HubId; lonLat: [number, number]; bearing: number }> = {
  "zone-01a-financial-district": { id: "01A", lonLat: [78.3568, 17.3912], bearing: -28 },
  "zone-01b-begumpet": { id: "01B", lonLat: [78.407, 17.4305], bearing: -12 },
};

/** The order the tour visits the Hyderabad corridors in: south-west to north-east. */
export const tourOrder: HubId[] = ["01A", "01B"];

/** The primary city of each circuit (published city centres), and how to say where it is. */
const zoneCities: Record<string, { label: string; lonLat: [number, number]; location: string }> = {
  "01": { label: "Hyderabad", lonLat: [78.4867, 17.385], location: "Hyderabad, Telangana" },
  "02": { label: "New Delhi", lonLat: [77.209, 28.6139], location: "New Delhi, National Capital Region" },
  "03": { label: "Jaipur", lonLat: [75.7873, 26.9124], location: "Jaipur, Rajasthan" },
  "04": { label: "Mumbai", lonLat: [72.8777, 19.076], location: "Mumbai, Maharashtra" },
  "05": { label: "Bengaluru", lonLat: [77.5946, 12.9716], location: "Bengaluru, Karnataka" },
  "06": { label: "Chennai", lonLat: [80.2707, 13.0827], location: "Chennai, Tamil Nadu" },
  "07": { label: "Kochi", lonLat: [76.2673, 9.9312], location: "Kochi, Kerala" },
  "08": { label: "Dehradun", lonLat: [78.0322, 30.3165], location: "Dehradun, Uttarakhand" },
  "09": { label: "Indore", lonLat: [75.8577, 22.7196], location: "Indore, Madhya Pradesh" },
  "10": { label: "Kolkata", lonLat: [88.3639, 22.5726], location: "Kolkata, West Bengal" },
};

/** Zone 01C is in Andhra Pradesh, not Hyderabad: its own marker at Vijayawada (a planned corridor, no hub page). */
const VIJAYAWADA: [number, number] = [80.648, 16.5062];

export type SatellitePlace = {
  id: string;
  kind: "hub" | "circuit" | "heritage";
  label: string;
  lonLat: [number, number];
  eyebrow: string;
  title: string;
  location: string;
  /** What this marker is, and that it is not an operating campus or an agreement. */
  status: string;
  body: string;
  facts: { k: string; v: string }[];
  link?: { label: string; href: string };
  hubId?: HubId;
  /** Put the pill on the left of the marker where neighbours crowd the right (Hyderabad beside Vijayawada, Bengaluru beside Chennai, Marwar beside Jaipur). */
  labelSide?: "left";
  /** Phones only: the pill hides (the pin and its card stay), as heritage pills do, where the national view is too tight for it. */
  labelHideNarrow?: boolean;
  /** Phones only: a left pill goes back to the right (Hyderabad, once 01C's pill is hidden). */
  labelNarrowRight?: boolean;
};

export const hubPlaces: SatellitePlace[] = hubs.map((h) => {
  const c = hubCoordinates[h.slug];
  return {
    id: `hub-${c.id}`,
    kind: "hub",
    label: `${c.id} ${h.area}`,
    lonLat: c.lonLat,
    eyebrow: `Zone ${c.id} · 6-stall base`,
    title: h.name.replace(/^Zone \w+ · /, ""),
    location: `${h.area}, Hyderabad`,<<<<<<< claude/practical-curie-sbo0ds
    // Chapter 16 directive (30 Nov 2026): the public line, not the commercial lifecycle ("Proposed · not contracted").
    status: hubPublicLine,
    status: `Planned corridor · not a campus · ${hubStatusLabel[h.status]}`, main
    body: h.note,
    facts: [
      { k: "Stallions", v: `${h.stallions} (planning figure)` },
      { k: "Cadets", v: `${h.cadets} (planning figure)` },
      { k: "Marker", v: `${c.lonLat[1].toFixed(4)}° N, ${c.lonLat[0].toFixed(4)}° E · area, not a site` },
    ],
    link: { label: "Open the hub page", href: `/schools/${h.slug}` },
    hubId: c.id,
  };
});

const PLANNED = "Planned corridor · not a campus";

const circuitPlaces: SatellitePlace[] = network.map((zone) => {
  const city = zoneCities[zone.code];
  if (!city) throw new Error(`satellite-map: no city for circuit ${zone.code}`);
  return {
    id: `circuit-${zone.code}`,
    kind: "circuit",
    label: `${zone.code} ${city.label}`,
    lonLat: city.lonLat,
    eyebrow: `Circuit ${zone.code} · ${zone.cities}`,
    title: zone.name,
    location: city.location,
    status: PLANNED,
    body:
      zone.code === "01"
        ? "The first circuit, and the one with a plan on paper: two proposed corridors in Hyderabad (sample planning figures, not operating campuses) and the Vijayawada–Amaravati corridor."
        : `Target corridors for prospective partner campuses across ${zone.cities}. No school is named and none is signed.`,
    facts: zone.subzones.map((s) => ({ k: s.code, v: s.name })),
    link: zone.code === "01" ? { label: "See the Hyderabad corridors", href: "#hubs" } : undefined,
    labelSide: zone.code === "01" || zone.code === "05" ? "left" : undefined,
    labelNarrowRight: zone.code === "01" || undefined,
  };
});

const zone01c = network[0].subzones.find((s) => s.code === "01C")!;
const vijayawadaPlace: SatellitePlace = {
  id: "circuit-01C",
  kind: "circuit",
  label: "01C Vijayawada",
  labelHideNarrow: true,
  lonLat: VIJAYAWADA,
  eyebrow: "Zone 01C · Andhra Pradesh",
  title: zone01c.name.replace(/ \(Andhra Pradesh\)$/, ""),
  location: "Vijayawada–Amaravati, Andhra Pradesh",
  status: PLANNED,
  body: "The Telangana & Andhra Pradesh Circuit's third corridor, across the Krishna from the Hyderabad pair.",
  facts: [{ k: "Circuit", v: network[0].name }],
};

/** Where the Marwari comes from (the one heritage place on the satellite map; Jaipur is now a circuit of its own). */
const marwarPlace: SatellitePlace = {
  id: "heritage-marwar",
  kind: "heritage",
  label: "Marwar",
  lonLat: [73.0243, 26.2389],
  eyebrow: "Heritage · where the Marwari comes from",
  title: "Marwar, Rajasthan",
  location: "Around Jodhpur, western Rajasthan",
  status: "Heritage · not an academy site",
  body: "The homeland of the Marwari, the breed the academy is built around.",
  labelSide: "left",
  facts: [
    { k: "Origin", v: "Marwar, Rajasthan, India" },
    { k: "Registry", v: "Marwari Horse Society; government-authorised registration since 2009" },
  ],
};

/** The ten circuits, the Vijayawada corridor and Marwar: the India view. */
export const nationalPlaces: SatellitePlace[] = [...circuitPlaces, vijayawadaPlace, marwarPlace];

export const allPlaces: SatellitePlace[] = [...hubPlaces, ...nationalPlaces];

/**
 * Camera presets. The India view frames the whole country, Ladakh to Kerala and Gujarat to the North-East (founder's Chapter 13
 * directive: "All India / Reset view" must frame "the entire Indian subcontinent", not cut its top off; the wide maxBounds in
 * SatelliteZoneMap make that possible at every screen shape). The Hyderabad view frames the two corridors.
 */
export const views = {
  india: { bounds: [[68.0, 6.5], [97.4, 35.6]] as [[number, number], [number, number]] },
  hyderabad: { bounds: [[78.3, 17.35], [78.48, 17.47]] as [[number, number], [number, number]] },
};

export const satelliteCopy = {
  region: "Satellite map of Hyderabad and India with two proposed Hyderabad corridors, ten planned circuits and the Marwari's homeland",
  views: { hyderabad: "Hyderabad", india: "All India" },
  tour: "Replay tour",
  stopTour: "Stop tour",
  reset: "Reset view",
  fullScreen: "Full screen",
  exitFull: "Exit full screen",
  close: "Close",
  hint: "Ctrl or ⌘ + scroll to zoom · drag to move. On a phone, use two fingers.",
  noKey: "The satellite view is switched off until a MapTiler key is set.",
  noGl: "The satellite view needs WebGL, which this device or browser has switched off. The same corridors are listed beside it.",
  loadFail: "The satellite imagery could not be loaded just now. The same corridors are listed beside it.",
  sources:
    "Imagery and labels: MapTiler Hybrid, with satellite and OpenStreetMap data. Marker positions are neighbourhood-level and the borders drawn are the provider's, not an authority on boundaries.",
};

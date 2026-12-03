import type { HubSlug } from "./fleet";
import type { MediaKey } from "./media";

/**
 * Reel 10 · The Citadel (school boards). Blueprint R10, revised per the
 * Pan-India Regional Architecture Directive. Funding model corrected by the owner on 16 Nov 2026:
 * the SCHOOL finances, builds and provides the arena and its infrastructure; BSAH provides the equestrian programme,
 * training expertise, operational guidance and programme management under the partnership agreement; the commercial terms are gated (below).
 * 29 Nov 2026 (founder's launch directive): the exact revenue-share slabs, the host-school vs BSAH obligations and the yield calculator are
 * kept out of the public pages; they live in `boardBrief` in ./board-terms.ts (server only), shown only inside the gated School Board & Partnership Brief (/schools/access).
 * No claims of signed contracts with named schools anywhere in this file.
 */

export type TierId = "standard" | "signature" | "royal";

export type Tier = {
  id: TierId;
  name: string;
  stables: number;
  acres: string;
  cadets: string;
  capexLakh: number;
  capexLabel: string;
  includes: string[];
};

/** Indicative cost of the arena and stalls the school allocates, to BSAH's specification (not BSAH's investment). */
export const tiers: Tier[] = [
  { id: "standard", name: "Standard Hub", stables: 4, acres: "0.5 acre", cadets: "100–150", capexLakh: 8.2, capexLabel: "₹8.20 L", includes: ["4 stables", "Sand arena", "Fencing", "Tack room"] },
  { id: "signature", name: "Signature Hub", stables: 8, acres: "1 acre", cadets: "200–300", capexLakh: 15, capexLabel: "₹15.00 L", includes: ["8 stables", "Full arena", "AC lounge", "Floodlights"] },
  { id: "royal", name: "Royal Pavilion", stables: 12, acres: "1.5+ acres", cadets: "300+", capexLakh: 25, capexLabel: "₹25.00 L+", includes: ["12 stables", "Cavalry arena", "VIP deck", "STPCI host venue"] },
];

/** "The Partnership Model" (founder's Chapter 13 directive, 29 Nov 2026), verbatim. The commercial terms stay behind the Board Access Code. */
export const partnership = {
  inscription: "The Partnership Model",
  voice: "Your campus builds the arena. BSAH commands the standard.",
};

export const model = [
  { n: "01", title: "The School Builds to Spec", line: "Your institution provides the demarcated campus footprint and builds the riding arena and 6-stall block to BSAH’s safety and civil specification." },
  { n: "02", title: "BSAH Runs the Programme", line: "Ex-cavalry instructors, certified school-master horses, daily veterinary care, tack, safety gear, and STPCI/EFI curriculum delivery." },
  { n: "03", title: "Gated Commercial Terms", line: "Institutional revenue-share slabs and campus yield projections are unlocked strictly inside the School Board & Partnership Brief via your school’s Board Access Code." },
];

export const seals = [
  { title: "STPCI hosting rights", line: "Your arena on the national circuit." },
  { title: "EFI junior pathway", line: "Cadets registered with the federation." },
  { title: "Press & national coverage", line: "Tournament days bring the cameras." },
  { title: "Governor's Cup venue", line: "Partner arenas host the circuit finals." },
];

/**
 * The Sovereign Council cards (seat-holders' portraits). ARCHIVED, not deleted (owner, 29 Nov 2026): hidden from the live site while
 * the seats are being confirmed. To reactivate once the delegates formally onboard, set `visible: true`; the component
 * (components/sections/schools/SovereignCouncil.tsx) and its data are unchanged.
 */
export const council = { visible: false };

/**
 * The Standard 6-Stall Citadel (founder's Chapter 13 directive, part 03, 29 Nov 2026): the one blueprint every partner school starts
 * from, replacing the three pavilion tiers on the public page. Copy verbatim; the civil estimate line is the owner's adjusted middle
 * ground (~₹8.5–11.5 L), not the higher figure in the directive.
 */
export const sixStall = {
  inscription: "The Standard 6-Stall Citadel",
  voice: "Built to Fit Your Campus. Engineered for Discipline.",
  intro:
    "Every partner school begins with BSAH’s proven 6-Stall Foundation Blueprint—compact enough to sit seamlessly alongside existing school sports fields (~7,500 – 9,000 sq. ft. / ~0.18 – 0.21 acres total footprint), yet engineered to ex-cavalry safety and equine welfare standards for 60 to 100 active cadets.",
  options: [
    {
      id: "square",
      label: "Option A",
      title: "The 60 ft × 60 ft Square Schooling Arena",
      area: "3,600 sq. ft.",
      sub: "Precision Lines & Formation Control",
      quote: "Where straight lines teach straight posture.",
      body: "Designed for structured school campuses with rectangular plots, the 60 ft × 60 ft square arena gives cadets clear corner geometry, transitions, and disciplined squad drills. Built on a 6-inch compacted gravel sub-base with geotextile drainage, a 4-inch washed river/silica sand cushion, and a 4.5-ft smooth safety perimeter rail.",
    },
    {
      id: "round",
      label: "Option B",
      title: "The 60 ft Circular Round Pen",
      area: "~2,827 sq. ft.",
      sub: "Continuous Rhythm & Corner-Free Balance",
      quote: "No corners to hide in—just pure balance, rhythm, and trust.",
      body: "Ideal for tighter urban school footprints, the 60 ft diameter circular arena creates a natural, flowing arc that supports young riders’ seat stability, lunge-line progression, and calm equine focus. Engineered with the same multi-layer cushioned sand footing, smooth rounded timber/steel perimeter wall, and floodlit evening readiness.",
    },
  ],
  infrastructureTitle: "Essential Stable & Support Infrastructure Included in the 6-Stall Base",
  infrastructure: [
    { title: "6 Ventilated Loose Boxes (12 ft × 12 ft each) + 8-ft Shaded Front Corridor", body: "Non-slip flooring, insulated heat-reflective roofing, swivel feed mangers, and automatic waterers." },
    { title: "Lockable Tack Room (10 ft × 12 ft)", body: "Moisture-protected storage for saddles, bridles, ASTM/SEI helmets, and safety vests." },
    { title: "Raised-Plinth Feed & Bedding Store (10 ft × 12 ft)", body: "Rodent-proof dry storage on an 18-inch raised plinth." },
    { title: "Staff / Syce Room & Washroom (12 ft × 14 ft) + Equine Wash Bay", body: "On-duty groom quarters, attached washroom, drainage soak-pit, and 4 LED arena floodlights." },
  ],
  estimate: {
    title: "Indicative Baseline Civil & Arena Setup",
    figure: "~₹8.5 Lakhs – ₹11.5 Lakhs",
    note: "indicative, site-dependent estimate based on local soil conditions and existing school boundary/water infrastructure; bespoke spectator pavilions, covered arenas, or expanded stable wings are tailored during on-campus leadership visits",
  },
} as const;

/** The 6-stall base as a plan record (the gated campus plan and the MOU's clause 1 use it). */
export const sixStallBase: Tier = {
  id: "standard",
  name: "Standard 6-Stall Citadel",
  stables: 6,
  acres: "0.18–0.21 acre",
  cadets: "60–100",
  capexLakh: 8.5,
  capexLabel: "~₹8.5 Lakhs – ₹11.5 Lakhs",
  includes: ["6 loose boxes", "a 60 ft square arena or round pen", "tack room", "feed store", "syce room and wash bay", "4 LED floodlights"],
};

/* ------------------------------------------------------- Pan-India network */

export type Zone = {
  code: string;
  name: string;
  /** The zone's primary cities (owner's table). */
  cities: string;
  subzones: { code: string; name: string }[];
};

/**
 * The Sovereign Pan-India Regional Hub Network: target corridors, not signed partners, and never named schools.
 * 29 Nov 2026 (founder's Chapter 13 directive): ten separate regional circuits (Kolkata no longer lumped with Central India; South
 * India split into its true regional belts), with the directive's corridor names verbatim.
 */
export const network: Zone[] = [
  {
    code: "01", name: "Telangana & Andhra Pradesh Circuit", cities: "Hyderabad & Vijayawada",
    subzones: [
      { code: "01A", name: "Financial District & Narsingi Corridor (Hyderabad)" },
      { code: "01B", name: "Begumpet, Jubilee Hills & Gachibowli Academic Axis (Hyderabad)" },
      { code: "01C", name: "Vijayawada–Amaravati Educational Corridor (Andhra Pradesh)" },
    ],
  },
  {
    code: "02", name: "National Capital Region Circuit", cities: "New Delhi, Gurugram & Noida",
    subzones: [
      { code: "02A", name: "Golf Course Road & Cyber City Belt (Gurugram)" },
      { code: "02B", name: "Noida Expressway & Knowledge Park Axis (Greater Noida)" },
      { code: "02C", name: "Chanakyapuri & Lutyens’ Institutional Zone (New Delhi)" },
    ],
  },
  {
    code: "03", name: "Rajasthan Royal Heritage & Boarding Circuit", cities: "Jaipur, Jodhpur & Ajmer",
    subzones: [
      { code: "03A", name: "Ajmer Road, Vaishali Nagar & Sitapura School Belt (Jaipur)" },
      { code: "03B", name: "Jodhpur Heritage & Residential Boarding Corridor (Jodhpur)" },
      { code: "03C", name: "Ajmer–Pushkar Legacy Boarding Axis (Rajasthan)" },
    ],
  },
  {
    code: "04", name: "Maharashtra & Western India Circuit", cities: "Mumbai & Pune",
    subzones: [
      { code: "04A", name: "Bandra–Kurla Complex & South Mumbai Hub (Mumbai)" },
      { code: "04B", name: "Baner–Wakad & Pimpri–Chinchwad Academic Axis (Pune)" },
      { code: "04C", name: "Koregaon Park, Undri & Panchgani Boarding Belt (Pune / Satara)" },
    ],
  },
  {
    code: "05", name: "Karnataka Metropolitan Circuit", cities: "Bengaluru",
    subzones: [
      { code: "05A", name: "Whitefield & Sarjapur Innovation Belt (Bengaluru)" },
      { code: "05B", name: "Hebbal, Yelahanka & Devanahalli North Corridor (Bengaluru)" },
      { code: "05C", name: "Electronic City & Kanakapura Residential School Axis (Bengaluru)" },
    ],
  },
  {
    code: "06", name: "Tamil Nadu Coastal & Institutional Circuit", cities: "Chennai",
    subzones: [
      { code: "06A", name: "Old Mahabalipuram Road (OMR) & ECR School Belt (Chennai)" },
      { code: "06B", name: "Adyar, Boat Club & Anna Nagar Institutional Zone (Chennai)" },
    ],
  },
  {
    code: "07", name: "Kerala Heritage & Campus Circuit", cities: "Kochi & Thiruvananthapuram",
    subzones: [
      { code: "07A", name: "Kakkanad & Edappally Academic Corridor (Kochi)" },
      { code: "07B", name: "Kowdiar & Kazhakkoottam Campus Belt (Thiruvananthapuram)" },
    ],
  },
  {
    code: "08", name: "Northern Foothills & Boarding Circuit", cities: "Dehradun, Mussoorie & Shimla",
    subzones: [
      { code: "08A", name: "Doon Valley & Mussoorie Foothills Boarding Belt (Dehradun)" },
      { code: "08B", name: "Shimla Hills & Solan Ridge Residential Circuit (Himachal Pradesh)" },
    ],
  },
  {
    code: "09", name: "Central India Educational Circuit", cities: "Indore & Bhopal",
    subzones: [
      { code: "09A", name: "Vijay Nagar & Nipania Academic Corridor (Indore)" },
      { code: "09B", name: "Arera Colony & Kolar Road Campus Belt (Bhopal)" },
    ],
  },
  {
    code: "10", name: "Eastern India Institutional Circuit", cities: "Kolkata",
    subzones: [
      { code: "10A", name: "Alipore & Ballygunge Heritage School Zone (Kolkata)" },
      { code: "10B", name: "Salt Lake & New Town Academic Axis (Kolkata)" },
    ],
  },
];

/** Benchmark copy for the Pan-India section (Pan-India Directive §3). */
export const benchmark = {
  lines: [
    "Equestrian excellence has historically been the sole privilege of select, century-old heritage academies.",
    "BSAH democratizes and elevates this sovereign infrastructure: ex-cavalry managed programmes on school-built arenas, STPCI-sanctioned national competition and long-term school partnerships, brought directly to prospective premier campuses across India's leading educational corridors.",
  ],
};

/** Commercial lifecycle (Architecture Blueprint L7). No hub is shown as contracted or active without evidence. */
export type HubStatus = "prospect" | "pipeline" | "contracted" | "active" | "paused" | "closed";
export const hubStatusLabel: Record<HubStatus, string> = {
  prospect: "Proposed · not contracted",
  pipeline: "In pipeline",
  contracted: "Contracted",
  active: "Active",
  paused: "Paused",
  closed: "Closed",
};

/**
 * The public line under a Zone 01 hub (Chapter 16 directive, 30 Nov 2026): the planning status in words for parents and principals.
 * The commercial lifecycle (`hubStatusLabel`) stays for the back office and is not shown on the public hub cards or map.
 */
export const hubPublicLine = "Target Academic Corridor · Partner School Hubs Forming";

export type Hub = {
  slug: HubSlug;
  status: HubStatus;
  name: string;
  short: string;
  area: string;
  tier: TierId;
  stallions: number;
  cadets: number;
  image: MediaKey;
  note: string;
  /** Map position in % of the Hyderabad sketch map. */
  pin: { x: number; y: number };
  batches: { name: string; time: string; days: string }[];
};

/**
 * Zone 01's Hyderabad corridors (SAMPLE planning figures, not operating campuses). Identified by zone codename, never by school name.
 * 29 Nov 2026 (Chapter 13 directive): 01C is now the Vijayawada–Amaravati corridor in Andhra Pradesh (a map pin, no page), so the
 * former 01C Gachibowli page folded into 01B (Begumpet, Jubilee Hills & Gachibowli); its old address redirects there (next.config.mjs).
 */
export const hubs: Hub[] = [
  {
    slug: "zone-01a-financial-district", status: "prospect", name: "Zone 01A · Financial District & Narsingi Corridor", short: "Zone 01A · Narsingi", area: "Financial District", tier: "standard",
    stallions: 6, cadets: 100, image: "schoolAerial", note: "Proposed flagship corridor and candidate host venue for the Sovereign Governor's Cup (subject to STPCI confirmation).",
    pin: { x: 58, y: 66 },
    batches: [
      { name: "Dawn Patrol", time: "06:15 AM–07:00 AM", days: "Mon · Wed · Fri" },
      { name: "Twilight Batch", time: "03:45 PM–04:30 PM", days: "Tue · Thu · Fri" },
      { name: "Weekend Circuit", time: "06:30 AM–09:30 AM · 04:00 PM–06:30 PM", days: "Sat & Sun" },
    ],
  },
  {
    slug: "zone-01b-begumpet", status: "prospect", name: "Zone 01B · Begumpet, Jubilee Hills & Gachibowli Academic Axis", short: "Zone 01B · Jubilee Hills", area: "Jubilee Hills", tier: "standard",
    stallions: 6, cadets: 100, image: "hubStandard", note: "Proposed corridor across Begumpet, Jubilee Hills and Gachibowli; candidate host for the Junior Lancers Invitational.",
    pin: { x: 54, y: 32 },
    batches: [
      { name: "Dawn Patrol", time: "06:15 AM–07:00 AM", days: "Daily" },
      { name: "Twilight Batch", time: "03:45 PM–04:30 PM", days: "Mon–Fri" },
      { name: "Sunset Command", time: "04:45 PM–05:30 PM", days: "Mon–Thu" },
    ],
  },
];

export const tierById = (id: TierId) => tiers.find((t) => t.id === id)!;
export const hubBySlug = (slug: string) => hubs.find((h) => h.slug === slug);

// The School Board & Partnership Brief's terms live in ./board-terms.ts (server only): this module is imported by public client
// components, so anything here ships to every visitor.

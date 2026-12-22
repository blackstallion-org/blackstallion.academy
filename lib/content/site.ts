import { LEGAL_DRAFTS_PUBLISHED } from "./legal-status";
import { CUSTODIANS_PUBLISHED, CUSTODIANS_ROUTE } from "./custodians-status";
import type { MediaKey } from "./media";

/**
 * Site-wide structure: the eighteen chapters in three acts, navigation and the entity block.
 * Since 29 Nov 2026: the owner's "3-Act Navigation & Chapters Drawer Architecture Directive" (docs/CHAPTERS_DIRECTIVE_CHECKLIST.md).
 */

export type Act = "legend" | "citadel" | "ledger";

export const acts: Record<Act, { numeral: string; name: string; zone: string; feeling: string }> = {
  legend: { numeral: "I", name: "The Lineage & The Horse", zone: "Heritage, Equine Biology & Classical Craft", feeling: "Awe" },
  citadel: { numeral: "II", name: "The Cadet & The Arena", zone: "Curriculum, Telemetry, Safety & Competitions", feeling: "Trust" },
  ledger: { numeral: "III", name: "The Citadel & Command", zone: "Infrastructure, Fleet, Leadership & School Partnerships", feeling: "Decision" },
};

export type Reel = {
  n: number;
  href: string;
  act: Act;
  title: string;
  inscription: string;
  voice: string;
  blurb: string;
  image: MediaKey;
  /** A pill beside the title in the Chapters drawer (3D MODEL, 3D POSE, BOARD BRIEF). */
  badge?: string;
};

/**
 * The eighteen chapters, six per act (owner's directive, 29 Nov 2026: "24 raw items → 18 clean chapters"). Pages that were
 * merged into a chapter keep their content and their address; they are listed in `subpages` and carry their chapter's number.
 */
export const reels: Reel[] = [
  // Act I · The Lineage & The Horse
  { n: 1, href: "/legend", act: "legend", title: "The Marwari", inscription: "The land", voice: "of death.", blurb: "The Marwari Desert Journey film and the living story of Marwar's indigenous warhorse lineage.", image: "duneSilhouette" },
  { n: 2, href: "/anatomy", act: "legend", title: "The Instrument", inscription: "The", voice: "instrument.", blurb: "Equine biology, sensory awareness, and why classical horsemanship relies on calm communication rather than force.", image: "anatomyProfile" },
  { n: 3, href: "/statue", act: "legend", title: "The 3D Monument", inscription: "Cast in bronze.", voice: "Built to endure.", blurb: "The academy's bronze in 3D, and the seven-point Marwari conformation and horsemanship study.", image: "curriculumHeroStatue", badge: "3D Model" },
  { n: 4, href: "/journal", act: "legend", title: "The Traditional Lore", inscription: "The traditional", voice: "lore.", blurb: "The Shalihotra heritage, the curling ears, trust and release, arena stillness, and the bards' eight pillars.", image: "journalReins" },
  { n: 5, href: "/icons-of-valour", act: "legend", title: "Icons of Valour", inscription: "Icons", voice: "of valour.", blurb: "Pratap & Chetak, Rani Lakshmibai, and Alexander & Bucephalus: legendary warhorses and their riders.", image: "bgCharge" },
  { n: 6, href: "/horses-of-india-and-the-world", act: "legend", title: "Horses of India & The World", inscription: "Eight centuries.", voice: "One lineage.", blurb: "India's indigenous cavalry breeds beside the classical equestrian traditions of the world.", image: "duneSilhouette" },
  // Act II · The Cadet & The Arena
  { n: 7, href: "/why", act: "citadel", title: "Crisis & Cure", inscription: "Digital fragility", voice: "is a choice.", blurb: "Screen fragility against equestrian composure, breath regulation and posture.", image: "whyCure" },
  { n: 8, href: "/curriculum", act: "citadel", title: "The Matrix", inscription: "Four ranks.", voice: "Fifteen pillars.", blurb: "The 4-rank syllabus (Squire → Outrider → Cavalier → Sovereign Cadet) and the 15-pillar character scorecard.", image: "currLedger" },
  { n: 9, href: "/motion-lab", act: "citadel", title: "Motion Lab", inscription: "Motion", voice: "lab.", blurb: "Rider biomechanics, the Ear–Shoulder–Hip–Heel plumb line, and posture telemetry.", image: "scienceRider", badge: "3D Pose" },
  { n: 10, href: "/safety", act: "citadel", title: "The Shield", inscription: "Safety", voice: "before speed.", blurb: "The safety SOP, ASTM/SEI-certified gear, school-master mounts, ex-cavalry supervision and 4-tier institutional insurance.", image: "safetyKit" },
  { n: 11, href: "/parents", act: "citadel", title: "The Guardian", inscription: "The guardian", voice: "sees every stride.", blurb: "The Sovereign Parent Portal, session logs, the 32-page passport and the ₹5,000 Welcome Kit.", image: "parentsRail" },
  { n: 12, href: "/cadets", act: "citadel", title: "The Hall of Valour", inscription: "The hall", voice: "of valour.", blurb: "Intra-school mounted meets, varsity colours, and the STPCI and EFI interscholastic pathway.", image: "cadetZayd" },
  // Act III · The Citadel & Command
  { n: 13, href: "/schools", act: "ledger", title: "The Citadel", inscription: "Your campus", voice: "becomes a citadel.", blurb: "The Partnership Model, the Standard 6-Stall Citadel (a 60 ft square arena or round pen, stalls, tack and feed rooms) and the ten-circuit Pan-India map.", image: "schoolAerial" },
  { n: 14, href: "/fleet", act: "ledger", title: "The Studbook", inscription: "Twenty-one", voice: "stallions.", blurb: "The 21-stallion registry, school-master profiles, daily workload caps and veterinary standards.", image: "bgStable" },
  { n: 15, href: "/director", act: "ledger", title: "The Director", inscription: "The", voice: "director.", blurb: "The Founder & Executive Chairman's mandate and the academy's ex-cavalry instructional leadership.", image: "contactGate" },
  { n: 16, href: "/tournaments", act: "ledger", title: "The Circuit", inscription: "Lances down.", voice: "Zones on the circuit.", blurb: "Metropolitan school hubs, Inaugural Assembly Showcases and Summer Leadership Bootcamps.", image: "bgCharge" },
  { n: 17, href: "/sovereign-ledger", act: "ledger", title: "The Sovereign Ledger", inscription: "The sovereign", voice: "ledger.", blurb: "The roll of honour and the School Board & Partnership Brief: the commercial terms and the yield calculator, opened with a board access code.", image: "bgPassport", badge: "Board Brief" },
  { n: 18, href: "/contact", act: "ledger", title: "The Gate & Command", inscription: "The arena", voice: "is open.", blurb: "Enrolment for parents and cadets, the partnership desk for principals, and the Command Terminal.", image: "contactGate" },
];

/** Kept for older callers: every numbered page is now a chapter (Motion Lab is chapter 09). */
export const tools: { n: number; href: string; act: Act; title: string; badge?: string }[] = [];

/**
 * Pages merged into a chapter (29 Nov 2026). They keep their own address and content; their marks show the chapter they
 * belong to, and they appear in the subject menus under their own titles, never with a number.
 */
export const subpages: { href: string; title: string; chapter: string }[] = [
  { href: "/history/marwar", title: "Marwar Heritage", chapter: "/legend" },
  // 18 Dec 2026 (chairman's Master Update Document): the modern preservation of the Marwari and its custodians. Listed only once
  // the owner has answered the fact-check (lib/content/custodians-status.ts).
  ...(CUSTODIANS_PUBLISHED ? [{ href: CUSTODIANS_ROUTE, title: "Custodians of the Line", chapter: "/legend" }] : []),
  { href: "/story/pratap-chetak", title: "Pratap & Chetak", chapter: "/icons-of-valour" },
  { href: "/story/rani-lakshmibai", title: "Rani Lakshmibai", chapter: "/icons-of-valour" },
  { href: "/story/alexander-bucephalus", title: "Alexander & Bucephalus", chapter: "/icons-of-valour" },
  { href: "/history/india", title: "Horses of India", chapter: "/horses-of-india-and-the-world" },
  { href: "/history/world", title: "Horses of the World", chapter: "/horses-of-india-and-the-world" },
  // 1 Dec 2026 (owner): the Pushkar Fair, a Rajasthani miniature page opened from the India scroll's tenth scene.
  { href: "/history/pushkar", title: "The Pushkar Fair", chapter: "/horses-of-india-and-the-world" },
  { href: "/science", title: "What the Saddle Does", chapter: "/curriculum" },
  // 29 Nov 2026 (founder's launch directive, part 03): the Sovereign App & Portal showcase, in The Guardian's chapter.
  { href: "/app", title: "The Sovereign App", chapter: "/parents" },
  // Act II directive (29 Nov 2026): the council's own page, opened by the STPCI crest; part of Chapter 16 · The Circuit.
  { href: "/stpci", title: "The Council · STPCI", chapter: "/tournaments" },
  { href: "/command", title: "The Command Terminal", chapter: "/contact" },
  { href: "/verify", title: "The Seal · Verify a Passport", chapter: "/contact" },
];

/** One row of the Chapters drawer. */
export type IndexEntry = { href: string; title: string; n: number; badge?: string };

/** The Chapters drawer, act by act: six chapters each, in number order. */
export function indexFor(act: Act): IndexEntry[] {
  return reels
    .filter((p) => p.act === act)
    .sort((a, b) => a.n - b.n)
    .map((p) => ({ href: p.href, title: p.title, n: p.n, badge: p.badge }));
}

/** The menu numbers the reels and the working pages together, so the count is both. */
export const TOTAL_REELS = reels.length + tools.length;

export function reelFor(pathname: string): Reel | undefined {
  if (pathname === "/lithos") return reels.find((r) => r.href === "/statue");
  const sub = subpages.find((p) => pathname === p.href || pathname.startsWith(`${p.href}/`));
  if (sub) return reels.find((r) => r.href === sub.chapter);
  return reels.find((r) => pathname === r.href || pathname.startsWith(`${r.href}/`));
}

/** The chapter after this one: by chapter number, or by any address in a chapter (a page or one of its sub-pages). */
export function nextReel(at: number | string): Reel {
  const n = typeof at === "number" ? at : chapterOf(at).n;
  const i = reels.findIndex((r) => r.n === n);
  return reels[(i + 1) % reels.length];
}

/**
 * Chapters as groups of pages (the shape PR #28 introduced, kept for its callers): each chapter's own page first, then its
 * merged sub-pages. Derived from `reels` and `subpages`, so there is still one source.
 */
export type Chapter = { n: number; act: Act; title: string; pages: string[] };

export const chapters: Chapter[] = reels.map((r) => ({
  n: r.n,
  act: r.act,
  title: r.title,
  pages: [r.href, ...subpages.filter((s) => s.chapter === r.href).map((s) => s.href)],
}));

export const TOTAL_CHAPTERS = chapters.length;

/** The chapter a page or sub-page belongs to. */
export function chapterOf(href: string): Chapter {
  const c = chapters.find((x) => x.pages.includes(href === "/lithos" ? "/statue" : href));
  if (!c) throw new Error(`${href} belongs to no chapter`);
  return c;
}

/** "Chapter 01 · Act I · The Lineage & The Horse", derived, so a moved page never shows a stale label. */
export function chapterLabel(href: string): string {
  const c = chapterOf(href);
  return `Chapter ${String(c.n).padStart(2, "0")} · Act ${acts[c.act].numeral} · ${acts[c.act].name}`;
}

/** The chapter of an address, if it is (or is below) one of the chapters' pages. */
export function chapterFor(pathname: string): Chapter | undefined {
  const p = pathname === "/lithos" ? "/statue" : pathname;
  return chapters.find((c) => c.pages.some((h) => p === h || p.startsWith(`${h}/`)));
}

export function reelByHref(href: string): Reel {
  const r = reels.find((x) => x.href === href);
  if (!r) throw new Error(`Unknown reel ${href}`);
  return r;
}

/** A page's chapter number, looked up by address, so no page ever types its own number (17 Nov 2026). A sub-page returns its chapter's. */
export function reelNo(href: string): number {
  const sub = subpages.find((p) => p.href === href);
  const page = [...reels, ...tools].find((p) => p.href === (sub ? sub.chapter : href));
  if (!page) throw new Error(`Unknown numbered page ${href}`);
  return page.n;
}

/** A numbered page (a reel or a working page): the one number and the one title every menu shows for it. */
export type NumberedPage = { n: number; href: string; title: string };

/** Every numbered page, in menu order. The only place a page's number and title come from. */
export const numberedPages: NumberedPage[] = [...reels, ...tools]
  .map(({ n, href, title }) => ({ n, href, title }))
  .sort((a, b) => a.n - b.n);

/** The numbered page at an address, if it is one. */
export function numberedPage(href: string): NumberedPage | undefined {
  return numberedPages.find((p) => p.href === href);
}

/**
 * A menu entry as written below: a numbered page by its address alone (its number and title are looked up, never typed), or
 * a page outside the reels (sign-up forms, privacy, the gallery) with its own label and no number.
 */
type MenuEntry = string | { label: string; href: string };

/** A menu link as the menus draw it: `n` is set only for numbered pages. */
export type NavMenuLink = { label: string; href: string; n?: number };

function menuLink(entry: MenuEntry): NavMenuLink {
  if (typeof entry === "string") {
    const page = numberedPage(entry);
    if (page) return { label: page.title, href: page.href, n: page.n };
    // A page merged into a chapter: its own title, never a number (29 Nov 2026).
    const sub = subpages.find((p) => p.href === entry);
    if (sub) return { label: sub.title, href: sub.href };
    throw new Error(`Menu entry ${entry} is not a numbered page or a sub-page: give it a label`);
  }
  // A numbered page written with a label would retitle it in one menu only (owner's rule, CLAUDE.md → Navigation).
  if (numberedPage(entry.href)) throw new Error(`Menu entry ${entry.href} is a numbered page: list it by its address only`);
  return { label: entry.label, href: entry.href };
}

const links = (entries: MenuEntry[]) => entries.map(menuLink);

export const primaryNav: NavMenuLink[] = links(["/legend", "/curriculum", "/parents", "/schools", "/tournaments", "/verify"]);

export const navCta = { label: "Enrol a cadet", href: "/contact?gate=parents" };

/**
 * The intro film of the whole website ("The Lineage", one minute, /film; owner 17 Nov 2026: "mention it in the navigation").
 * Every menu that shows it (Academy and Heritage menus, the menus' foot, the Chapters drawer, the footer) uses this one entry, so its
 * title is the same everywhere. `line` is the short description some menus set beside it.
 */
export const introFilm = { label: "Intro film", href: "/film", line: "The whole website in one minute" } as const;
const introFilmEntry = { label: introFilm.label, href: introFilm.href };

type NavMenuColumn = { heading: string; links: NavMenuLink[] };
export type NavMenu = {
  /** The word in the header bar. */
  label: string;
  /** One line under the menu's title. */
  lead: string;
  /** Exactly three columns, so every menu has the same balance. */
  columns: [NavMenuColumn, NavMenuColumn, NavMenuColumn];
};

const column = (heading: string, entries: MenuEntry[]): NavMenuColumn => ({ heading, links: links(entries) });

/**
 * The header's full-screen mega menus: one per header word, three columns each. A numbered page shows its own number and
 * title (from `reels` / `tools`), the same as in the Chapters drawer and the footer; the menus never number their links 01, 02,
 * 03 themselves. Every public page appears at least once. Left out on purpose: /worlds (The Opening film page; owner, 17 Nov
 * 2026: out of the menus, the film itself stays on the home page), /stills and /worlds/credits (production pages,
 * noindex), /schools/mou (inside the board brief, 29 Nov 2026), /sovereign (the school dashboard behind sign-in), /login, /lithos (the
 * same monument as /statue, its canonical address), /lore (merged into /journal, 16 Nov 2026, and redirected there), and the
 * detail pages under /journal, /schools, /tournaments and /verify.
 */
export const navMenus: NavMenu[] = [
  {
    label: "Academy",
    lead: "Who we are, why the saddle, and how a child is kept safe.",
    columns: [
      column("The Mandate", [{ label: "The Mandate", href: "/about" }, "/director", "/science", "/why"]),
      column("Safeguards", ["/safety", "/command", { label: "Privacy notice", href: "/privacy" }]),
      column("The Record", [introFilmEntry, "/contact", { label: "Gallery", href: "/gallery" }]),
    ],
  },
  {
    label: "Cadets",
    lead: "The corps, its passports and its circuit, and how a child joins it.",
    columns: [
      column("The Corps", ["/cadets", "/verify", { label: "Your riding journey", href: "/account" }]),
      column("The Circuit", ["/motion-lab", "/tournaments", { label: "Horse Shoes & Equipment", href: "/equipment" }]),
      column("Join the Corps", [
        { label: "Enrol a cadet", href: "/enroll" },
        { label: "Your applications", href: "/enroll/status" },
        { label: "Register", href: "/register" },
      ]),
    ],
  },
  {
    label: "Training",
    lead: "Four ranks, the horse a cadet rides, and the arena that holds them.",
    columns: [
      column("The Curriculum", ["/science", "/curriculum", { label: "The Science of the Stride", href: "/stride" }]),
      column("The Horse", ["/anatomy", "/fleet", { label: "Horse Shoes & Equipment", href: "/equipment" }]),
      column("The Arena", ["/safety", "/motion-lab", "/tournaments"]),
    ],
  },
  {
    label: "Programs",
    lead: "For parents, for school boards, and for those who would serve with us.",
    columns: [
      column("For Parents", ["/parents", "/app", "/command", { label: "Enrol a cadet", href: "/enroll" }]),
      column("For Schools", ["/schools", "/sovereign-ledger", { label: "School Board & Partnership Brief", href: "/schools/access" }, { label: "Schools & institutions", href: "/schools/apply" }]),
      column("Serve with Us", ["/contact", { label: "Partners & sponsors", href: "/partners/apply" }, { label: "Instructors & staff", href: "/careers/apply" }]),
    ],
  },
  {
    label: "Heritage",
    lead: "Eight hundred years of the Marwari, and the riders who made it a legend.",
    columns: [
      column("The Marwari", ["/legend", "/anatomy", "/statue", "/history/marwar", ...(CUSTODIANS_PUBLISHED ? [CUSTODIANS_ROUTE] : [])]),
      column("Icons of Valour", ["/icons-of-valour", "/story/pratap-chetak", "/story/rani-lakshmibai", "/story/alexander-bucephalus"]),
      column("The Archive", ["/horses-of-india-and-the-world", "/history/india", "/history/world", "/history/pushkar", "/journal", introFilmEntry]),
    ],
  },
];

/** Whether a path is one of a menu's pages (or below one), for the header's "you are here" mark. */
export function menuHolds(menu: NavMenu, pathname: string): boolean {
  const p = pathname === "/lithos" ? "/statue" : pathname;
  return menu.columns.some((c) => c.links.some((l) => p === l.href || p.startsWith(`${l.href}/`)));
}

/** The footer's page list: the eighteen chapters, with their own number and title (grouped by act in the footer). */
export const footerNav: NavMenuLink[] = links(reels.map((r) => r.href)).sort((a, b) => (a.n ?? 0) - (b.n ?? 0));

export const entity = {
  parent: "Vicarius Infinitum Holdings Pvt Ltd",
  operator: "The Black Stallion Academy of Horsemanship Pvt Ltd",
  council: "School Tent Pegging Council of India",
  councilShort: "STPCI",
  motto: "Dominus Sui, Dominus Equi",
  mottoEn: "Master of oneself, master of the horse",
  city: "Hyderabad, Telangana, India",
  /** The official number (chairman's message, 18 Dec 2026): the same on the site, the schema and every listing (NAP). */
  phone: "+91 94922 79786",
  phoneHref: "tel:+919492279786",
};

/**
 * The academy's social profiles (chairman's message, 18 Dec 2026): target handle @blackstallionacademy (or @bsahindia if taken).
 * A slot stays empty until its profile exists; the footer and the search-engine `sameAs` list only the slots that have a URL.
 * Filling a URL here is the only change needed when a profile goes live.
 */
export const social: { id: "instagram" | "youtube" | "linkedin" | "facebook"; label: string; url: string }[] = [
  { id: "instagram", label: "Instagram", url: "" },
  { id: "youtube", label: "YouTube", url: "" },
  { id: "linkedin", label: "LinkedIn", url: "" },
  { id: "facebook", label: "Facebook", url: "" },
];

/** The profiles that are live (a URL is set). */
export const liveSocial = () => social.filter((s) => s.url.startsWith("https://"));

/** The academy's registered headquarters (owner's directive, 29 Nov 2026: Hyderabad only; no other locality is named). */
export const hq = {
  name: "Registered Headquarters",
  place: "Hyderabad",
  area: "Hyderabad, Telangana, India",
  /** The /contact command desk block (founder's Chapter 18 directive, 30 Nov 2026), verbatim. */
  note: "Hyderabad, Telangana, India. Partner hubs operate on demarcated school campuses.",
  office: "Office of the Executive Chairman",
  hours: "Monday – Saturday, 09:00 – 18:00 IST",
} as const;

/** The three public inboxes (owner's blueprint, 28 Nov 2026). Every public address on the site is one of these (privacy@ only on /privacy, /app-privacy and /delete-account). */
export const corridors = [
  { id: "general", title: "General & Press", email: "contact@blackstallion.academy" },
  { id: "partners", title: "School Trustees & Principals", email: "partners@blackstallion.academy" },
  { id: "parents", title: "Parents & Cadet Admissions", email: "parents@blackstallion.academy" },
] as const;

/** The footer's small print: pages outside the reels (numbered pages belong in `footerNav`). */
export const legalNav: NavMenuLink[] = links([
  introFilmEntry,
  { label: "About", href: "/about" },
  { label: "Privacy", href: "/privacy" },
  { label: "Delete account", href: "/delete-account" },
  // Draft legal pages: listed only once counsel has signed them off (lib/content/legal-status.ts).
  ...(LEGAL_DRAFTS_PUBLISHED
    ? [
        { label: "Terms", href: "/terms" },
        { label: "Refunds", href: "/refunds" },
        { label: "Safeguarding", href: "/safeguarding" },
        { label: "App privacy", href: "/app-privacy" },
      ]
    : []),
  { label: "Film credits", href: "/worlds/credits" },
  // 9 Dec 2026 (SEO pass): the plain index of every public page, so each one has a link a search engine can follow
  { label: "Site index", href: "/site-index" },
]);

/** Application screens (the staff console, its sign-in, and the dev preview of its overview): no public nav or footer. */
export const isConsolePath = (pathname: string) => pathname.startsWith("/admin") || pathname.startsWith("/dev/admin-dashboard");

/** The signed-in member area keeps the site's nav (it is part of the site) but, being an application screen, not the public footer. */
export const hidesFooter = (pathname: string) => isConsolePath(pathname) || pathname === "/account" || pathname.startsWith("/account/");

/** The crest files. `?v=` is bumped whenever the artwork changes: `/brand/*` is cached by browsers for a day, so a new file at the old address would not show. */
export const LOGO = { sm: "/brand/bsah-logo-sm.webp?v=4", lg: "/brand/bsah-logo.webp?v=4" } as const;

/** Pages that are signed-in, behind a code, or test benches: never listed in the site index (they are noindex). */
const NOT_INDEXED = ["/account", "/enroll", "/schools/access", "/schools/mou", "/schools/apply", "/partners/apply", "/careers/apply", "/sovereign", "/login", "/stills", "/worlds/credits", "/site-index", "/motion-lab"];
const indexable = (href: string) => !NOT_INDEXED.some((p) => href === p || href.startsWith(`${p}/`));

export type SiteIndexSection = { heading: string; links: { href: string; title: string; n?: number }[] };

/**
 * The /site-index page (SEO pass, 9 Dec 2026): every public page as a plain link, built from the same lists as every menu,
 * so titles match the Chapters drawer and the footer. Act by act (each chapter followed by the pages merged into it), then the
 * pages that sit in the menus outside the chapters, then the small print.
 */
export function siteIndexSections(): SiteIndexSection[] {
  const seen = new Set<string>();
  const take = (href: string, title: string, n?: number) => {
    if (seen.has(href) || !indexable(href)) return [];
    seen.add(href);
    return [{ href, title, n }];
  };
  const byAct = (Object.keys(acts) as Act[]).map((act) => ({
    heading: `Act ${acts[act].numeral} · ${acts[act].name}`,
    links: reels
      .filter((r) => r.act === act)
      .sort((a, b) => a.n - b.n)
      .flatMap((r) => [...take(r.href, r.title, r.n), ...subpages.filter((p) => p.chapter === r.href).flatMap((p) => take(p.href, p.title))]),
  }));
  const more = navMenus
    .flatMap((m) => m.columns.flatMap((c) => c.links))
    .flatMap((l) => take(l.href, l.label))
    .concat(take("/vote", "Bring BSAH to your school"))
    // Out of the menus by the owner's call (17 Nov 2026) but still a public page: listed here so crawlers reach it by a link.
    .concat(take("/worlds", "The Opening Film"));
  const small = legalNav.flatMap((l) => take(l.href, l.label));
  return [...byAct, { heading: "More of the academy", links: more }, { heading: "Small print", links: small }];
}

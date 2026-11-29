import type { MediaKey } from "./media";

/**
 * Site-wide structure: the fifteen reels, navigation and the entity block.
 * Blueprint Parts 2 and 5.
 */

export type Act = "legend" | "citadel" | "ledger";

export const acts: Record<Act, { numeral: string; name: string; zone: string; feeling: string }> = {
  legend: { numeral: "I", name: "The Lineage & The Horse", zone: "Hook", feeling: "Awe" },
  citadel: { numeral: "II", name: "The Citadel", zone: "Proof", feeling: "Trust" },
  ledger: { numeral: "III", name: "The Ledger", zone: "Convert", feeling: "Decision" },
};

/**
 * The eighteen chapters in three acts (owner's directives of 29 Nov 2026: "unified 18-Chapter, 3-Act navigation"). Act I is
 * the owner's own list; Acts II and III keep the film order of the earlier reels. A chapter holds one page or several (Icons
 * of Valour holds the three painted legends); its first page is the one menus link to. Every numbered page belongs to exactly
 * one chapter and takes its number from it, so pages in one chapter share a number (tests/site-nav.test.mjs).
 */
export type Chapter = { n: number; act: Act; title: string; pages: string[] };

export const chapters: Chapter[] = [
  { n: 1, act: "legend", title: "The Marwari", pages: ["/legend", "/history/marwar"] },
  { n: 2, act: "legend", title: "The Instrument", pages: ["/anatomy"] },
  { n: 3, act: "legend", title: "The 3D Monument", pages: ["/statue"] },
  { n: 4, act: "legend", title: "The Traditional Lore", pages: ["/journal"] },
  { n: 5, act: "legend", title: "Icons of Valour", pages: ["/story/rani-lakshmibai", "/story/pratap-chetak", "/story/alexander-bucephalus"] },
  { n: 6, act: "legend", title: "Horses of India & The World", pages: ["/history/india", "/history/world"] },
  { n: 7, act: "citadel", title: "Crisis & Cure", pages: ["/why"] },
  { n: 8, act: "citadel", title: "The Matrix", pages: ["/science"] },
  { n: 9, act: "citadel", title: "The Ledger", pages: ["/curriculum", "/motion-lab"] },
  { n: 10, act: "citadel", title: "The Director", pages: ["/director"] },
  { n: 11, act: "citadel", title: "The Studbook", pages: ["/fleet"] },
  { n: 12, act: "citadel", title: "The Shield", pages: ["/safety"] },
  { n: 13, act: "citadel", title: "The Hall of Valour", pages: ["/cadets"] },
  { n: 14, act: "ledger", title: "The Guardian", pages: ["/parents", "/command", "/app"] },
  { n: 15, act: "ledger", title: "The Citadel", pages: ["/schools"] },
  { n: 16, act: "ledger", title: "The Circuit", pages: ["/tournaments"] },
  { n: 17, act: "ledger", title: "The Seal", pages: ["/verify"] },
  { n: 18, act: "ledger", title: "The Gate", pages: ["/contact"] },
];

export const TOTAL_CHAPTERS = chapters.length;

/** The chapter a numbered page belongs to. */
export function chapterOf(href: string): Chapter {
  const c = chapters.find((x) => x.pages.includes(href));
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

export type Reel = {
  n: number;
  href: string;
  act: Act;
  title: string;
  inscription: string;
  voice: string;
  blurb: string;
  image: MediaKey;
};

type Page = Omit<Reel, "n" | "act">;

/** The film pages, in chapter order. Number and act come from the page's chapter, never typed here. */
const pages: Page[] = [
  { href: "/legend", title: "The Marwari", inscription: "The land", voice: "of death.", blurb: "Eight hundred years of the horse that would not leave the field.", image: "duneSilhouette" },
  { href: "/history/marwar", title: "Marwar", inscription: "The horse,", voice: "the crown & the empire.", blurb: "Seven chapters: the Rathore horsemen, the 1818 treaty, the Jodhpur Lancers at Haifa, and the horse that outlived the Empire.", image: "duneSilhouette" },
  { href: "/anatomy", title: "The Instrument", inscription: "The", voice: "instrument.", blurb: "Several hundred kilograms that read you first.", image: "anatomyProfile" },
  { href: "/statue", title: "The 3D Monument", inscription: "Cast in bronze.", voice: "Built to endure.", blurb: "Six chapters around the academy's bronze of a cadet and a Marwari.", image: "curriculumHeroStatue" },
  { href: "/journal", title: "The Traditional Lore", inscription: "The traditional", voice: "lore.", blurb: "The black horse, the whorls, the Nukra and the dancers: Marwar's folklore, told as folklore.", image: "journalReins" },
  { href: "/story/rani-lakshmibai", title: "Rani Lakshmibai", inscription: "Jhansi will not", voice: "be surrendered.", blurb: "Four chapters, painted: the queen who rode out of a besieged fort.", image: "bgCharge" },
  { href: "/story/pratap-chetak", title: "Pratap & Chetak", inscription: "A bond", voice: "through the storm.", blurb: "Six chapters, painted: the bond, Haldighati in 1576, and the legend of one final leap.", image: "bgCharge" },
  { href: "/story/alexander-bucephalus", title: "Alexander & Bucephalus", inscription: "The shadow.", voice: "The boy.", blurb: "Twelve mosaic rooms: a boy, a horse no one could ride, and a city named for it on the Hydaspes.", image: "duneSilhouette" },
  { href: "/history/india", title: "Horses of India", inscription: "Eight centuries.", voice: "One lineage.", blurb: "From Shalihotra to Haifa: the horses that carried a subcontinent.", image: "duneSilhouette" },
  { href: "/history/world", title: "Horses of the World", inscription: "Silk roads.", voice: "Iron roads.", blurb: "Xenophon to the Western Front: the horse beside every civilisation.", image: "bgCharge" },
  { href: "/why", title: "Crisis & Cure", inscription: "Digital fragility", voice: "is a choice.", blurb: "Character is forged in the arena.", image: "whyCure" },
  { href: "/science", title: "The Matrix", inscription: "What the saddle", voice: "does to a child.", blurb: "Four systems, one twenty-minute session.", image: "scienceRider" },
  { href: "/curriculum", title: "The Ledger", inscription: "Four ranks.", voice: "Thirteen pillars.", blurb: "An athletic curriculum that builds character.", image: "currLedger" },
  { href: "/director", title: "The Director", inscription: "The", voice: "director.", blurb: "Saef Ullah Khan, Founder & Executive Chairman, and the letter that sets the academy's mandate.", image: "contactGate" },
  { href: "/fleet", title: "The Studbook", inscription: "Twenty-one", voice: "stallions.", blurb: "Every one has a name.", image: "bgStable" },
  { href: "/safety", title: "The Shield", inscription: "Safety", voice: "before speed.", blurb: "Ex-cavalry faculty, daily vet care, insurance.", image: "safetyKit" },
  { href: "/cadets", title: "The Hall of Valour", inscription: "The hall", voice: "of valour.", blurb: "Hour by hour, rank by rank, sealed in brass.", image: "cadetZayd" },
  { href: "/parents", title: "The Guardian", inscription: "The guardian", voice: "sees every stride.", blurb: "The Guardian App, admissions and fees.", image: "parentsRail" },
  { href: "/command", title: "The Command", inscription: "Questions,", voice: "answered.", blurb: "Fees, safety, curriculum and campus information.", image: "bgArena" },
  // 29 Nov 2026 (founder's launch directive, part 03): the Sovereign App & Portal showcase, in The Guardian's chapter (Act III).
  { href: "/app", title: "The Sovereign App", inscription: "The Sovereign App", voice: "clarity in every session.", blurb: "Parents, cadets and the arena on one record, after every session.", image: "parentsRail" },
  { href: "/schools", title: "The Citadel", inscription: "Your campus", voice: "becomes a citadel.", blurb: "Tiers, the campus arena and the School Board & Partnership Brief.", image: "schoolAerial" },
  { href: "/tournaments", title: "The Circuit", inscription: "Lances down.", voice: "Zones on the circuit.", blurb: "STPCI standings and fixtures.", image: "bgCharge" },
  { href: "/verify", title: "The Seal", inscription: "Every hour", voice: "sealed in brass.", blurb: "Verify a cadet's passport.", image: "bgPassport" },
  { href: "/contact", title: "The Gate", inscription: "The arena", voice: "is open.", blurb: "Enrol, partner, or book a board audit.", image: "contactGate" },
];

/** The numbered film pages, in chapter order, each carrying its chapter's number and act. */
export const reels: Reel[] = pages.map((p) => {
  const c = chapterOf(p.href);
  return { ...p, n: c.n, act: c.act };
});

/**
 * Working pages that sit in the menu beside the film pages: they have no chapter mark of their own. They take the number of
 * the chapter that holds them (Motion Lab sits in Chapter 09 with the curriculum).
 */
export const tools = [
  { n: chapterOf("/motion-lab").n, href: "/motion-lab", act: chapterOf("/motion-lab").act, title: "Motion Lab", badge: "3D page" },
] as const;

/** Kept for older imports: the menus count chapters now. */
export const TOTAL_REELS = TOTAL_CHAPTERS;

export function reelFor(pathname: string): Reel | undefined {
  if (pathname === "/lithos") return reels.find((r) => r.href === "/statue");
  return reels.find((r) => pathname === r.href || pathname.startsWith(`${r.href}/`));
}

/** The film page after this one, in chapter order (pages share chapter numbers, so this goes by address). */
export function nextReel(href: string): Reel {
  const i = reels.findIndex((r) => r.href === href);
  return reels[(i + 1) % reels.length];
}

export function reelByHref(href: string): Reel {
  const r = reels.find((x) => x.href === href);
  if (!r) throw new Error(`Unknown reel ${href}`);
  return r;
}

/** A numbered page's chapter number, looked up by address, so no page ever types its own number (17 Nov 2026). */
export function reelNo(href: string): number {
  const page = [...reels, ...tools].find((p) => p.href === href);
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
    if (!page) throw new Error(`Menu entry ${entry} is not a numbered page: give it a label`);
    return { label: page.title, href: page.href, n: page.n };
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
 * Every menu that shows it (Academy and Heritage menus, the menus' foot, the Reels menu, the footer) uses this one entry, so its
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
 * title (from `reels` / `tools`), the same as in the Reels menu and the footer; the menus never number their links 01, 02,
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
      column("For Schools", ["/schools", { label: "School Board & Partnership Brief", href: "/schools/access" }, { label: "Schools & institutions", href: "/schools/apply" }]),
      column("Serve with Us", ["/contact", { label: "Partners & sponsors", href: "/partners/apply" }, { label: "Instructors & staff", href: "/careers/apply" }]),
    ],
  },
  {
    label: "Heritage",
    lead: "Eight hundred years of the Marwari, and the riders who made it a legend.",
    columns: [
      column("The Marwari", ["/legend", "/anatomy", "/statue"]),
      // Owner's order (16 Nov 2026), which the reel numbers follow since 17 Nov: Pratap & Chetak, Rani Lakshmibai (20), India, World, Alexander.
      column("Histories", ["/story/pratap-chetak", "/story/rani-lakshmibai", "/history/india", "/history/world", "/story/alexander-bucephalus"]),
      column("The Archive", ["/history/marwar", "/journal", introFilmEntry]),
    ],
  },
];

/** Whether a path is one of a menu's pages (or below one), for the header's "you are here" mark. */
export function menuHolds(menu: NavMenu, pathname: string): boolean {
  const p = pathname === "/lithos" ? "/statue" : pathname;
  return menu.columns.some((c) => c.links.some((l) => p === l.href || p.startsWith(`${l.href}/`)));
}

/** The footer's directory: the eighteen chapters, once each, linking to each chapter's first page. */
export const footerNav: NavMenuLink[] = chapters.map((c) => ({ label: c.title, href: c.pages[0], n: c.n }));

export const entity = {
  parent: "Vicarius Infinitum Holdings Pvt Ltd",
  operator: "The Black Stallion Academy of Horsemanship Pvt Ltd",
  council: "School Tent Pegging Council of India",
  councilShort: "STPCI",
  motto: "Dominus Sui, Dominus Equi",
  mottoEn: "Master of oneself, master of the horse",
  city: "Hyderabad, Telangana, India",
  /** How the footer names the city (owner, 29 Nov 2026: location references stay anchored to the Hyderabad headquarters). */
  hq: "Registered headquarters: Hyderabad, Telangana, India",
};

/** The three verified channels shown in the footer and the chapters menu (owner, 29 Nov 2026). boards@ stays on the school forms. */
export const corridors = [
  { id: "contact", title: "General enquiries", email: "contact@blackstallion.academy" },
  { id: "parents", title: "Parent helpdesk", email: "parents@blackstallion.academy" },
  { id: "partners", title: "Regional partners", email: "partners@blackstallion.academy" },
] as const;

/** The footer's small print: pages outside the reels (numbered pages belong in `footerNav`). */
export const legalNav: NavMenuLink[] = links([
  introFilmEntry,
  { label: "About", href: "/about" },
  { label: "Privacy", href: "/privacy" },
  { label: "Film credits", href: "/worlds/credits" },
]);

/** Application screens (the staff console, its sign-in, and the dev preview of its overview): no public nav or footer. */
export const isConsolePath = (pathname: string) => pathname.startsWith("/admin") || pathname.startsWith("/dev/admin-dashboard");

/** The signed-in member area keeps the site's nav (it is part of the site) but, being an application screen, not the public footer. */
export const hidesFooter = (pathname: string) => isConsolePath(pathname) || pathname === "/account" || pathname.startsWith("/account/");

/** The crest files. `?v=` is bumped whenever the artwork changes: `/brand/*` is cached by browsers for a day, so a new file at the old address would not show. */
export const LOGO = { sm: "/brand/bsah-logo-sm.webp?v=4", lg: "/brand/bsah-logo.webp?v=4" } as const;

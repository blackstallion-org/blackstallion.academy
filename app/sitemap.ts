import type { MetadataRoute } from "next";
import { posts } from "@/lib/content/journal";
import { tournaments } from "@/lib/content/records";
import { hubs } from "@/lib/content/schools";
import { SITE_URL } from "@/lib/seo/site";
import { LEGAL_DRAFT_PATHS, LEGAL_DRAFTS_PUBLISHED } from "@/lib/content/legal-status";
import { CUSTODIANS_PUBLISHED, CUSTODIANS_ROUTE } from "@/lib/content/custodians-status";

/**
 * Public, indexable pages only, on the canonical www origin (lib/seo/site.ts). Excluded on purpose: /schools/access and
 * /schools/mou (behind the board access code, noindex), /verify/<code> (sample records, noindex), /motion-lab (an
 * experimental tool, noindex until the owner decides), /lithos (its canonical is /statue) and /worlds/credits (noindex).
 * Hub and tournament pages are included because they are public, but they carry SAMPLE data. A lastModified date is
 * written only where a real one exists (journal posts); none is invented for the rest.
 */
const STATIC_ROUTES = [
  "/", "/legend", "/worlds", "/anatomy", "/director", "/statue", "/science", "/stride", "/why", "/curriculum", "/fleet", "/cadets",
  "/parents", "/safety", "/equipment", "/schools", "/app", "/verify", "/tournaments", "/command", "/journal",
  "/about", "/contact", "/privacy", "/film", "/gallery",
  "/story/pratap-chetak", "/story/rani-lakshmibai", "/story/alexander-bucephalus", "/history/marwar", "/history/india", "/history/world",
  "/history/pushkar",
  // 18 Dec 2026: Custodians of the Line (chairman's Master Update Document), a sub-page of chapter 01, once the owner has
  // answered its fact-check (lib/content/custodians-status.ts)
  ...(CUSTODIANS_PUBLISHED ? [CUSTODIANS_ROUTE] : []),
  // 29 Nov 2026: the chapters directive's new pages, and Motion Lab (chapter 09)
  "/icons-of-valour", "/horses-of-india-and-the-world", "/sovereign-ledger", "/stpci",
  // 1 Dec 2026: the student vote for the Meta campaign (a landing page outside the chapter menus)
  "/vote",
  // 9 Dec 2026: the account page parents start from, and the plain index of every public page (crawlable links)
  "/register", "/site-index",
  // The draft legal pages join the sitemap only once counsel has signed them off (lib/content/legal-status.ts).
  ...(LEGAL_DRAFTS_PUBLISHED ? LEGAL_DRAFT_PATHS : []),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...STATIC_ROUTES.map((path) => ({ url: path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`, changeFrequency: "monthly" as const, priority: path === "/" ? 1 : 0.7 })),
    ...posts.map((p) => ({ url: `${SITE_URL}/journal/${p.slug}`, lastModified: p.date, changeFrequency: "yearly" as const, priority: 0.5 })),
    ...hubs.map((h) => ({ url: `${SITE_URL}/schools/${h.slug}`, changeFrequency: "monthly" as const, priority: 0.5 })),
    ...tournaments.map((t) => ({ url: `${SITE_URL}/tournaments/${t.slug}`, changeFrequency: "monthly" as const, priority: 0.4 })),
  ];
}

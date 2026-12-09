import type { MetadataRoute } from "next";
import { posts } from "@/lib/content/journal";
import { tournaments } from "@/lib/content/records";
import { hubs } from "@/lib/content/schools";
import { LEGAL_DRAFT_PATHS, LEGAL_DRAFTS_PUBLISHED } from "@/lib/content/legal-status";

const BASE = "https://blackstallion.academy";

/**
 * Public, indexable pages only. Excluded on purpose: /schools/access and /schools/mou (behind the board access code, noindex) and /verify/<code> (sample
 * records, noindex). Hub and tournament pages are included because they are public, but they carry SAMPLE data.
 */
const STATIC_ROUTES = [
  "/", "/legend", "/worlds", "/anatomy", "/director", "/statue", "/science", "/stride", "/why", "/curriculum", "/fleet", "/cadets",
  "/parents", "/safety", "/equipment", "/schools", "/app", "/verify", "/tournaments", "/command", "/journal",
  "/about", "/contact", "/privacy", "/film", "/gallery",
  "/story/pratap-chetak", "/story/rani-lakshmibai", "/story/alexander-bucephalus", "/history/marwar", "/history/india", "/history/world",
  "/history/pushkar",
  // 29 Nov 2026: the chapters directive's new pages, and Motion Lab (chapter 09)
  "/icons-of-valour", "/horses-of-india-and-the-world", "/sovereign-ledger", "/motion-lab", "/stpci",
  // 1 Dec 2026: the student vote for the Meta campaign (a landing page outside the chapter menus)
  "/vote",
  // The draft legal pages join the sitemap only once counsel has signed them off (lib/content/legal-status.ts).
  ...(LEGAL_DRAFTS_PUBLISHED ? LEGAL_DRAFT_PATHS : []),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...STATIC_ROUTES.map((path) => ({ url: `${BASE}${path === "/" ? "" : path}`, changeFrequency: "monthly" as const, priority: path === "/" ? 1 : 0.7 })),
    ...posts.map((p) => ({ url: `${BASE}/journal/${p.slug}`, changeFrequency: "yearly" as const, priority: 0.5 })),
    ...hubs.map((h) => ({ url: `${BASE}/schools/${h.slug}`, changeFrequency: "monthly" as const, priority: 0.5 })),
    ...tournaments.map((t) => ({ url: `${BASE}/tournaments/${t.slug}`, changeFrequency: "monthly" as const, priority: 0.4 })),
  ];
}

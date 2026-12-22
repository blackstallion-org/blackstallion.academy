/**
 * Publication switch for the draft legal pages (/terms, /refunds, /safeguarding, /app-privacy).
 *
 * The pages are working drafts: they carry "[OWNER TO FILL: …]" markers and a draft banner. The owner's standing
 * rule (1 Dec 2026) is that visitors never see editorial or production notes, so until counsel signs the pages off they
 * are NOT public: each route answers "not found", and the footer and the sitemap leave them out.
 *
 * To publish (owner and counsel): replace every marker in lib/content/legal.ts with the approved text, then set this to
 * true. tests/legal-pages.test.mjs refuses `true` while a marker remains.
 *
 * Kept in its own file so lib/content/site.ts (the menus) can read it without importing the page text.
 */
export const LEGAL_DRAFTS_PUBLISHED: boolean = false;

/** The draft pages' addresses, in footer order. */
export const LEGAL_DRAFT_PATHS = ["/terms", "/refunds", "/safeguarding", "/app-privacy"] as const;

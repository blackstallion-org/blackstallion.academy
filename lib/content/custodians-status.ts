/**
 * Publication switch for Custodians of the Line (/heritage/marwari-revival), the chairman's Master Update Document §2.
 *
 * The page names real people, titles and dates. The fact-check of 18 Dec 2026 (docs/audits/PRELAUNCH-FACT-CHECK.md, "Custodians
 * of the Line") found six points that public sources do not support as written, and the owner's instruction is to flag them,
 * not to reword them. Until he has decided, the page is NOT public: the route answers "not found" and is not indexed, and the
 * sub-page list, the Heritage menu, the site index, the sitemap and the home page's Chapter Compass leave it out (the compass
 * points its heritage stop at /history/marwar meanwhile).
 *
 * To publish: apply the owner's answers in lib/content/custodians.ts, change each "Decide" row of that table in the fact-check
 * to "Decided: …", then set this to true. tests/master-brief.test.mjs refuses `true` while a "Decide" row remains.
 *
 * Kept in its own file so lib/content/site.ts (the menus) can read it without importing the page text.
 */
export const CUSTODIANS_PUBLISHED: boolean = false;

export const CUSTODIANS_ROUTE = "/heritage/marwari-revival";

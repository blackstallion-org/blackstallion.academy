/**
 * Publication switch for Custodians of the Line (/heritage/marwari-revival), the chairman's Master Update Document §2.
 *
 * The page names real people, titles and dates. The fact-check of 18 Dec 2026 (docs/audits/PRELAUNCH-FACT-CHECK.md, "Custodians
 * of the Line") found six points that public sources do not support as written. It was held back (not found, not indexed, out of
 * every list) until Sting decided, on 18 Dec 2026, to publish it with those points corrected; the changes are listed in that
 * document for the chairman to approve or reverse.
 *
 * While `false` the route answers "not found" and is not indexed, and the sub-page list, the Heritage menu, the site index, the
 * sitemap and the home page's Chapter Compass leave it out (the compass points its heritage stop at /history/marwar). To take it
 * down again, set this to false. tests/master-brief.test.mjs refuses `true` while a "Decide" row remains in the fact-check.
 *
 * Kept in its own file so lib/content/site.ts (the menus) can read it without importing the page text.
 */
export const CUSTODIANS_PUBLISHED: boolean = true;

export const CUSTODIANS_ROUTE = "/heritage/marwari-revival";

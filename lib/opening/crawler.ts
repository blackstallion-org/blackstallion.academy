/**
 * Search-engine and link-preview crawlers (Googlebot, Bingbot, Google's URL inspection, social previews). They see the same
 * page with the intro film and loader skipped, exactly as a visitor with ?nointro does: the content is identical, only the
 * animation in front of it is left out, so a rendering crawler never sees a hidden page (SEO pass, 9 Dec 2026). Lighthouse is
 * deliberately not matched, so lab measurements keep timing what a person gets. The pattern has no backslashes, so it can be
 * written straight into an inline script.
 */
export const CRAWLER_UA_PATTERN = "bot[^a-z]|bot$|crawler|spider|slurp|google-inspectiontool|bingpreview|facebookexternalhit|embedly|whatsapp";

/** The inline-script expression: true when the browser is one of those crawlers. Tolerates a missing navigator. */
export const crawlerTest = `/${CRAWLER_UA_PATTERN}/i.test((typeof navigator!=="undefined"&&navigator.userAgent)||"")`;

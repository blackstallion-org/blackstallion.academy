/**
 * Search-engine settings (owner's decisions, 9 Dec 2026).
 *
 * SITE_URL is the one address search engines are given: canonical tags, the sitemap, robots.txt and structured data. The
 * live domain serves www (Vercel 308-redirects the bare domain to it), so naming the bare domain here would hand Google a
 * redirect for every page. It is a fixed product decision, not an environment value: NEXT_PUBLIC_SITE_URL only decides
 * where e-mail links point (lib/site-origin.ts). Printed QR codes keep the bare domain; the redirect still takes them home.
 */
export const SITE_URL = "https://www.blackstallion.academy";

/** The organisation's names, as the site already prints them. */
export const SITE_NAME = "The Black Stallion Academy of Horsemanship";
export const SITE_SHORT_NAME = "Black Stallion Academy";

/**
 * Whether this build may be indexed.
 * - NEXT_PUBLIC_ALLOW_INDEXING=0 always blocks (the kill switch).
 * - NEXT_PUBLIC_ALLOW_INDEXING=1 always allows.
 * - Otherwise only Vercel's production deployment is indexed (VERCEL_ENV is set by the platform, not by us). Preview
 *   deployments and local builds stay out of search engines. The production vercel.app alias is kept out by an
 *   X-Robots-Tag header in next.config.mjs, so only the real domain is indexed.
 */
export function indexingAllowed(env: Record<string, string | undefined> = process.env): boolean {
  const flag = env.NEXT_PUBLIC_ALLOW_INDEXING?.trim();
  if (flag === "0") return false;
  if (flag === "1") return true;
  return env.VERCEL_ENV === "production";
}

/** An absolute URL on the canonical origin for a site path ("/" gives the origin with its trailing slash). */
export const absoluteUrl = (path: string) => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

const TEMPLATE_SUFFIX = " · Black Stallion Academy";
/**
 * A page title that stays within ~60 characters in search results: short titles take the site template; longer ones are
 * used as they are (absolute), cut at a word boundary only when they would still run past 60.
 */
export function seoTitle(title: string): string | { absolute: string } {
  if (title.length + TEMPLATE_SUFFIX.length <= 60) return title;
  if (title.length <= 60) return { absolute: title };
  const cut = title.slice(0, 59);
  return { absolute: `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s·,:;–-]+$/, "")}…` };
}

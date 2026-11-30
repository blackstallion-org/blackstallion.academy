/**
 * Routes that scroll natively, without the site's Lenis smoothing (components/motion/SmoothScroll.tsx).
 * Chapter 16 directive (30 Nov 2026): on /tournaments the smoothed wheel (lerp 0.065, wheel x0.85) felt slow and "trapped" around
 * the peg run and the action archive. The page has no pinned scenes, so native scroll loses nothing; ScrollTrigger and every
 * `useLenis()` caller already fall back to the browser's own scroll when Lenis is absent.
 * A route listed here also covers its sub-pages (/tournaments/governors-cup).
 */
export const nativeScrollRoutes = ["/tournaments"] as const;

export const scrollsNatively = (pathname: string | null) =>
  !!pathname && nativeScrollRoutes.some((r) => pathname === r || pathname.startsWith(`${r}/`));

"use client";

import dynamic from "next/dynamic";

/**
 * The site-wide scroll parallax, loaded after the page is usable (4 Dec 2026, phone speed pass). It renders nothing and only acts as
 * sections scroll into view, so its code (GSAP + ScrollTrigger, about 47 KB compressed) does not need to arrive before hydration on
 * every page. On pages that use GSAP for their own content the library is shared and already there.
 */
const SiteParallax = dynamic(() => import("./SiteParallax").then((m) => m.SiteParallax), { ssr: false });

export function SiteParallaxLazy() {
  return <SiteParallax />;
}

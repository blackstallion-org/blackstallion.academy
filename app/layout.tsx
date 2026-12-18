import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./editorial.css";
import { Atmosphere } from "@/components/film/Atmosphere";
import { Loader } from "@/components/motion/Loader";
import { loaderBootScript } from "@/lib/opening/boot";
import { introBootScript } from "@/lib/opening/intro-boot";
import { themeBootScript } from "@/lib/theme/theme";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { SiteParallaxLazy } from "@/components/motion/SiteParallaxLazy";
import { Footer } from "@/components/site/Footer";
import { FirstTouch } from "@/components/site/FirstTouch";
import { SiteNav } from "@/components/site/SiteNav";
import { Soundscape } from "@/components/site/Soundscape";
import { OpeningIntro } from "@/components/opening/OpeningIntro";
import { fontVariables } from "@/lib/fonts";
import Script from "next/script";
import { JsonLd } from "@/components/seo/JsonLd";
import { websiteJsonLd } from "@/lib/seo/schema";
import { SITE_NAME, SITE_SHORT_NAME, SITE_URL } from "@/lib/seo/site";

const DESCRIPTION =
  "The Black Stallion Academy of Horsemanship, Hyderabad: horse riding classes for kids, school riding programmes and tent pegging training on Marwari horses.";

// Search Console / Bing Webmaster ownership tokens (optional: a DNS TXT record does the same). Public by design, not secrets.
const verification = {
  ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
  ...(process.env.BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } } : {}),
};

export const metadata: Metadata = {
  // The one address search engines are given (www; the bare domain redirects to it). lib/seo/site.ts
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Black Stallion Academy of Horsemanship Hyderabad",
    template: "%s · Black Stallion Academy",
  },
  description: DESCRIPTION,
  applicationName: SITE_SHORT_NAME,
  authors: [{ name: SITE_NAME, url: `${SITE_URL}/` }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "education",
  alternates: { canonical: "/" },
  formatDetection: { telephone: false, email: false, address: false },
  twitter: { card: "summary_large_image" },
  openGraph: {
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "website",
  },
  ...(Object.keys(verification).length ? { verification } : {}),
};

export const viewport: Viewport = {
  themeColor: "#F3EDE2",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={fontVariables} suppressHydrationWarning>
      <head>
        {/* Decides before first paint whether the intro film plays (first visit to the home page per session); it runs first and, when the film plays, marks the loader as seen. */}
        <script dangerouslySetInnerHTML={{ __html: introBootScript }} />
        {/* Decides before first paint whether the first-visit loader shows. */}
        <script dangerouslySetInnerHTML={{ __html: loaderBootScript }} />
        {/* Applies the visitor's saved dark mode before first paint (lib/theme/theme.ts); light stays the default. */}
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body className="grain bg-night text-bone">
        <JsonLd data={websiteJsonLd()} />
        <MotionProvider>
          <SmoothScroll>
            <a
              href="#main"
              className="label sr-only z-[110] bg-umber px-4 py-3 text-bone focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
            >
              Skip to content
            </a>
            <Loader />
            <OpeningIntro />
            <SiteNav />
            <Soundscape />
            <FirstTouch />
            <Atmosphere />
            {/* overflow-x: clip, not hidden: no scroll container, so sticky and pinned scenes keep working. It stops the gold light's
                canvas (BrassBorder draws 24 px outside each button) from widening the page when a button sits near the screen edge
                (e2e: /schools/mou and /verify overflowed by 7 px at 390 px, 2 Dec 2026). */}
            <main id="main" className="overflow-x-clip">{children}</main>
            <Suspense fallback={null}><SiteParallaxLazy /></Suspense>
            <Footer />
          </SmoothScroll>
        </MotionProvider>
        {/* Cookieless Vercel Web Analytics, off unless NEXT_PUBLIC_VERCEL_ANALYTICS=1 (and Analytics is enabled for the
            project in Vercel). Same-origin script and endpoint, so the CSP needs no change. Owner/legal decision. */}
        {process.env.NEXT_PUBLIC_VERCEL_ANALYTICS === "1" && <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />}
        {/* Real-visitor Core Web Vitals (Vercel Speed Insights), off unless NEXT_PUBLIC_VERCEL_SPEED_INSIGHTS=1 and Speed
            Insights is enabled for the project. Same pattern as Analytics: a same-origin script, no package, no CSP change. */}
        {process.env.NEXT_PUBLIC_VERCEL_SPEED_INSIGHTS === "1" && <Script src="/_vercel/speed-insights/script.js" strategy="afterInteractive" />}
      </body>
    </html>
  );
}

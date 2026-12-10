import type { MetadataRoute } from "next";
import { SITE_NAME, SITE_SHORT_NAME } from "@/lib/seo/site";

/**
 * Web app manifest (SEO pass, 9 Dec 2026): the name and icons a phone shows when the site is added to the home screen.
 * Colours are the literal values of the ivory canvas token (--color-night in app/globals.css): a manifest cannot read CSS.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_SHORT_NAME,
    description: "Horse riding, horsemanship and tent pegging for school children in India.",
    start_url: "/",
    display: "browser",
    background_color: "#F3EDE2",
    theme_color: "#F3EDE2",
    lang: "en-IN",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}

import localFont from "next/font/local";

/**
 * Self-hosted fonts (SIL OFL 1.1, from Fontsource). See app/fonts/LICENSES.md.
 *
 * 23 Oct 2026: the display and UI voices are now an editorial pair, replacing the condensed blackletter headline face:
 * Noto Serif Display  All headlines. Inscription = upright tracked capitals; voice = italic, the line that lands.
 * Plus Jakarta Sans   Labels, navigation, buttons, controls and supporting UI text (normal width, not condensed).
 * Kalnia and Mona Sans below are kept for reference but no longer preloaded or used by the type tokens.
 *
 * The system is built to avoid the usual "luxury template" faces
 * (Cinzel, Cormorant, Playfair, Inter):
 *
 * Kalnia      Display. Two voices from one family:
 *             - INSCRIPTION: wide (wdth 125), hairline (wght 200), capitals. Reads like a fort inscription.
 *             - WAR VOICE: normal width, heavy (wght 600), lowercase. The line that lands.
 * Newsreader  Story and body. Italic is the quiet, documentary voice.
 * Mona Sans   Labels, nav, buttons: condensed (wdth 75), uppercase, tracked. Also small UI text.
 * Martian Mono Numbers, passport codes, microchips, the terminal.
 */
export const serifDisplay = localFont({
  src: [
    { path: "../app/fonts/noto-serif-display-latin-wght-normal.woff2", weight: "100 900", style: "normal" },
    { path: "../app/fonts/noto-serif-display-latin-wght-italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-serif-display",
  display: "swap",
  fallback: ["Iowan Old Style", "Georgia", "serif"],
});

export const jakarta = localFont({
  src: "../app/fonts/plus-jakarta-sans-latin-wght-normal.woff2",
  weight: "200 800",
  style: "normal",
  variable: "--font-jakarta",
  display: "swap",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

/**
 * Plus Jakarta Sans italic, split out of `jakarta` on 9 Dec 2026 so it is not preloaded on every page (next/font preloads every
 * file of a font). Only two sans-serif lines are italic: the Pratap photo credit and the unconfirmed campus specs. They use
 * `.t-ui-italic` (app/globals.css). Same file and weight range as before, so the glyphs do not change; the file is fetched
 * only when one of those lines is on the page. Body-serif italic is Newsreader and headline italic is Noto Serif Display.
 */
export const jakartaItalic = localFont({
  src: "../app/fonts/plus-jakarta-sans-latin-wght-italic.woff2",
  weight: "200 800",
  style: "italic",
  variable: "--font-jakarta-italic",
  display: "swap",
  preload: false,
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

export const kalnia = localFont({
  src: "../app/fonts/kalnia-latin-standard-normal.woff2",
  weight: "100 700",
  variable: "--font-kalnia",
  display: "swap",
  preload: false,
  declarations: [{ prop: "font-stretch", value: "100% 125%" }],
});

export const newsreader = localFont({
  src: [
    { path: "../app/fonts/newsreader-latin-wght-normal.woff2", weight: "200 800", style: "normal" },
    { path: "../app/fonts/newsreader-latin-wght-italic.woff2", weight: "200 800", style: "italic" },
  ],
  variable: "--font-newsreader",
  display: "swap",
});

export const mona = localFont({
  src: "../app/fonts/mona-sans-latin-standard-normal.woff2",
  weight: "200 900",
  variable: "--font-mona",
  display: "swap",
  preload: false,
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});

export const martian = localFont({
  src: "../app/fonts/martian-mono-latin-standard-normal.woff2",
  weight: "100 800",
  variable: "--font-martian",
  display: "swap",
  preload: false,
  declarations: [{ prop: "font-stretch", value: "75% 112.5%" }],
});

/** ₹ only, cut from Inter: none of the fonts above include it. */
export const rupee = localFont({
  src: "../app/fonts/inter-rupee-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-rupee",
  display: "swap",
  adjustFontFallback: false,
  preload: false,
  declarations: [{ prop: "unicode-range", value: "U+20B9" }],
});

export const fontVariables = [serifDisplay, jakarta, jakartaItalic, kalnia, newsreader, mona, martian, rupee].map((f) => f.variable).join(" ");

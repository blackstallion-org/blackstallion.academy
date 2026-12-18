import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

/**
 * Security headers (23 Oct 2026). The CSP is an allow-list of origins rather than a nonce policy: nonces would force
 * every page to render dynamically and undo static/partial prerendering, so inline scripts/styles stay allowed while
 * every external origin must be named here. Origins in use: Higgsfield CDN media (CloudFront, images.higgs.ai),
 * Google Fonts (referenced by app/globals.css and Matrix.tsx), Cloudflare Turnstile (only when configured) and the
 * Supabase Storage media bucket (only when NEXT_PUBLIC_MEDIA_BASE_URL is set).
 * 'wasm-unsafe-eval' + blob: workers are required by the Draco decoder used for the 3D models.
 */
import { parseMediaBase } from "./lib/content/media-base.mjs";

const isDev = process.env.NODE_ENV !== "production";
// NEXT_PUBLIC_LOCAL_MEDIA=1 points every FilmImage at the PNG masters in public/media, which .gitignore and .vercelignore keep
// out of deployments: a Vercel build (or `vercel build --prebuilt` on a machine with it in .env.local) would ship a site whose
// stills all 404. Refuse that build instead (17 Nov 2026 audit).
if (process.env.VERCEL === "1" && process.env.NEXT_PUBLIC_LOCAL_MEDIA === "1") {
  throw new Error("NEXT_PUBLIC_LOCAL_MEDIA=1 is for local development only: the PNG masters it loads are not deployed. Unset it for Vercel builds.");
}
/**
 * Model versioning (Marwari cinematic pass, A6). In a production build the hero, mobile and anatomy GLBs are requested as
 * `/models/<name>.glb?v=<hash of the model files>`, and only a versioned URL is served `immutable`; the plain URL keeps its
 * normal revalidation, and `next dev` is untouched. A re-exported model changes the hash, so no one is left with a stale file
 * and the files keep their names.
 */
const MODEL_VERSION = (() => {
  if (isDev) return "";
  try {
    const hash = createHash("sha1");
    for (const f of ["marwari-hero.glb", "marwari-hero-mobile.glb", "marwari-hero-refined.glb", "marwari-hero-mobile-refined.glb", "marwari-anatomy.glb", "riding-gear-high.glb", "riding-gear-low.glb", "riding-tack.glb", "riding-tack-low.glb"]) hash.update(readFileSync(new URL(`./public/models/${f}`, import.meta.url)));
    return hash.digest("hex").slice(0, 10);
  } catch {
    return "";
  }
})();
const SUPABASE_ORIGIN = (() => { try { return new URL(process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "").origin; } catch { return ""; } })();
// Optional: serve stills, models, video and audio from a public Supabase Storage bucket (lib/content/asset.ts, docs/MEDIA_HOSTING.md).
// Empty unless NEXT_PUBLIC_MEDIA_BASE_URL holds a clean https URL; then the site works exactly as before.
const MEDIA_BASE = parseMediaBase(process.env.NEXT_PUBLIC_MEDIA_BASE_URL);
const MEDIA_BASE_URL = MEDIA_BASE ? new URL(MEDIA_BASE) : null;
// Higgsfield CDN media, plus the project's Supabase Storage for images uploaded through the staff console (and the media bucket).
const MEDIA = [...new Set(["https://d8j0ntlcm91z4.cloudfront.net", "https://d2ol7oe51mr4n9.cloudfront.net", "https://images.higgs.ai", SUPABASE_ORIGIN, MEDIA_BASE_URL?.origin].filter(Boolean))];
// 5 Dec 2026 (security audit): the Spline 3D scene component and its package were unused and are gone, and with them the four
// Spline / unpkg origins this policy allowed for images and connections.
// MapTiler serves the satellite map on /schools (style, tiles, glyphs, sprites and its logo) from this one origin.
const MAPTILER = "https://api.maptiler.com";
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' https://challenges.cloudflare.com https://checkout.razorpay.com${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  `img-src 'self' data: blob: ${MEDIA.join(" ")} ${MAPTILER}`,
  // `data:` was added for an inlined video texture in the former Spline scene; kept because media cannot run code.
  `media-src 'self' blob: data: ${MEDIA.join(" ")}`,
  `connect-src 'self' blob: data: ${MEDIA.join(" ")} ${MAPTILER} https://challenges.cloudflare.com https://api.razorpay.com https://lumberjack.razorpay.com${isDev ? " ws: wss:" : ""}`,
  "worker-src 'self' blob:",
  // Razorpay Checkout (the enrolment fee) loads its script from checkout.razorpay.com and opens its own frame.
  // 29 Nov 2026: the YouTube film on /legend was replaced by the self-hosted Marwar Journey, so youtube-nocookie left frame-src.
  "frame-src 'self' https://challenges.cloudflare.com https://api.razorpay.com https://checkout.razorpay.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), accelerometer=(self), gyroscope=(self)" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  ...(isDev ? [] : [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" }]),
];

/** Directories of static files under public/ that pages load (media, video, models, brand art, audio, decoders). */
// "opening" holds the loader's running-rider mask and its six story paintings (about 530 KB, fetched on every page's first paint): until
// 17 Nov 2026 it was missing here, so the platform default (max-age=0, must-revalidate) made every page view ask for all seven again.
const assetDirs = ["animations", "audio", "brand", "draco", "images", "media", "models", "opening", "textures", "video"];

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Next 16 defaults for new projects
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90, 95],
    // next/image may fetch (and resize) stills from the media bucket, and from nowhere else. Only that exact folder, no query strings.
    remotePatterns: MEDIA_BASE_URL
      ? [{ protocol: MEDIA_BASE_URL.protocol.replace(":", ""), hostname: MEDIA_BASE_URL.hostname, port: MEDIA_BASE_URL.port, pathname: `${MEDIA_BASE_URL.pathname.replace(/\/+$/, "")}/**`, search: "" }]
      : [],
    // Test-only switch for scripts/e2e-media.mjs and tests/asset.test.mjs: their stand-in bucket listens on 127.0.0.1, which Next refuses by default.
    ...(process.env.BSAH_ALLOW_LOCAL_IMAGE_HOST === "1" ? { dangerouslyAllowLocalIP: true } : {}),
  },
  // Routes named in the client PDFs → the blueprint's routes (docs/BLUEPRINT.md Part 5)
  poweredByHeader: false,
  env: { NEXT_PUBLIC_MODEL_V: MODEL_VERSION },
  // Admin media uploads go through a server action; Vercel caps request bodies at about 4.5 MB.
  experimental: { serverActions: { bodySizeLimit: "4.5mb" } },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Only the real domain is indexed (owner, 9 Dec 2026): every vercel.app address (previews and the production alias)
      // tells search engines to stay away, so the same pages never compete under two hosts.
      { source: "/:path*", has: [{ type: "host", value: "(?<sub>.*)\\.vercel\\.app" }], headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      // APIs and the sign-in return address are never pages for search engines (robots.txt also disallows them).
      ...["/api/:path*", "/auth/:path*"].map((source) => ({ source, headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] })),
      // The motion lab is the one page that opens the camera (its own origin only; no microphone) and loads the on-device AI runtime.
      { source: "/motion-lab", headers: [{ key: "Permissions-Policy", value: "camera=(self), microphone=(), geolocation=(), payment=(), usb=(), accelerometer=(self), gyroscope=(self)" }] },
      // Files under public/ keep their names when they change, so they are not marked immutable; a day in the browser's
      // cache plus a week of revalidate-in-the-background spares repeat visitors a round trip for every still, clip and
      // model (the platform default for public files is max-age=0, must-revalidate).
      ...assetDirs.map((dir) => ({ source: `/${dir}/:path*`, headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] })),
      // Model URLs carry their content hash (?v=): those are immutable. Listed after the rule above so it wins for them.
      ...(MODEL_VERSION ? [{
        source: "/models/:path*",
        has: [{ type: "query", key: "v", value: MODEL_VERSION }],
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      }] : []),
      // The anatomy exhibit pages ("One conversation. Two bodies." and the brain, spine, muscle and heart plate) are framed by this origin only (the site-wide rule forbids framing).
      ...["/anatomy/dual-body.html", "/anatomy/matrix.html"].map((source) => ({
        source,
        headers: [
          { key: "Content-Security-Policy", value: csp.replace("frame-ancestors 'none'", "frame-ancestors 'self'") },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      })),
    ];
  },
  async redirects() {
    return [
      { source: "/admissions", destination: "/parents", permanent: true },
      { source: "/hubs", destination: "/schools", permanent: true },
      // Chapter 13 directive (29 Nov 2026): the owner calls the network "/schools/network"; the former 01C Gachibowli page folded into 01B.
      { source: "/schools/network", destination: "/schools#network", permanent: false },
      { source: "/schools/zone-01c-gachibowli", destination: "/schools/zone-01b-begumpet", permanent: true },
      { source: "/hub/:slug", destination: "/schools/:slug", permanent: true },
      { source: "/mou-request", destination: "/schools/mou", permanent: true },
      { source: "/command-ai", destination: "/command", permanent: true },
      { source: "/pay", destination: "/parents#fees", permanent: false },
      // 16 Nov 2026: the folklore page merged into The Traditional Lore; the pedagogy story left the lore.
      { source: "/lore", destination: "/journal", permanent: true },
      // 29 Nov 2026 (owner's directive names Chapter 04 "/traditional-lore"): the address leads to the lore page.
      { source: "/traditional-lore", destination: "/journal", permanent: false },
      { source: "/journal/ten-grams-of-rein", destination: "/curriculum", permanent: true },
      // 29 Nov 2026: the owner's directives name the Icons of Valour legends by these short addresses.
      { source: "/lakshmibai", destination: "/story/rani-lakshmibai", permanent: true },
      { source: "/pratap-chetak", destination: "/story/pratap-chetak", permanent: true },
      { source: "/alexander-bucephalus", destination: "/story/alexander-bucephalus", permanent: true },
      // 29 Nov 2026: the printed weekly insert cards (KGN Xerox job sheet 02) say "blackstallion.academy/passport"; it opens the
      // signed-in cadet dashboard with the passport code and QR. Temporary, so the target can change without cached redirects.
      { source: "/passport", destination: "/sovereign", permanent: false },
      // 18 Dec 2026 (chairman's Master Update Document): the NFC business cards open blackstallion.academy/card. Temporary, so the
      // target can change without cached redirects; the utm pair is kept by lib/leads/attribution.ts, so an enquiry from a tap says so.
      { source: "/card", destination: "/?utm_source=nfc&utm_medium=card", permanent: false },
      // Chapter 16 directive (30 Nov 2026): the inaugural fixtures lost their dates, and their addresses lost the years
      // (lib/content/records.ts `retiredTournamentSlugs`; tests/act3-close.test.mjs keeps the two lists in step).
      { source: "/tournaments/governors-cup-2026", destination: "/tournaments/governors-cup", permanent: true },
      { source: "/tournaments/hyderabad-interschool-2026", destination: "/tournaments/hyderabad-interschool", permanent: true },
      { source: "/tournaments/junior-lancers-2027", destination: "/tournaments/junior-lancers", permanent: true },
    ];
  },
};

export default nextConfig;

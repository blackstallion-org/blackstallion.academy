import type { MetadataRoute } from "next";
import { indexingAllowed, SITE_URL } from "@/lib/seo/site";

/**
 * Indexing rules (owner's decision, 9 Dec 2026): the production deployment is indexed; preview and local builds are not
 * (lib/seo/site.ts → indexingAllowed). NEXT_PUBLIC_ALLOW_INDEXING=0 in Vercel takes the whole site out again.
 */
export default function robots(): MetadataRoute.Robots {
  if (!indexingAllowed()) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  return {
    // Signed-in areas, passport token links (/p/<token>), APIs, test benches and development previews stay out of search
    // engines too (security audit, 5 Dec 2026). Robots is advice, not protection: each of these checks the session on the server.
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/schools/access", "/schools/mou", "/schools/apply", "/careers/apply", "/partners/apply", "/verify/", "/admin", "/auth/",
          "/account", "/enroll", "/sovereign", "/login", "/p/", "/api/", "/dev/", "/stills", "/motion-lab",
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}

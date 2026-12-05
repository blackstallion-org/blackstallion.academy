import type { MetadataRoute } from "next";

/**
 * Indexing rules. Set NEXT_PUBLIC_ALLOW_INDEXING=1 only on the approved production deployment; every preview, staging
 * or local build is kept out of search engines so draft content and sample data are never indexed by accident.
 */
export default function robots(): MetadataRoute.Robots {
  if (process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "1") {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  return {
    // Signed-in areas, passport token links (/p/<token>), APIs and development previews stay out of search engines too
    // (security audit, 5 Dec 2026). Robots is advice, not protection: each of these checks the session on the server.
    rules: [{ userAgent: "*", allow: "/", disallow: ["/schools/access", "/schools/mou", "/verify/", "/admin", "/auth/", "/account", "/enroll", "/sovereign", "/p/", "/api/", "/dev/"] }],
    sitemap: "https://blackstallion.academy/sitemap.xml",
    host: "https://blackstallion.academy",
  };
}

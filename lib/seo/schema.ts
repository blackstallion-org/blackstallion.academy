import { director } from "@/lib/content/director";
import { corridors, entity, liveSocial } from "@/lib/content/site";
import { absoluteUrl, SITE_NAME, SITE_SHORT_NAME, SITE_URL } from "@/lib/seo/site";

/**
 * Structured data (schema.org JSON-LD) built only from facts the site already prints (lib/content). Nothing here may be
 * invented for search engines: no street address, ratings, prices or event dates until the owner supplies them (docs/SEO.md
 * lists what to add once they exist). Hyderabad is the only place named (owner, 29 Nov 2026). Since 18 Dec 2026 (chairman's
 * message): the official telephone, printed in the footer and on /contact, and `sameAs` for the social profiles that are live.
 */

type Json = Record<string, unknown>;

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const email = corridors.find((c) => c.id === "general")?.email;

/** The academy itself, for the home page. */
export function organizationJsonLd(): Json {
  return {
    "@context": "https://schema.org",
    // An academy and the place it teaches riding (SportsActivityLocation is a LocalBusiness), so local searches can match it.
    "@type": ["EducationalOrganization", "SportsActivityLocation"],
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    alternateName: [SITE_SHORT_NAME, "BSAH"],
    legalName: "The Black Stallion Academy of Horsemanship Private Limited",
    url: `${SITE_URL}/`,
    logo: absoluteUrl("/icon.png"),
    image: absoluteUrl("/opengraph-image.png"),
    description:
      "An equestrian academy for school-age children in India: horse riding, classical horsemanship and tent pegging, taught by former cavalry instructors on Marwari horses.",
    slogan: `${entity.motto} (${entity.mottoEn})`,
    ...(email ? { email } : {}),
    telephone: entity.phone,
    ...(liveSocial().length ? { sameAs: liveSocial().map((p) => p.url) } : {}),
    address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressRegion: "Telangana", addressCountry: "IN" },
    areaServed: { "@type": "Country", name: "India" },
    founder: { "@type": "Person", name: director.name, jobTitle: director.title, url: absoluteUrl("/director") },
    parentOrganization: { "@type": "Organization", name: "Vicarius Infinitum Holdings Private Limited" },
    knowsAbout: ["Horse riding", "Horse riding for children", "Equestrian education", "Classical horsemanship", "Tent pegging", "Marwari horse"],
  };
}

/** The site, on every page: lets search engines tie the brand names to this domain. */
export function websiteJsonLd(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    alternateName: [SITE_SHORT_NAME, "BSAH", "blackstallion.academy"],
    url: `${SITE_URL}/`,
    inLanguage: "en-IN",
    publisher: { "@id": ORGANIZATION_ID },
  };
}

/** A trail from the home page to a nested page: [["Journal", "/journal"], ["Post title", "/journal/slug"]]. */
export function breadcrumbJsonLd(trail: [name: string, path: string][]): Json {
  const items = [["Home", "/"] as [string, string], ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: absoluteUrl(path) })),
  };
}

/** A journal post. Its date is the one the post itself shows. */
export function articleJsonLd(post: { title: string; description: string; path: string; date?: string; image?: string }): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    mainEntityOfPage: absoluteUrl(post.path),
    url: absoluteUrl(post.path),
    ...(post.date ? { datePublished: post.date } : {}),
    image: post.image ? absoluteUrl(post.image) : absoluteUrl("/opengraph-image.png"),
    inLanguage: "en-IN",
    author: { "@id": ORGANIZATION_ID, "@type": "Organization", name: SITE_NAME },
    publisher: { "@id": ORGANIZATION_ID, "@type": "Organization", name: SITE_NAME, logo: absoluteUrl("/icon.png") },
  };
}

/** Serialises JSON-LD for a <script> tag; `<` is escaped so no string can close the tag. */
export const serializeJsonLd = (data: Json) => JSON.stringify(data).replace(/</g, "\\u003c");

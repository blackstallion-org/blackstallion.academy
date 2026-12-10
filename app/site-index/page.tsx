import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/lib/content/journal";
import { siteIndexSections } from "@/lib/content/site";

export const metadata: Metadata = {
  title: "Site Index",
  description:
    "Every page of the Black Stallion Academy of Horsemanship in one list: the eighteen chapters, the heritage scrolls, the journal and the small print.",
  alternates: { canonical: "/site-index" },
};

/**
 * The site index (SEO pass, 9 Dec 2026): every public page as a plain link, built from lib/content/site.ts like every menu.
 * The header menus open only on a click; this page and the footer give search engines (and anyone without scripts) a path
 * to every page.
 */
export default function SiteIndexPage() {
  const sections = siteIndexSections();
  return (
    <article className="gutter mx-auto max-w-4xl pb-[clamp(6rem,14vh,12rem)] pt-32">
      <p className="label text-brass">Site index</p>
      <h1 className="t-voice mt-4 text-display-2 text-bone">Every page, in one place.</h1>
      {sections.map((s, i) => (
        <section key={s.heading} className="mt-12" aria-labelledby={`si-${i}`}>
          <h2 id={`si-${i}`} className="label text-brass">
            {s.heading}
          </h2>
          <ul className="mt-4 grid gap-x-8 gap-y-1 sm:grid-cols-2">
            {s.links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} prefetch={false} className="t-ui flex gap-3 py-1.5 text-sand hover:text-gold">
                  {l.n ? <span className="font-mono text-xs leading-6 text-dust">{String(l.n).padStart(2, "0")}</span> : null}
                  {l.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section className="mt-12" aria-labelledby="si-journal">
        <h2 id="si-journal" className="label text-brass">
          The journal
        </h2>
        <ul className="mt-4 grid gap-x-8 gap-y-1 sm:grid-cols-2">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={`/journal/${p.slug}`} prefetch={false} className="t-ui block py-1.5 text-sand hover:text-gold">
                {p.title.join(" ")}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}

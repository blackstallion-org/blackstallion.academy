import { JsonLd } from "@/components/seo/JsonLd";
import { reels, subpages } from "@/lib/content/site";
import { breadcrumbJsonLd } from "@/lib/seo/schema";

/**
 * Breadcrumb structured data for a page inside a chapter (lib/content/site.ts → subpages), or for a detail page under a
 * listing (`parent`). Search engines show the trail under the result; nothing is drawn on the page.
 */
export function ChapterBreadcrumb({ path, title, parent }: { path: string; title?: string; parent?: { title: string; href: string } }) {
  const sub = subpages.find((s) => s.href === path);
  const chapter = parent ?? (sub ? reels.find((r) => r.href === sub.chapter) : undefined);
  const name = title ?? sub?.title ?? path;
  const trail: [string, string][] = chapter ? [[chapter.title, chapter.href], [name, path]] : [[name, path]];
  return <JsonLd data={breadcrumbJsonLd(trail)} />;
}

import { serializeJsonLd } from "@/lib/seo/schema";

/** One schema.org block (lib/seo/schema.ts builds them). A Server Component: the data is in the HTML crawlers read. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}

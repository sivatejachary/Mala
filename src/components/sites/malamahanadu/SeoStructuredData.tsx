import { buildStructuredDataJsonLd } from "@/lib/seo";

/**
 * Renders Schema.org Organization, WebSite, and FAQPage JSON-LD
 * directly in HTML for Google search indexing and rich snippets.
 */
export function SeoStructuredData() {
  const payload = buildStructuredDataJsonLd();

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}

import { buildStructuredDataJsonLd } from "@/lib/seo";

function safeSerializeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

/**
 * Renders Schema.org Organization, WebSite, and FAQPage JSON-LD
 * directly in HTML for Google search indexing and rich snippets.
 */
export function SeoStructuredData() {
  const payload = buildStructuredDataJsonLd();

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeSerializeJsonLd(payload) }}
    />
  );
}

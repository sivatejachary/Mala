import type { Metadata } from "next";
import {
  CONTACT_INFO,
  DIGITAL_MOVEMENT_CHARTER,
  GOVERNMENT_SCHEMES,
  REGIONAL_INITIATIVES,
  SITE_ASSETS,
} from "@/lib/malamahanadu-data";
import {
  DIGITAL_MOVEMENT_CHARTER_EN,
  GOVERNMENT_SCHEMES_EN,
  REGIONAL_INITIATIVES_EN,
} from "@/lib/malamahanadu-data-en";
import { getCmsOverrides } from "@/lib/server/repositories";

const DEFAULT_PRODUCTION_URL = "https://www.malamahanadu.org";

/**
 * Resolves the canonical public origin for sitemaps, robots.txt,
 * canonical links, and OpenGraph social cards.
 */
export function getSiteUrl(): string {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL.trim()}`
      : "");

  const raw = (configured || DEFAULT_PRODUCTION_URL).replace(/\/+$/, "");
  if (/^https?:\/\//i.test(raw)) return raw;
  return `https://${raw}`;
}

/**
 * Returns the optional Google Search Console verification token set via
 * NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION.
 */
export function getGoogleVerificationToken(): string | undefined {
  const token = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
  return token ? token : undefined;
}

export const CORE_SEO_KEYWORDS: string[] = [
  "Mala",
  "Mahanadu",
  "Mala Mahanadu",
  "MalaMahanadu",
  "malamahanadu.org",
  "Mala Mahanadu Official",
  "Mala Mahanadu Official Website",
  "మాల",
  "మహానాడు",
  "మాల మహానాడు",
  "మాలమహానాడు",
  "మాల మహానాడు అధికారిక వెబ్‌సైట్",
  "Mala Mahanadu Telangana",
  "Mala Mahanadu Andhra Pradesh",
  "Mala Mahanadu Hyderabad",
  "Mala Mahanadu India",
  "G. Chennaiah Mala Mahanadu",
  "జి. చెన్నయ్య మాల మహానాడు",
  "P.V. Rao Mala Mahanadu",
  "పి.వి. రావు మాల మహానాడు",
  "Dr. Ranjith Kumar Manda",
  "డా. రంజిత్ కుమార్ మంద",
  "Burugula Venkateswarlu",
  "Bhaindla Srinivas",
  "భైండ్ల శ్రీనివాస్",
  "మాల జాతి డేటా డిజిటల్ ప్లాట్‌ఫామ్",
  "Mala Mahanadu Membership Digital ID Card",
  "మాల మహానాడు సభ్యత్వం",
  "మాలల సింహ గర్జన",
  "Mala Maha Dharna Indira Park Hyderabad",
  "SC Categorisation Roster Points",
  "Mala Awareness & Knowledge Centre",
  "SC Welfare Schemes Telangana & Andhra Pradesh",
  "Ambedkarite Organization India",
  "Regd No 2377/1997",
];

interface RouteMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
}

export function toAbsoluteAssetUrl(
  urlOrPath: string,
  siteUrl = getSiteUrl(),
): string {
  if (/^https?:\/\//i.test(urlOrPath)) return urlOrPath;
  const normalizedPath = urlOrPath.startsWith("/") ? urlOrPath : `/${urlOrPath}`;
  return `${siteUrl}${normalizedPath}`;
}

/**
 * Generates consistent bilingual OpenGraph, Twitter, canonical, and Googlebot
 * metadata for any route in the portal.
 */
export function buildRouteMetadata({
  title,
  description,
  path,
  keywords = [],
  noIndex = false,
}: RouteMetadataInput): Metadata {
  const canonicalPath = path.startsWith("/") ? path : `/${path}`;
  const fullUrl = `${getSiteUrl()}${canonicalPath === "/" ? "" : canonicalPath}`;

  return {
    title,
    description,
    keywords: Array.from(new Set([...CORE_SEO_KEYWORDS, ...keywords])),
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${title} | మాల మహానాడు (Mala Mahanadu)`,
      description,
      url: fullUrl,
      siteName: "మాల మహానాడు | Mala Mahanadu",
      locale: "te_IN",
      alternateLocale: ["en_IN"],
      type: "website",
      images: [
        {
          url: toAbsoluteAssetUrl(SITE_ASSETS.heroBannerPrimary),
          width: 1024,
          height: 576,
          alt: "మాల మహానాడు — Mala Mahanadu Official Portal",
        },
        {
          url: toAbsoluteAssetUrl("/icon-512.png"),
          width: 512,
          height: 512,
          alt: "Mala Mahanadu (మాల మహానాడు) Official Logo",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Mala Mahanadu`,
      description,
      images: [toAbsoluteAssetUrl(SITE_ASSETS.heroBannerPrimary)],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false,
          },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}

export const ROUTE_SEO: Record<string, RouteMetadataInput> = {
  "/about": {
    path: "/about",
    title: "మాల మహానాడు గురించి | About Mala Mahanadu — Vision, Mission & 5 Core Activities",
    description:
      "మాల మహానాడు (Regd. 2377/1997) లక్ష్యం, ఆశయం, 5 ప్రధాన కార్యక్రమాలు, 1997 నుండి సామాజిక న్యాయ పోరాట చరిత్ర మరియు డిజిటల్ డేటా ఉద్యమం.",
    keywords: [
      "About Mala Mahanadu",
      "మాల మహానాడు చరిత్ర",
      "Mala Mahanadu Vision Mission Core Activities",
      "Sri P.V. Rao Founder Mala Mahanadu",
    ],
  },
  "/key-persons": {
    path: "/key-persons",
    title: "ప్రధాన నాయకులు | Key Leaders — G. Chennaiah, Dr. Ranjith Kumar Manda & State Committee",
    description:
      "జాతీయ అధ్యక్షులు జి. చెన్నయ్య (G. Chennaiah), రాష్ట్ర అధ్యక్షులు బూరుగుల వెంకటేశ్వర్లు, రాష్ట్ర ప్రధాన కార్యదర్శి డా. రంజిత్ కుమార్ మంద (JNTUH-JAC), గ్రేటర్ హైదరాబాద్ అధ్యక్షులు భైండ్ల శ్రీనివాస్ మరియు మాల మహానాడు ప్రధాన నాయకత్వ వివరాలు.",
    keywords: [
      "G. Chennaiah National President",
      "జి. చెన్నయ్య మాల మహానాడు",
      "Dr. Ranjith Kumar Manda JNTUH JAC",
      "Bhaindla Srinivas Greater Hyderabad Mala Mahanadu",
      "భైండ్ల శ్రీనివాస్ గ్రేటర్ హైదరాబాద్ అధ్యక్షులు",
      "Mala Mahanadu Leadership",
    ],
  },
  "/important-persons": {
    path: "/important-persons",
    title: "ముఖ్య నాయకులు & విభాగాల అధ్యక్షులు | Important Persons & Wing Leaders — V. Sudhakar & M. Sarla",
    description:
      "మాల మహానాడు యువజన విభాగం అధ్యక్షులు వి. సుధాకర్ (V. Sudhakar), మహిళా విభాగం అధ్యక్షురాలు ఎం. సరళ (M. Sarla) మరియు విభాగాల ముఖ్య నాయకుల వివరాలు.",
    keywords: [
      "V. Sudhakar Youth Wing President",
      "వి. సుధాకర్ యువజన విభాగం అధ్యక్షులు",
      "M. Sarla Women Wing President",
      "ఎం. సరళ మహిళా విభాగం అధ్యక్షురాలు",
      "Mala Mahanadu Important Persons",
    ],
  },
  "/district-persons": {
    path: "/district-persons",
    title: "జిల్లా అధ్యక్షులు & కమిటీలు | District Presidents Directory (Telangana & AP)",
    description:
      "తెలంగాణ 33 జిల్లాలు & ఆంధ్రప్రదేశ్ 28 జిల్లాల మాల మహానాడు అధ్యక్షులు, మండల కమిటీలు మరియు స్థానిక ప్రజా సహాయ కేంద్రాలు.",
    keywords: [
      "Mala Mahanadu District Presidents",
      "తెలంగాణ మాల మహానాడు జిల్లా అధ్యక్షులు",
      "Andhra Pradesh Mala Mahanadu Leaders",
    ],
  },
  "/knowledge-centre": {
    path: "/knowledge-centre",
    title: "మాల అవగాహన & విజ్ఞాన కేంద్రం | Mala Awareness & Knowledge Centre",
    description:
      "SC రాజ్యాంగ హక్కులు (Articles 15, 16, 17, 338), SC/ST PoA చట్టం, ePASS/జ్ఞానభూమి స్కాలర్‌షిప్‌లు, 5 ప్రధాన కార్యక్రమాలు & డిజిటల్ డేటా మార్గదర్శి.",
    keywords: [
      "Mala Awareness Knowledge Centre",
      "మాల అవగాహన విజ్ఞాన కేంద్రం",
      "SC ST Constitutional Rights Scholarships ePASS Jnanabhumi",
    ],
  },
  "/gallery": {
    path: "/gallery",
    title: "ఫోటో & వీడియో గ్యాలరీ | Photo & Video Gallery — మాలల సింహ గర్జన & సభలు",
    description:
      "ట్యాంక్ బండ్ అంబేద్కర్ విగ్రహం వద్ద మాలల సింహ గర్జన పోస్టర్ ఆవిష్కరణ, జేఎన్‌టీయూహెచ్ ఉద్యోగుల సత్కారం, మహాసభ HD వీడియో & జిల్లాల పర్యటన చిత్రాలు.",
    keywords: [
      "Mala Mahanadu Photos Videos",
      "మాలల సింహ గర్జన వీడియో",
      "Tank Bund Ambedkar Statue Rally Photos",
    ],
  },
  "/social-media": {
    path: "/social-media",
    title: "సోషల్ మీడియా అప్‌డేట్లు | Social Media Updates — Instagram, Facebook, YouTube & X",
    description:
      "అధికారిక మాల మహానాడు Instagram (@malamahanadu_org), Facebook (malamahanadu.org), YouTube (@Malamahanadu-l5d) మరియు X (@malamahanadu5) ప్రత్యక్ష పోస్టులు, వీడియోలు, రీల్స్ మరియు ప్రకటనలు.",
    keywords: [
      "Mala Mahanadu Social Media",
      "Mala Mahanadu YouTube Instagram Facebook X",
      "మాల మహానాడు సోషల్ మీడియా",
    ],
  },
  "/membership": {
    path: "/membership",
    title: "సభ్యత్వ నమోదు & డిజిటల్ ఐడీ కార్డు | Digital Membership Registration (2026–2028)",
    description:
      "ఆధార్-ఆధారిత మాల జాతి కుటుంబ సభ్యత్వ నమోదు, 73 సంస్థాగత హోదాలు మరియు తక్షణ క్యూఆర్ (QR) డిజిటల్ ఐడీ కార్డు డౌన్‌లోడ్.",
    keywords: [
      "Mala Mahanadu Membership Registration",
      "Mala Mahanadu Digital ID Card",
      "మాల మహానాడు సభ్యత్వం 2026",
    ],
  },
  "/complaints": {
    path: "/complaints",
    title: "ప్రజా సేవలు & ఫిర్యాదుల నమోదు | Support & Public Grievance Cell (24/7)",
    description:
      "విద్యార్థి స్కాలర్‌షిప్, ఉద్యోగ, రైతు/వ్యవసాయ, వైద్య మరియు సామాజిక సంక్షేమ సమస్యలను పూర్తి గోప్యతతో 24/7 మానిటరింగ్ బృందానికి నమోదు చేయండి.",
    keywords: [
      "Mala Mahanadu 24/7 Support Desk",
      "Student Scholarship Farmer Medical Aid Grievance",
      "మాల మహానాడు ఫిర్యాదుల విభాగం",
    ],
  },
  "/track": {
    path: "/track",
    title: "దరఖాస్తు & సమస్యల ట్రాకర్ | Privacy-Safe Application & Support Tracker",
    description:
      "మీ రిఫరెన్స్ ఐడీ & మొబైల్ నంబరుతో స్కాలర్‌షిప్, ఉద్యోగ, రైతు లేదా వైద్య సహాయ దరఖాస్తు ఎక్కడ ఉందో వ్యక్తిగత & వైద్య వివరాలు గోప్యంగా ఉంచి ట్రాక్ చేయండి.",
    keywords: [
      "Mala Mahanadu Application Tracker",
      "Track Grievance Status Privately",
      "దరఖాస్తు ట్రాకింగ్ మాల మహానాడు",
    ],
  },
  "/donations": {
    path: "/donations",
    title: "విరాళాలు & సమాజ సేవా సహాయం | Support & Donations",
    description:
      "మాల సమాజ విద్య, వైద్యం, పేద కుటుంబాల సంక్షేమం మరియు ప్రజా చైతన్య కార్యక్రమాల కోసం పారదర్శక విరాళాలు అందించండి.",
    keywords: ["Mala Mahanadu Donations", "మాల మహానాడు విరాళాలు"],
  },
  "/verify": {
    path: "/verify",
    title: "సభ్యుని గుర్తింపు తనిఖీ | Verify Mala Mahanadu Member QR ID",
    description:
      "అధికారిక మాల మహానాడు డిజిటల్ సభ్యత్వ ఐడీ కార్డు & క్యూఆర్ కోడ్ ప్రామాణికతను ఆన్‌లైన్‌లో తనిఖీ చేయండి.",
    keywords: ["Verify Mala Mahanadu Member ID", "Mala Mahanadu QR Verification"],
  },
  "/privacy-policy": {
    path: "/privacy-policy",
    title: "గోప్యతా విధానం | Privacy Policy",
    description: "మాల మహానాడు సభ్యులు, దాతలు మరియు ఫిర్యాదుదారుల గోప్యతా రక్షణ విధానం.",
    keywords: ["Mala Mahanadu Privacy Policy"],
  },
  "/terms-of-service": {
    path: "/terms-of-service",
    title: "సేవా నిబంధనలు | Terms of Service",
    description: "మాల మహానాడు డిజిటల్ పోర్టల్ మరియు సభ్యత్వ ఐడీ కార్డు నియమ నిబంధనలు.",
    keywords: ["Mala Mahanadu Terms of Service"],
  },
  "/sitemap": {
    path: "/sitemap",
    title: "సైట్‌మ్యాప్ | Website Sitemap",
    description: "మాల మహానాడు ప్రజా పోర్టల్‌లోని అన్ని విభాగాలు మరియు పేజీల పూర్తి జాబితా.",
    keywords: ["Mala Mahanadu Sitemap"],
  },
  "/admin": {
    path: "/admin",
    title: "Admin Panel",
    description: "Mala Mahanadu administrative dashboard.",
    noIndex: true,
  },
  "/admin-login": {
    path: "/admin-login",
    title: "Admin Login",
    description: "Authorized login for Mala Mahanadu administrators.",
    noIndex: true,
  },
};

export function getRouteMetadata(path: keyof typeof ROUTE_SEO): Metadata {
  const cfg = ROUTE_SEO[path];
  return buildRouteMetadata(cfg);
}

export async function getNoticeMetadata(rawId: string): Promise<Metadata> {
  let id = rawId;
  try {
    id = decodeURIComponent(rawId);
  } catch {
    id = rawId;
  }

  let gov = GOVERNMENT_SCHEMES.find((s) => s.id === id);
  let govEn = GOVERNMENT_SCHEMES_EN.find((s) => s.id === id);
  let init = REGIONAL_INITIATIVES.find((i) => i.id === id);
  let initEn = REGIONAL_INITIATIVES_EN.find((i) => i.id === id);

  try {
    const overrides = await getCmsOverrides();
    if (overrides.te.governmentSchemes) {
      gov = overrides.te.governmentSchemes.find((s) => s.id === id) ?? gov;
    }
    if (overrides.en.governmentSchemes) {
      govEn = overrides.en.governmentSchemes.find((s) => s.id === id) ?? govEn;
    }
    if (overrides.te.regionalInitiatives) {
      init = overrides.te.regionalInitiatives.find((i) => i.id === id) ?? init;
    }
    if (overrides.en.regionalInitiatives) {
      initEn = overrides.en.regionalInitiatives.find((i) => i.id === id) ?? initEn;
    }
  } catch {
    // Ignore DB fallback failures during metadata extraction
  }

  const found = Boolean(gov || govEn || init || initEn);
  const title = gov?.headline ?? govEn?.headline ?? init?.title ?? initEn?.title ?? "పథక & కార్యక్రమ ప్రకటన";
  const description =
    gov?.benefitSummary ??
    govEn?.benefitSummary ??
    init?.description ??
    initEn?.description ??
    "మాల మహానాడు ప్రభుత్వ సంక్షేమ పథకాలు, స్కాలర్‌షిప్‌లు మరియు కార్యక్రమాల అధికారిక ప్రకటన వివరాలు.";

  return buildRouteMetadata({
    path: `/notices/${encodeURIComponent(id)}`,
    title,
    description,
    keywords: [title, govEn?.headline ?? "", initEn?.title ?? ""].filter(Boolean),
    noIndex: !found,
  });
}

/**
 * Builds valid Schema.org JSON-LD graph containing Organization, WebSite,
 * and FAQPage entities (indexed by Google for rich results & Sitelinks search).
 */
export function buildStructuredDataJsonLd() {
  const siteUrl = getSiteUrl();

  const faqEntities = [
    ...DIGITAL_MOVEMENT_CHARTER.cards.map((card) => ({
      "@type": "Question",
      name: card.title,
      acceptedAnswer: {
        "@type": "Answer",
        text: [card.subtitle, ...card.points, card.highlightNote]
          .filter(Boolean)
          .join(" "),
      },
    })),
    ...DIGITAL_MOVEMENT_CHARTER_EN.cards.map((card) => ({
      "@type": "Question",
      name: card.title,
      acceptedAnswer: {
        "@type": "Answer",
        text: [card.subtitle, ...card.points, card.highlightNote]
          .filter(Boolean)
          .join(" "),
      },
    })),
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "NGO",
        "@id": `${siteUrl}/#organization`,
        name: "Mala Mahanadu (మాల మహానాడు)",
        legalName: "Mala Mahanadu",
        alternateName: [
          "Mala Mahanadu",
          "MalaMahanadu",
          "మాల మహానాడు",
          "మాలమహానాడు",
          "Mala Mahanadu Official",
          "Mala Mahanadu Telangana",
          "Mala Mahanadu Andhra Pradesh",
          "Mala Mahanadu Regd. 2377/1997",
        ],
        identifier: "Regd. No. 2377/1997",
        url: siteUrl,
        sameAs: [
          "https://www.facebook.com/malamahanadu.org",
          "https://www.instagram.com/malamahanadu_org/",
          "https://www.youtube.com/@Malamahanadu-l5d",
          "https://x.com/malamahanadu5",
        ],
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}/icon-512.png`,
          width: 512,
          height: 512,
        },
        image: toAbsoluteAssetUrl(SITE_ASSETS.heroBannerPrimary, siteUrl),
        description:
          "Official Mala Mahanadu (మాల మహానాడు / MalaMahanadu, Regd. No. 2377/1997) community organization led by National President G. Chennaiah & State General Secretary Dr. Ranjith Kumar Manda across Telangana and Andhra Pradesh for Mala community constitutional rights, SC welfare, education, Digital Membership ID, and 24/7 public support.",
        knowsAbout: [
          "Mala Community Welfare & Empowerment",
          "SC Categorisation & Roster Points Justice",
          "Constitutional Rights & Dr. B. R. Ambedkar Ideology",
          "Telangana & Andhra Pradesh SC Welfare Schemes",
          "Digital Community Membership ID & 24/7 Grievance Support",
        ],
        email: CONTACT_INFO.generalEmail,
        telephone: CONTACT_INFO.phone,
        foundingDate: "1997",
        founder: {
          "@type": "Person",
          name: "Sri P.V. Rao Garu",
        },
        member: [
          {
            "@type": "Person",
            name: "G. Chennaiah",
            jobTitle: "National President, Mala Mahanadu",
          },
          {
            "@type": "Person",
            name: "Burugula Venkateswarlu",
            jobTitle: "State President, Mala Mahanadu",
          },
          {
            "@type": "Person",
            name: "Dr. Ranjith Kumar Manda",
            jobTitle: "State General Secretary & Chairman JNTUH-JAC",
          },
          {
            "@type": "Person",
            name: "P. Koteswara Rao",
            jobTitle: "President – Govt. Employees Association, Mala Mahanadu",
          },
          {
            "@type": "Person",
            name: "Bhaindla Srinivas",
            jobTitle: "President – Greater Hyderabad, Mala Mahanadu",
          },
          {
            "@type": "Person",
            name: "V. Sudhakar",
            jobTitle: "President – Youth Wing, Mala Mahanadu",
          },
          {
            "@type": "Person",
            name: "M. Sarla",
            jobTitle: "President – Women's Wing, Mala Mahanadu",
          },
        ],
        areaServed: [
          { "@type": "State", name: "Telangana" },
          { "@type": "State", name: "Andhra Pradesh" },
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "8-2-682-32/125, Road No. 13, Opp: Ministers Quarters, Banjara Hills",
          addressLocality: "Hyderabad",
          addressRegion: "Telangana",
          postalCode: "500034",
          addressCountry: "IN",
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: CONTACT_INFO.phone,
          email: CONTACT_INFO.generalEmail,
          contactType: "customer support",
          areaServed: "IN",
          availableLanguage: ["Telugu", "English"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Mala Mahanadu",
        alternateName: [
          "మాల మహానాడు",
          "MalaMahanadu",
          "మాలమహానాడు",
          "Mala Mahanadu Official Portal",
          "Mala Mahanadu Telangana & Andhra Pradesh",
        ],
        inLanguage: ["te-IN", "en-IN"],
        publisher: { "@id": `${siteUrl}/#organization` },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${siteUrl}/knowledge-centre?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "ItemList",
        "@id": `${siteUrl}/#site-navigation`,
        name: "Mala Mahanadu Key Portal Sections",
        itemListElement: [
          { "@type": "SiteNavigationElement", position: 1, name: "About Mala Mahanadu (మాల మహానాడు గురించి)", url: `${siteUrl}/about` },
          { "@type": "SiteNavigationElement", position: 2, name: "Digital Membership & ID Card (సభ్యత్వ నమోదు)", url: `${siteUrl}/membership` },
          { "@type": "SiteNavigationElement", position: 3, name: "Key Leaders (ప్రధాన నాయకులు)", url: `${siteUrl}/key-persons` },
          { "@type": "SiteNavigationElement", position: 4, name: "Important Persons & Wing Leaders (ముఖ్య నాయకులు)", url: `${siteUrl}/important-persons` },
          { "@type": "SiteNavigationElement", position: 5, name: "District Presidents (జిల్లా అధ్యక్షులు)", url: `${siteUrl}/district-persons` },
          { "@type": "SiteNavigationElement", position: 6, name: "Knowledge Centre (విజ్ఞాన కేంద్రం)", url: `${siteUrl}/knowledge-centre` },
          { "@type": "SiteNavigationElement", position: 7, name: "24/7 Public Grievance Cell (ఫిర్యాదులు & సేవలు)", url: `${siteUrl}/complaints` },
          { "@type": "SiteNavigationElement", position: 8, name: "Application Tracker (దరఖాస్తు ట్రాకర్)", url: `${siteUrl}/track` },
          { "@type": "SiteNavigationElement", position: 9, name: "Social Media Updates (సోషల్ మీడియా)", url: `${siteUrl}/social-media` },
          { "@type": "SiteNavigationElement", position: 10, name: "Photo & Video Gallery (గ్యాలరీ)", url: `${siteUrl}/gallery` },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq`,
        mainEntity: faqEntities,
      },
    ],
  };
}

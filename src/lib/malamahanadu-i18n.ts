import type {
  CmsOverridesState,
  ComplaintRecord,
  ComplaintStatus,
  DonationRecord,
  DonationStatus,
  GalleryMediaItem,
  MemberRecord,
  MemberStatus,
  PortalLocale,
  PortalRegion,
} from "@/types/malamahanadu";
import {
  AD_BANNERS,
  ADMIN_STATES,
  ANDHRA_PRADESH_DISTRICTS,
  ANDHRA_PRADESH_MANDALS_BY_DISTRICT,
  BANK_DETAILS,
  CANCELLATION_RULES,
  COMPLAINT_INFO_BULLETS,
  CONTACT_INFO,
  CORE_ACTIVITIES,
  DESIGNATIONS,
  DESIGNATION_GROUPS,
  DIGITAL_MOVEMENT_CHARTER,
  DISTRICT_PRESIDENTS,
  DONATION_IMPACT_CARDS,
  GOOGLE_FORMS,
  HERO_SLIDES,
  HISTORICAL_ACCORDIONS,
  IMPORTANT_PERSONS,
  INITIAL_GALLERY_ITEMS,
  INITIAL_POLL,
  KEY_ELEMENTS,
  KEY_LEADERS,
  KNOWLEDGE_CENTRE_ARTICLES,
  MEMBERSHIP_STATES,
  MEMBERSHIP_WHY_JOIN,
  NEWS_ARTICLES,
  ORGANIZATION_OBJECTIVE,
  PILLAR_SHOWCASE,
  PRIMARY_NAV,
  GOVERNMENT_SCHEMES,
  REGIONAL_INITIATIVES,
  SEED_COMPLAINTS,
  SEED_DONATIONS,
  SEED_MEMBERS,
  SITE_BRAND,
  SOCIAL_CHANNELS,
  TELANGANA_DISTRICTS,
  TELANGANA_MANDALS_BY_DISTRICT,
  TESTIMONIALS,
  TICKER_HEADLINES,
  VISION_MISSION,
} from "@/lib/malamahanadu-data";
import {
  AD_BANNERS_EN,
  ADMIN_STATES_EN,
  ANDHRA_PRADESH_DISTRICTS_EN,
  ANDHRA_PRADESH_MANDALS_BY_DISTRICT_EN,
  BANK_DETAILS_EN,
  CANCELLATION_RULES_EN,
  COMPLAINT_INFO_BULLETS_EN,
  CONTACT_INFO_EN,
  CORE_ACTIVITIES_EN,
  DESIGNATIONS_EN,
  DESIGNATION_GROUPS_EN,
  DIGITAL_MOVEMENT_CHARTER_EN,
  DISTRICT_PRESIDENTS_EN,
  DONATION_IMPACT_CARDS_EN,
  GOOGLE_FORMS_EN,
  HERO_SLIDES_EN,
  HISTORICAL_ACCORDIONS_EN,
  IMPORTANT_PERSONS_EN,
  INITIAL_GALLERY_ITEMS_EN,
  INITIAL_POLL_EN,
  KEY_ELEMENTS_EN,
  KEY_LEADERS_EN,
  KNOWLEDGE_CENTRE_ARTICLES_EN,
  MEMBERSHIP_STATES_EN,
  MEMBERSHIP_WHY_JOIN_EN,
  NEWS_ARTICLES_EN,
  ORGANIZATION_OBJECTIVE_EN,
  PILLAR_SHOWCASE_EN,
  PRIMARY_NAV_EN,
  GOVERNMENT_SCHEMES_EN,
  REGIONAL_INITIATIVES_EN,
  SEED_COMPLAINTS_EN,
  SEED_DONATIONS_EN,
  SEED_MEMBERS_EN,
  SITE_BRAND_EN,
  SOCIAL_CHANNELS_EN,
  TELANGANA_DISTRICTS_EN,
  TELANGANA_MANDALS_BY_DISTRICT_EN,
  TESTIMONIALS_EN,
  TICKER_HEADLINES_EN,
  VISION_MISSION_EN,
} from "@/lib/malamahanadu-data-en";

export function getPortalContent(
  locale: PortalLocale,
  overrides?: CmsOverridesState,
) {
  const custom = overrides?.[locale];
  const base =
    locale === "en"
      ? {
          brand: SITE_BRAND_EN,
          contact: CONTACT_INFO_EN,
          socialChannels: SOCIAL_CHANNELS_EN,
          primaryNav: PRIMARY_NAV_EN,
          tickerHeadlines: TICKER_HEADLINES_EN,
          heroSlides: HERO_SLIDES_EN,
          newsArticles: NEWS_ARTICLES_EN,
          keyLeaders: KEY_LEADERS_EN,
          importantPersons: IMPORTANT_PERSONS_EN,
          districtPresidents: DISTRICT_PRESIDENTS_EN,
          visionMission: VISION_MISSION_EN,
          coreActivities: CORE_ACTIVITIES_EN,
          knowledgeCentre: KNOWLEDGE_CENTRE_ARTICLES_EN,
          keyElements: KEY_ELEMENTS_EN,
          pillarShowcase: PILLAR_SHOWCASE_EN,
          historicalAccordions: HISTORICAL_ACCORDIONS_EN,
          governmentSchemes: GOVERNMENT_SCHEMES_EN,
          regionalInitiatives: REGIONAL_INITIATIVES_EN,
          googleForms: GOOGLE_FORMS_EN,
          ads: AD_BANNERS_EN,
          testimonials: TESTIMONIALS_EN,
          poll: INITIAL_POLL_EN,
          galleryItems: INITIAL_GALLERY_ITEMS_EN,
          bankDetails: BANK_DETAILS_EN,
          donationImpactCards: DONATION_IMPACT_CARDS_EN,
          membershipWhyJoin: MEMBERSHIP_WHY_JOIN_EN,
          cancellationRules: CANCELLATION_RULES_EN,
          complaintInfoBullets: COMPLAINT_INFO_BULLETS_EN,
          organizationObjective: ORGANIZATION_OBJECTIVE_EN,
          digitalMovement: DIGITAL_MOVEMENT_CHARTER_EN,
          designationGroups: DESIGNATION_GROUPS_EN,
          designations: DESIGNATIONS_EN,
          telanganaDistricts: TELANGANA_DISTRICTS_EN,
          andhraPradeshDistricts: ANDHRA_PRADESH_DISTRICTS_EN,
          allDistricts: [...TELANGANA_DISTRICTS_EN, ...ANDHRA_PRADESH_DISTRICTS_EN],
          telanganaMandalsByDistrict: TELANGANA_MANDALS_BY_DISTRICT_EN,
          andhraPradeshMandalsByDistrict: ANDHRA_PRADESH_MANDALS_BY_DISTRICT_EN,
          allMandalsByDistrict: {
            ...TELANGANA_MANDALS_BY_DISTRICT_EN,
            ...ANDHRA_PRADESH_MANDALS_BY_DISTRICT_EN,
          },
          membershipStates: MEMBERSHIP_STATES_EN,
          adminStates: ADMIN_STATES_EN,
          seedMembers: SEED_MEMBERS_EN,
          seedDonations: SEED_DONATIONS_EN,
          seedComplaints: SEED_COMPLAINTS_EN,
        }
      : {
          brand: SITE_BRAND,
          contact: CONTACT_INFO,
          socialChannels: SOCIAL_CHANNELS,
          primaryNav: PRIMARY_NAV,
          tickerHeadlines: TICKER_HEADLINES,
          heroSlides: HERO_SLIDES,
          newsArticles: NEWS_ARTICLES,
          keyLeaders: KEY_LEADERS,
          importantPersons: IMPORTANT_PERSONS,
          districtPresidents: DISTRICT_PRESIDENTS,
          visionMission: VISION_MISSION,
          coreActivities: CORE_ACTIVITIES,
          knowledgeCentre: KNOWLEDGE_CENTRE_ARTICLES,
          keyElements: KEY_ELEMENTS,
          pillarShowcase: PILLAR_SHOWCASE,
          historicalAccordions: HISTORICAL_ACCORDIONS,
          governmentSchemes: GOVERNMENT_SCHEMES,
          regionalInitiatives: REGIONAL_INITIATIVES,
          googleForms: GOOGLE_FORMS,
          ads: AD_BANNERS,
          testimonials: TESTIMONIALS,
          poll: INITIAL_POLL,
          galleryItems: INITIAL_GALLERY_ITEMS,
          bankDetails: BANK_DETAILS,
          donationImpactCards: DONATION_IMPACT_CARDS,
          membershipWhyJoin: MEMBERSHIP_WHY_JOIN,
          cancellationRules: CANCELLATION_RULES,
          complaintInfoBullets: COMPLAINT_INFO_BULLETS,
          organizationObjective: ORGANIZATION_OBJECTIVE,
          digitalMovement: DIGITAL_MOVEMENT_CHARTER,
          designationGroups: DESIGNATION_GROUPS,
          designations: DESIGNATIONS,
          telanganaDistricts: TELANGANA_DISTRICTS,
          andhraPradeshDistricts: ANDHRA_PRADESH_DISTRICTS,
          allDistricts: [...TELANGANA_DISTRICTS, ...ANDHRA_PRADESH_DISTRICTS],
          telanganaMandalsByDistrict: TELANGANA_MANDALS_BY_DISTRICT,
          andhraPradeshMandalsByDistrict: ANDHRA_PRADESH_MANDALS_BY_DISTRICT,
          allMandalsByDistrict: {
            ...TELANGANA_MANDALS_BY_DISTRICT,
            ...ANDHRA_PRADESH_MANDALS_BY_DISTRICT,
          },
          membershipStates: MEMBERSHIP_STATES,
          adminStates: ADMIN_STATES,
          seedMembers: SEED_MEMBERS,
          seedDonations: SEED_DONATIONS,
          seedComplaints: SEED_COMPLAINTS,
        };

  if (!custom) return base;

  return {
    ...base,
    tickerHeadlines: custom.tickerHeadlines ?? base.tickerHeadlines,
    heroSlides: custom.heroSlides ?? base.heroSlides,
    newsArticles: custom.newsArticles ?? base.newsArticles,
    keyLeaders: custom.keyLeaders ?? base.keyLeaders,
    importantPersons: custom.importantPersons ?? base.importantPersons,
    districtPresidents: custom.districtPresidents ?? base.districtPresidents,
    visionMission: custom.visionMission ?? base.visionMission,
    coreActivities: custom.coreActivities ?? base.coreActivities,
    knowledgeCentre: custom.knowledgeCentre ?? base.knowledgeCentre,
    governmentSchemes: custom.governmentSchemes ?? base.governmentSchemes,
    regionalInitiatives: custom.regionalInitiatives ?? base.regionalInitiatives,
    googleForms: custom.googleForms ?? base.googleForms,
    ads: custom.ads ?? base.ads,
    digitalMovement: custom.digitalMovement ?? base.digitalMovement,
  };
}

export function filterByRegion<T extends { region?: PortalRegion; id?: string }>(
  items: readonly T[],
  region: PortalRegion,
  includeCentralForState = true,
): T[] {
  const isPriorityMahaDharna = (item: T) =>
    typeof item.id === "string" &&
    (item.id.includes("maha-dharna") || item.id === "banner-maha-dharna");

  if (region === "central") {
    const pinned = items.filter(isPriorityMahaDharna);
    const central = items.filter(
      (item) => !isPriorityMahaDharna(item) && (item.region === "central" || !item.region),
    );
    const rest = items.filter(
      (item) => !isPriorityMahaDharna(item) && item.region && item.region !== "central",
    );
    return [...pinned, ...central, ...rest];
  }
  const stateSpecific = items.filter((item) => item.region === region);
  if (!includeCentralForState) {
    return stateSpecific;
  }
  const centralItems = items.filter((item) => item.region === "central" || !item.region);
  if (region === "telangana") {
    const combined = [...stateSpecific, ...centralItems];
    const pinned = combined.filter(isPriorityMahaDharna);
    const remaining = combined.filter((item) => !isPriorityMahaDharna(item));
    return [...pinned, ...remaining];
  }
  return [...stateSpecific, ...centralItems];
}

/** Filters key leaders by region while preserving canonical organizational hierarchy order. */
export function getScopedKeyLeaders<T extends { region?: PortalRegion }>(
  leaders: readonly T[],
  region: PortalRegion,
): T[] {
  if (region === "central") {
    return [...leaders];
  }
  return leaders.filter(
    (leader) => !leader.region || leader.region === "central" || leader.region === region,
  );
}

export function mapLocaleValue(
  value: string,
  fromList: readonly string[],
  toList: readonly string[],
): string {
  const idx = fromList.indexOf(value);
  return idx >= 0 && idx < toList.length ? toList[idx] : value;
}

const ALL_DISTRICTS_TE = [...TELANGANA_DISTRICTS, ...ANDHRA_PRADESH_DISTRICTS];
const ALL_DISTRICTS_EN = [...TELANGANA_DISTRICTS_EN, ...ANDHRA_PRADESH_DISTRICTS_EN];
const ALL_MANDALS_TE: Record<string, string[]> = {
  ...TELANGANA_MANDALS_BY_DISTRICT,
  ...ANDHRA_PRADESH_MANDALS_BY_DISTRICT,
};
const ALL_MANDALS_EN: Record<string, string[]> = {
  ...TELANGANA_MANDALS_BY_DISTRICT_EN,
  ...ANDHRA_PRADESH_MANDALS_BY_DISTRICT_EN,
};

const LEGACY_DISTRICT_ALIASES_TO_EN: Record<string, string> = {
  "వరంగల్ గ్రామీణ": "Warangal",
  "Warangal Rural": "Warangal",
  "వరంగల్ పట్టణ": "Hanumakonda",
  "Warangal Urban": "Hanumakonda",
  "హన్మకొండ": "Hanumakonda",
  Hanamkonda: "Hanumakonda",
  "Ranga Reddy": "Rangareddy",
  "Kumuram Bheem Asifabad": "Komaram Bheem Asifabad",
  "కొమురంభీం": "Komaram Bheem Asifabad",
  Ananthapuramu: "Anantapur",
  "Sri Potti Sriramulu Nellore": "SPSR Nellore",
  "Sri Potti Sri Ramulu Nellore": "SPSR Nellore",
  "Dr. B. R. Ambedkar Konaseema": "Dr. B.R. Ambedkar Konaseema",
  NTR: "NTR (Vijayawada)",
};

export function normalizeDistrictForLocale(district: string, locale: PortalLocale): string {
  if (!district) return "";
  const canonicalEn = LEGACY_DISTRICT_ALIASES_TO_EN[district];
  const resolved = canonicalEn ?? district;
  return locale === "en"
    ? mapLocaleValue(resolved, ALL_DISTRICTS_TE, ALL_DISTRICTS_EN)
    : mapLocaleValue(resolved, ALL_DISTRICTS_EN, ALL_DISTRICTS_TE);
}

export function normalizeMandalForLocale(
  district: string,
  mandal: string,
  locale: PortalLocale,
): string {
  if (!district || !mandal) return mandal;
  const teDistrict = normalizeDistrictForLocale(district, "te");
  const enDistrict = normalizeDistrictForLocale(district, "en");

  const srcMandals =
    locale === "en"
      ? ALL_MANDALS_TE[teDistrict] ?? []
      : ALL_MANDALS_EN[enDistrict] ?? [];
  const dstMandals =
    locale === "en"
      ? ALL_MANDALS_EN[enDistrict] ?? []
      : ALL_MANDALS_TE[teDistrict] ?? [];

  if (dstMandals.includes(mandal)) return mandal;
  return mapLocaleValue(mandal, srcMandals, dstMandals);
}

export function normalizeDesignationForLocale(designation: string, locale: PortalLocale): string {
  if (!designation) return "";
  const cleaned = designation === "సభ్యుడు (Member)" ? "సభ్యుడు" : designation;
  return locale === "en"
    ? mapLocaleValue(cleaned, DESIGNATIONS, DESIGNATIONS_EN)
    : mapLocaleValue(cleaned, DESIGNATIONS_EN, DESIGNATIONS);
}

export function normalizeStateForLocale(state: string, locale: PortalLocale): string {
  if (!state) return "";
  return locale === "en"
    ? mapLocaleValue(state, ADMIN_STATES, ADMIN_STATES_EN)
    : mapLocaleValue(state, ADMIN_STATES_EN, ADMIN_STATES);
}

const GALLERY_CATEGORY_MAP_TO_EN: Record<string, string> = {
  "సభలు": "Rallies",
  "నాయకత్వం": "Leadership",
  "కార్యక్రమాలు": "Events",
  "వీడియోలు": "Videos",
};

const GALLERY_CATEGORY_MAP_TO_TE: Record<string, string> = {
  Rallies: "సభలు",
  Leadership: "నాయకత్వం",
  Events: "కార్యక్రమాలు",
  Videos: "వీడియోలు",
};

export function localizeGalleryItem(
  item: GalleryMediaItem & { updatedAt?: string },
  locale: PortalLocale,
): GalleryMediaItem {
  const teSeed = INITIAL_GALLERY_ITEMS.find((x) => x.id === item.id);
  const enSeed = INITIAL_GALLERY_ITEMS_EN.find((x) => x.id === item.id);
  const isUnmodifiedSeed =
    Boolean(teSeed) &&
    !item.updatedAt &&
    item.title === teSeed!.title &&
    item.description === teSeed!.description &&
    item.src === teSeed!.src &&
    item.thumbnail === teSeed!.thumbnail;

  if (isUnmodifiedSeed) {
    const localized = locale === "en" ? enSeed : teSeed;
    if (localized) {
      return {
        ...localized,
        region: item.region ?? localized.region,
      };
    }
  }
  return {
    ...item,
    category:
      locale === "en"
        ? GALLERY_CATEGORY_MAP_TO_EN[item.category] ?? item.category
        : GALLERY_CATEGORY_MAP_TO_TE[item.category] ?? item.category,
  };
}

export function localizeMemberRecord(
  record: MemberRecord,
  locale: PortalLocale,
): MemberRecord {
  const sourceList = locale === "en" ? SEED_MEMBERS_EN : SEED_MEMBERS;
  const match = sourceList.find((x) => x.id === record.id);
  if (match) {
    return { ...match, status: record.status };
  }
  return {
    ...record,
    designation: normalizeDesignationForLocale(record.designation, locale),
    state: normalizeStateForLocale(record.state, locale),
    district: normalizeDistrictForLocale(record.district, locale),
    mandal: normalizeMandalForLocale(record.district, record.mandal, locale),
  };
}

export function localizeDonationRecord(
  record: DonationRecord,
  locale: PortalLocale,
): DonationRecord {
  const sourceList = locale === "en" ? SEED_DONATIONS_EN : SEED_DONATIONS;
  const match = sourceList.find((x) => x.id === record.id);
  return match ? { ...match, status: record.status } : record;
}

export function localizeComplaintRecord(
  record: ComplaintRecord,
  locale: PortalLocale,
): ComplaintRecord {
  const sourceList = locale === "en" ? SEED_COMPLAINTS_EN : SEED_COMPLAINTS;
  const match = sourceList.find((x) => x.id === record.id);
  return match ? { ...match, status: record.status } : record;
}

export function formatMemberStatus(status: MemberStatus, locale: PortalLocale): string {
  if (locale === "en") {
    if (status === "approved") return "Approved";
    if (status === "pending") return "Pending";
    if (status === "cancelled") return "Cancelled";
    return "Rejected";
  }
  if (status === "approved") return "ఆమోదితం";
  if (status === "pending") return "పెండింగ్";
  if (status === "cancelled") return "రద్దు";
  return "తిరస్కృతం";
}

export function formatDonationStatus(status: DonationStatus, locale: PortalLocale): string {
  if (locale === "en") {
    if (status === "verified") return "Verified";
    if (status === "acknowledged") return "Acknowledged";
    return "Pending";
  }
  if (status === "verified") return "ధృవీకృతం";
  if (status === "acknowledged") return "రసీదు జారీ";
  return "పెండింగ్";
}

export function formatComplaintStatus(status: ComplaintStatus, locale: PortalLocale): string {
  if (locale === "en") {
    if (status === "in_progress") return "In Progress";
    if (status === "resolved") return "Resolved";
    if (status === "closed") return "Closed";
    return "Pending";
  }
  if (status === "in_progress") return "ప్రక్రియలో";
  if (status === "resolved") return "పరిష్కృతం";
  if (status === "closed") return "మూసివేయబడింది";
  return "పెండింగ్";
}

export const UI_COPY = {
  te: {
    langSwitchButton: "English",
    langSwitchAria: "Switch website language to English",
    regionSwitcher: {
      label: "ప్రాంతం:",
      ariaLabel: "ప్రాంతం ఎంచుకోండి",
      options: [
        { id: "central" as const, label: "అన్నీ (TS & AP)", shortLabel: "అన్నీ" },
        { id: "telangana" as const, label: "తెలంగాణ", shortLabel: "తెలంగాణ" },
        { id: "andhra_pradesh" as const, label: "ఆంధ్రప్రదేశ్", shortLabel: "ఆంధ్రప్రదేశ్" },
      ],
      scopeHints: {
        central: "తెలంగాణ & ఆంధ్రప్రదేశ్",
        telangana: "తెలంగాణ",
        andhra_pradesh: "ఆంధ్రప్రదేశ్",
      },
    },
    shell: {
      topDigitalId: "డిజిటల్ ఐడీ కార్డు",
      topComplaints: "ఫిర్యాదుల విభాగం",
      topVerify: "సభ్యుని ఐడీ తనిఖీ",
      joinCta: "సభ్యత్వం చేరండి",
      donateCta: "విరాళం",
      mobileJoin: "చేరండి",
      mobileDonate: "విరాళం",
      primaryNavAria: "ప్రధాన నావిగేషన్",
      searchAria: "వెతకండి",
      verifyAria: "సభ్యుని ఐడీ తనిఖీ",
      districtAria: "జిల్లా అధ్యక్షులు",
      openMenuAria: "మెనూ తెరవండి",
      closeMenuAria: "మెనూ మూసివేయండి",
      submenuAriaSuffix: "ఉపమెనూ",
      hqHelpline: "కేంద్ర కార్యాలయ హెల్ప్‌లైన్",
      searchPlaceholder: "నాయకులు, జిల్లాలు, వార్తలు, సభ్యత్వం కోసం వెతకండి...",
      closeSearchAria: "శోధన మూసివేయండి",
      quickLinksTitle: "త్వరిత లింకులు",
      quickLinks: [
        { label: "సభ్యత్వ నమోదు", href: "/membership" },
        { label: "దరఖాస్తు ట్రాకింగ్", href: "/track" },
        { label: "ఫిర్యాదు & సహాయం", href: "/complaints" },
        { label: "విజ్ఞాన కేంద్రం", href: "/knowledge-centre" },
        { label: "జిల్లా అధ్యక్షులు", href: "/district-persons" },
      ],
      noSearchResultsPrefix: "కోసం ఫలితాలు లభించలేదు.",
      footerBannerLead: "చదువుకోండి! • పోరాడండి! • సంఘటితం కండి! —",
      footerBannerBrand: "జై భీమ్ • మాల మహానాడు",
      footerQuickLinksHeading: "త్వరిత లింకులు",
      footerServicesHeading: "సేవలు & పోర్టల్",
      footerContactHeading: "సంప్రదించండి",
      footerQuickLinks: [
        { label: "హోమ్", href: "/" },
        { label: "మాల మహానాడు గురించి", href: "/about" },
        { label: "మాల అవగాహన & విజ్ఞాన కేంద్రం", href: "/knowledge-centre" },
        { label: "ప్రధాన నాయకులు", href: "/key-persons" },
        { label: "ముఖ్య నాయకులు (విభాగాలు)", href: "/important-persons" },
        { label: "జిల్లా అధ్యక్షులు", href: "/district-persons" },
        { label: "ఫోటో & వీడియో గ్యాలరీ", href: "/gallery" },
        { label: "సభ్యత్వ నమోదు", href: "/membership" },
      ],
      footerServicesLinks: [
        { label: "దరఖాస్తు & సమస్య ట్రాకర్", href: "/track" },
        { label: "ఫిర్యాదు & సహాయ నమోదు", href: "/complaints" },
        { label: "విరాళాలు & సహాయం", href: "/donations" },
        { label: "సభ్యుని ఐడీ తనిఖీ", href: "/verify" },
        { label: "అడ్మిన్ లాగిన్ పోర్టల్", href: "/admin-login" },
        { label: "గోప్యతా విధానం", href: "/privacy-policy" },
        { label: "సేవా నిబంధనలు", href: "/terms-of-service" },
        { label: "సైట్‌మ్యాప్", href: "/sitemap" },
      ],
      privacyLabel: "గోప్యతా విధానం",
      termsLabel: "సేవా నిబంధనలు",
      sitemapLabel: "సైట్‌మ్యాప్",
      toastBadge: "ప్రత్యేక ప్రకటన",
      dismissAria: "ప్రకటన మూసివేయండి",
      scrollTopAria: "పైకి వెళ్ళండి",
      breadcrumbHome: "హోమ్",
      breadcrumbAria: "బ్రెడ్‌క్రంబ్",
    },
    home: {
      breakingLabel: "తాజా వార్తలు",
      heroAria: "ప్రధాన ప్రచార బ్యానర్లు",
      prevBannerAria: "మునుపటి బ్యానర్",
      nextBannerAria: "తదుపరి బ్యానర్",
      slideAriaPrefix: "స్లైడ్",
      topNewsHeading: "ప్రధాన వార్తలు",
      readMoreBtn: "పూర్తి వివరాలు చదవండి",
      recentHeading: "తాజా సంఘటనలు",
      liveBadge: "లైవ్",
      moreNews: "మరిన్ని వార్తలు",
      leadershipHeading: "మన నాయకత్వం",
      prevLeaderAria: "మునుపటి నాయకుడు",
      nextLeaderAria: "తదుపరి నాయకుడు",
      leadersDetailBtn: "నాయకుల పూర్తి వివరాలు",
      telanganaCol: "తెలంగాణ జిల్లాలు",
      nationalCol: "ఆంధ్రప్రదేశ్ & జాతీయం",
      welfareCol: "యువత, విద్య & ఆరోగ్యం",
      moreCol: "మరిన్ని",
      visionSubtitle: "సమానత్వ మరియు న్యాయ సమాజం",
      missionSubtitle: "సమిష్టి పోరాటం & అభ్యున్నతి",
      learnMoreInfo: "మరింత సమాచారం",
      pollBadge: "మీ అభిప్రాయం చెప్పండి",
      votesUnit: "ఓట్లు",
      votedBtn: "ఓటు నమోదైంది",
      voteSubmitBtn: "అభిప్రాయం పంపండి",
      totalResponsesPrefix: "మొత్తం",
      totalResponsesSuffix: "స్పందనలు",
      broadcastHeading: "ప్రత్యక్ష ప్రసారాలు & వీడియోలు",
      viewAll: "అన్నీ చూడండి",
      founderHeading: "మన వ్యవస్థాపకులు - మన ప్రేరణ",
      founderSubheading: "భారతరత్న డా. బి.ఆర్. అంబేద్కర్ & స్వర్గీయ పి.వి. రావు గారు",
      founderCaption: "“చదువుకోండి, పోరాడండి, సంఘటితం కండి” — మాల మహానాడు శాశ్వత స్ఫూర్తి",
      pvRaoName: "స్వర్గీయ పి.వి. రావు గారు",
      pvRaoRole: "వ్యవస్థాపకులు • మాల మహానాడు",
      pvRaoBio:
        "1997లో మాల సమాజ ఆత్మగౌరవం మరియు రాజ్యాంగ హక్కుల పరిరక్షణ కోసం మాల మహానాడు ఉద్యమానికి పునాది వేశారు.",
      pillarsHeading: "కోట్లాది జీవితాల్లో వెలుగులు నింపే సంకల్పం",
      pillarsSubtitle: "విద్య, వ్యవసాయం, మహిళా శక్తి & యువత అభివృద్ధి",
      galleryHeading: "ఫోటో & కార్యక్రమాల గ్యాలరీ",
      moreGalleryBtn: "మరిన్ని గ్యాలరీలు",
      socialPlatformSuffix: "వేదిక",
      socialFollowPrefix: "లో అనుసరించండి",
      quickJoinHeading: "మాల మహానాడు సభ్యత్వ నమోదు — త్వరిత దరఖాస్తు",
      quickJoinBadge: "డిజిటల్ ఐడీ కార్డు",
      quickJoinStep: "వ్యక్తిగత వివరాలు (దశ 1):",
      titleLabel: "శ్రీ / శ్రీమతి",
      titleOptions: [
        { value: "శ్రీ", label: "శ్రీ" },
        { value: "శ్రీమతి", label: "శ్రీమతి" },
        { value: "కుమారి", label: "కుమారి" },
      ],
      fullNameLabel: "పూర్తి పేరు *",
      fullNamePlaceholder: "మీ పూర్తి పేరు నమోదు చేయండి",
      phoneLabel: "ఫోను నంబరు *",
      phonePlaceholder: "+91 10 అంకెల మొబైల్ నంబరు",
      emailLabel: "ఇమెయిల్ ఐడి (ఐచ్ఛికం)",
      quickConfirmText:
        "పైన ఇవ్వబడిన సమాచారం సరైనదని మరియు ఎటువంటి తప్పులు లేవని నేను ధృవీకరిస్తున్నాను. మాల మహానాడు సభ్యత్వ నమోదును కొనసాగించాలనుకుంటున్నాను.",
      quickBankHint: "బ్యాంక్ ట్రాన్స్‌ఫర్ లేదా యూపీఐ విరాళ వివరాల కోసం ఇక్కడ క్లిక్ చేయండి",
      quickNextBtn: "తదుపరి: పూర్తి దరఖాస్తు",
      quickErrName: "దయచేసి మీ పూర్తి పేరును నమోదు చేయండి.",
      quickErrPhone: "దయచేసి సరైన 10 అంకెల మొబైల్ నంబరును నమోదు చేయండి.",
      quickErrAccept: "కొనసాగేందుకు దయచేసి నిర్ధారణ చెక్‌బాక్స్‌ను ఎంచుకోండి.",
      testimonialsHeading: "ప్రజా అభిప్రాయాలు",
      testimonialsSubheading: "మాల సమాజ అభ్యున్నతిపై మన నాయకులు మరియు కార్యకర్తల మాటలు",
      orgHeading: "తెలంగాణ & ఆంధ్రప్రదేశ్ వ్యాప్తంగా సమాజ సాధికారత",
      orgLearnMore: "మరింత తెలుసుకోండి",
      orgDistrictList: "జిల్లా అధ్యక్షుల జాబితా",
      closeLabel: "మూసివేయండి",
      joinMembership: "సభ్యత్వంలో చేరండి",
      initiativesHeading: "కార్యక్రమాలు, సభలు & సంక్షేమ పథకాలు",
      initiativesSubtitle:
        "తెలంగాణ, ఆంధ్రప్రదేశ్ లేదా రెండింటినీ ఎంచుకుని ప్రత్యేక కార్యక్రమాలు, సభలు & సంక్షేమ పథకాలు చూడండి",
      initiativeTabs: [
        { id: "all" as const, label: "అన్నీ" },
        { id: "program" as const, label: "కార్యక్రమాలు" },
        { id: "event" as const, label: "సభలు & వేడుకలు" },
        { id: "scheme" as const, label: "సంక్షేమ పథకాలు" },
      ],
      categoryLabels: {
        program: "కార్యక్రమం",
        event: "సభ / వేడుక",
        scheme: "సంక్షేమ పథకం",
      },
      regionBadges: {
        central: "మాల మహానాడు",
        telangana: "తెలంగాణ",
        andhra_pradesh: "ఆంధ్రప్రదేశ్",
      },
      emptyInitiatives: "కార్యక్రమాలు & సభల అధికారిక వివరాలు త్వరలో నవీకరించబడతాయి.",
      emptyTicker: "అధికారిక తాజా వార్తలు మరియు ప్రకటనలు త్వరలో నవీకరించబడతాయి.",
      emptyNews: "ప్రధాన వార్తలు త్వరలో నవీకరించబడతాయి.",
      emptyBulletins: "తాజా బులెటిన్‌లు త్వరలో ప్రచురించబడతాయి.",
      emptyUpdates: "ఈ విభాగపు వివరాలు త్వరలో నవీకరించబడతాయి.",
      emptyPollTitle: "అధికారిక ప్రజాభిప్రాయ సేకరణ త్వరలో ప్రారంభమవుతుంది.",
      emptyPollDesc: "కొత్త అభిప్రాయ సేకరణ అంశాలు జోడించబడిన వెంటనే ఇక్కడ ఓటు వేయవచ్చు.",
      emptyBroadcast: "వీడియో ప్రసారాలు త్వరలో జోడించబడతాయి.",
      emptyGallery: "ఫోటో & వీడియో గ్యాలరీ వివరాలు త్వరలో నవీకరించబడతాయి.",
      emptyTestimonials: "సభ్యులు మరియు నాయకుల అభిప్రాయాలు త్వరలో నవీకరించబడతాయి.",
    },
    schemesBoard: {
      heading: "ప్రభుత్వ సంక్షేమ పథకాలు & ప్రకటనలు",
      publishedLabel: "ప్రచురణ తేదీ:",
      clickHere: "ఇక్కడ క్లిక్ చేయండి",
      allFilter: "అన్నీ",
      categories: {
        education: "విద్య & స్కాలర్‌షిప్",
        employment: "ఉపాధి & రుణాలు",
        housing: "గృహ నిర్మాణం",
        welfare: "ప్రజా సంక్షేమం",
      },
      countSuffix: "పథకాలు",
      deptLabel: "శాఖ:",
      eligibilityLabel: "అర్హతలు:",
      benefitLabel: "పథకం ప్రయోజనాలు:",
      docsLabel: "కావాల్సిన పత్రాలు:",
      helpdeskBtn: "మాల మహానాడు సహాయం పొందండి",
      closeLabel: "మూసివేయండి",
    },
    idCard: {
      frontTab: "ముందు భాగం",
      backTab: "వెనుక భాగం (QR)",
      flipBtn: "తిప్పండి",
      printBtn: "ప్రింట్ / PDF సేవ్",
      title: "మాల మహానాడు",
      regNoBadge: "రిజి. నం. 2377/1997",
      subtitle: "(రాష్ట్ర విభాగం)",
      validThru: "చెల్లుబాటు : 31-12-2026",
      nameLabel: "పేరు :",
      designationLabel: "హోదా :",
      stateLabel: "రాష్ట్రం :",
      idNoLabel: "ఐడీ నం :",
      mobileLabel: "మొబైల్ :",
      officialPhoneLabel: "అధికారిక మాల మహానాడు :",
      defaultDesignation: "సభ్యుడు",
      defaultState: "తెలంగాణ",
      previewIdValue: "మాల-నమూనా-2026",
      regLine: "రిజి. నం. 2377/1997 • జై భీమ్",
      signLabel: "అధికారిక సంతకం",
      backHeader: "మాల మహానాడు — సభ్యుని వివరాలు",
      fatherLabel: "తండ్రి / భర్త పేరు :",
      addressLabel: "చిరునామా:",
      bloodLabel: "బ్లడ్ గ్రూప్:",
      emergencyLabel: "అధికారిక మాల మహానాడు:",
      objectiveHeading: "సంస్థ ఉద్దేశ్యం:",
      disclaimer:
        "ఈ ఐడీ కార్డు మాల మహానాడు ఆస్తి. దొరికితే దయచేసి మాల మహానాడు కార్యాలయానికి తిరిగి ఇవ్వండి.",
      scanVerify: "తనిఖీకి స్కాన్ చేయండి",
    },
    about: {
      bannerTitle: "మాల మహానాడు గురించి",
      bannerSub: "మా ప్రయాణం, మా ఆశయం, మా సమాజ సేవా నిబద్ధత",
      breadcrumb: "మన గురించి",
      badge: "1997 నుండి ప్రజా సేవ",
      joinBtn: "సభ్యత్వం తీసుకోండి",
      meetLeadersBtn: "ప్రధాన నాయకులను కలవండి",
      visionHeading: "సమానత్వం & రాజ్యాంగ విలువలు",
      missionHeading: "లక్ష్యాలు — మాలా సమాజ సాధికారత",
      coreActivitiesHeading: "ప్రధాన కార్యక్రమాలు (Core Activities)",
      coreActivitiesSub: "అవగాహన, విద్య, సేవ, చట్టబద్ధ పోరాటాలు & సంఘటిత నిర్మాణం",
      summaryBadge: "సంక్షిప్తం (Summary)",
      knowledgeCentreCta: "మాల అవగాహన & విజ్ఞాన కేంద్రం చూడండి",
      keyElementsHeading: "ప్రధాన సిద్ధాంతాలు",
      keyElementsSub: "మన సమాజ అభివృద్ధి మరియు పోరాటానికి మార్గనిర్దేశం చేసే మూల సూత్రాలు",
      historySuper: "ఆంధ్రప్రదేశ్ మరియు తెలంగాణ మాల సమాజం",
      historyHeading: "చారిత్రక నేపథ్యం",
      historyFooterNote: "తెలంగాణ & ఆంధ్రప్రదేశ్ వ్యాప్తంగా ఉన్న జిల్లా కమిటీలతో అనుసంధానం కండి",
      viewDistrictsLink: "జిల్లా అధ్యక్షులను చూడండి",
    },
    keyPersons: {
      bannerTitle: "ప్రధాన నాయకులు",
      bannerSub: "సమాజ అభివృద్ధి, హక్కుల పరిరక్షణ కోసం అంకితభావంతో పనిచేస్తున్న నాయకత్వ బృందం",
      breadcrumb: "ప్రధాన నాయకులు",
      badge: "రాష్ట్ర & జాతీయ నాయకత్వం",
      detailsBtn: "పూర్తి వివరాలు & సంప్రదింపు",
      msgTitle: "నాయకత్వ సందేశం",
      msgQuote:
        "“మాల సమాజంలోని ప్రతి ఒక్కరికీ విద్య, వైద్యం మరియు ఆర్థిక అవకాశాలు అందేలా మా నాయకత్వ బృందం అంకితభావంతో పనిచేస్తోంది. ఐక్యతతో మనం మరింత బలమైన, ఉజ్వలమైన భవిష్యత్తును నిర్మిస్తున్నాము.”",
      msgAuthor: "— మాల మహానాడు నాయకత్వ బృందం",
      closeLabel: "మూసివేయండి",
    },
    importantPersons: {
      bannerTitle: "ముఖ్య నాయకులు & విభాగాల అధ్యక్షులు",
      bannerSub: "యువజన మరియు మహిళా విభాగాల ద్వారా సమాజ చైతన్యం, సేవ మరియు సాధికారతకు సారథ్యం వహిస్తున్న నాయకులు",
      breadcrumb: "ముఖ్య నాయకులు",
      badge: "విభాగాల అధ్యక్షులు",
      detailsBtn: "పూర్తి వివరాలు & సంప్రదింపు",
      msgTitle: "విభాగాల నాయకత్వ సందేశం",
      msgQuote:
        "“యువత శక్తి మరియు మహిళా నాయకత్వం మాల మహానాడు ఉద్యమానికి బలమైన పునాదులు. విద్య, ఉపాధి, ఆత్మగౌరవం మరియు సామాజిక న్యాయం కోసం మా విభాగాలు నిరంతరం పనిచేస్తున్నాయి.”",
      msgAuthor: "— మాల మహానాడు విభాగాల నాయకత్వం",
      closeLabel: "మూసివేయండి",
    },
    districtPersons: {
      bannerTitle: "జిల్లా అధ్యక్షులు",
      bannerSub: "స్థానిక సమస్యల పరిష్కారం మరియు సమాజ కార్యక్రమాల కోసం మీ జిల్లా నాయకత్వాన్ని సంప్రదించండి",
      breadcrumb: "జిల్లా అధ్యక్షులు",
      badge: "జిల్లాల నాయకత్వ విభాగాలు",
      introTitle: "మీ జిల్లా అధ్యక్షుని వివరాలు కనుగొనండి",
      introDesc:
        "మా జిల్లా అధ్యక్షులు క్షేత్రస్థాయిలో ప్రజల సమస్యలను పరిష్కరించడానికి, సమాజ కార్యక్రమాలను నిర్వహించడానికి నిరంతరం కృషి చేస్తున్నారు. ఎలాంటి సహాయం కోసమైనా మీ జిల్లా అధ్యక్షుడిని నేరుగా సంప్రదించవచ్చు.",
      searchPlaceholder: "అధ్యక్షుని పేరు లేదా జిల్లా పేరుతో వెతకండి...",
      filterAria: "జిల్లా ద్వారా వడపోత",
      allDistrictsValue: "__ALL__",
      allDistrictsLabel: "అన్ని జిల్లాలు",
      districtSuffix: " జిల్లా",
      callNow: "ఫోన్ చేయండి",
      sendEmail: "ఇమెయిల్",
      howToHeading: "ఎలా సంప్రదించాలి",
      howCards: [
        {
          title: "కార్యాలయాన్ని సందర్శించండి",
          description: "ప్రత్యక్ష సహాయం కోసం పని వేళల్లో మీ జిల్లా అధ్యక్షుని కార్యాలయాన్ని సందర్శించండి.",
        },
        {
          title: "ఫోన్ ద్వారా సంప్రదించండి",
          description: "అత్యవసర విషయాలు మరియు తక్షణ సహాయం కోసం జిల్లా అధ్యక్షుడికి నేరుగా కాల్ చేయండి.",
        },
        {
          title: "ఇమెయిల్ పంపండి",
          description: "సమగ్ర వివరాలు మరియు పత్రాలను అధికారిక ఇమెయిల్ ద్వారా పంపండి.",
        },
      ],
    },
    gallery: {
      bannerTitle: "ఫోటో & వీడియో గ్యాలరీ",
      bannerSub: "సమాజ సభలు, ర్యాలీలు, నాయకత్వ చిత్రాలు మరియు వీడియో కార్యక్రమాల సేకరణ",
      breadcrumb: "గ్యాలరీ",
      badge: "ఫోటో & వీడియో ఆర్కైవ్",
      allLabel: "అన్నీ",
      categories: [
        { key: "__ALL__", label: "అన్నీ" },
        { key: "Rallies", label: "సభలు" },
        { key: "Leadership", label: "నాయకత్వం" },
        { key: "Events", label: "కార్యక్రమాలు" },
        { key: "Videos", label: "వీడియోలు" },
      ],
      countPrefix: "మొత్తం",
      countSuffix: "అంశాలు",
      closeLabel: "మూసివేయండి",
    },
    membership: {
      bannerTitle: "సభ్యునిగా చేరండి",
      bannerSub: "సమాజ ఐక్యత, రాజ్యాంగ హక్కులు మరియు సామాజిక మార్పు కోసం మాల మహానాడులో సభ్యత్వం పొందండి",
      breadcrumb: "సభ్యత్వం",
      badge: "డిజిటల్ ఐడీ కార్డు పోర్టల్ • 2026",
      whyTitle: "మాల మహానాడులో ఎందుకు చేరాలి?",
      whySub: "సామాజిక న్యాయం, సమానత్వం మరియు సాధికారత కోసం పోరాడే శక్తివంతమైన ప్రజా వేదికలో భాగస్వాములు కండి.",
      formTitle: "సభ్యత్వ దరఖాస్తు ఫారమ్",
      formSub: "మీ వివరాలు ఆటోమేటిక్‌గా సేవ్ అవుతాయి — దిగువ ఫారమ్‌ను పూర్తి చేయండి",
      secPersonal: "వ్యక్తిగత వివరాలు",
      fullName: "పూర్తి పేరు *",
      fullNamePlaceholder: "మీ పూర్తి పేరు నమోదు చేయండి",
      fatherName: "తండ్రి / భర్త పేరు *",
      fatherPlaceholder: "తండ్రి లేదా భర్త పేరు",
      gender: "లింగం *",
      genderOptions: [
        { value: "Male", label: "పురుషుడు" },
        { value: "Female", label: "స్త్రీ" },
        { value: "Other", label: "ఇతరులు" },
      ],
      dob: "పుట్టిన తేదీ * (తేదీ / నెల / సం.)",
      dayPlaceholder: "తేదీ",
      monthPlaceholder: "నెల",
      yearPlaceholder: "సంవత్సరం",
      caste: "కులం *",
      casteDefault: "మాల",
      bloodGroup: "బ్లడ్ గ్రూప్",
      aadhaar: "ఆధార్ నంబరు *",
      aadhaarPlaceholder: "12 అంకెలు",
      designation: "హోదా (73 సంస్థాగత హోదాలు)",
      secContact: "సంప్రదింపు వివరాలు",
      phone: "ఫోన్ నంబరు *",
      phonePlaceholder: "10 అంకెల మొబైల్ నంబరు",
      email: "ఇమెయిల్ ఐడి",
      emailPlaceholder: "మీరు@example.com",
      autoTeluguOn: "తెలుగు టైపింగ్: ఆన్",
      autoTeluguOff: "తెలుగు టైపింగ్: ఆఫ్",
      teluguLivePrefix: "తెలుగు రూపం:",
      applyTeluguBtn: "తెలుగులో మార్చు",
      secAddress: "చిరునామా వివరాలు",
      state: "రాష్ట్రం *",
      stateValue: "తెలంగాణ",
      stateValueAp: "ఆంధ్రప్రదేశ్",
      district: "జిల్లా * (33 జిల్లాలు)",
      districtAp: "జిల్లా * (28 జిల్లాలు)",
      selectDistrict: "జిల్లాను ఎంచుకోండి",
      mandal: "మండలం *",
      selectMandal: "మండలాన్ని ఎంచుకోండి",
      selectDistrictFirst: "ముందుగా జిల్లా ఎంచుకోండి",
      village: "గ్రామం / పట్టణం",
      villagePlaceholder: "మీ గ్రామం పేరు",
      fullAddress: "పూర్తి చిరునామా",
      fullAddressPlaceholder: "ఇంటి నం., వీధి, గుర్తు",
      photoTitle: "ఫోటో అప్‌లోడ్ *",
      takePhoto: "ఫోటో తీయండి",
      chooseGallery: "గ్యాలరీ నుండి ఎంచుకోండి",
      photoHint: "కెమెరా: గరిష్టంగా 2MB | గ్యాలరీ: ఆటోమేటిక్ కంప్రెషన్",
      clickPhoto: "ఫోటో క్లిక్ చేయండి",
      submitBtn: "దరఖాస్తును సమర్పించండి",
      successHeading: "మీ సభ్యత్వ దరఖాస్తు విజయవంతంగా సమర్పించబడింది!",
      successIdLabel: "కేటాయించిన ఐడీ నంబరు:",
      successPendingNote: "(అడ్మిన్ ఆమోదం కోసం వేచి ఉంది). అడ్మిన్ పోర్టల్‌లో ఆమోదించిన తర్వాత",
      successVerifyLink: "ఇక్కడ తనిఖీ చేయండి",
      previewTitle: "లైవ్ డిజిటల్ ఐడీ కార్డు నమూనా",
      verifiedSampleLink: "ధృవీకరించిన ఐడీ »",
      moreInfoHeading: "మరింత సమాచారం కావాలా?",
      rulesHeading: "నియమ నిబంధనలు — సభ్యత్వ రద్దు",
      rulesIntro: "క్రింది సందర్భాలలో సభ్యత్వం రద్దు చేయబడుతుంది:",
      previewFallbackName: "మీ పూర్తి పేరు",
      previewFallbackFather: "తండ్రి / భర్త పేరు",
      previewFallbackDistrict: "హైదరాబాద్",
      previewFallbackMandal: "ఖైరతాబాద్",
      previewFallbackVillage: "బంజారా హిల్స్",
      previewFallbackDistrictAp: "ఎన్టీఆర్ (విజయవాడ)",
      previewFallbackMandalAp: "విజయవాడ నగరం",
      previewFallbackVillageAp: "విజయవాడ",
      errPhotoSize: "దయచేసి 4MB కంటే తక్కువ ఉన్న ఫోటోను ఎంచుకోండి.",
      errCamera: "కెమెరా అందుబాటులో లేదు. దయచేసి 'గ్యాలరీ నుండి ఎంచుకోండి' ఉపయోగించండి.",
      errFullName: "పూర్తి పేరు తప్పనిసరి (అక్షరాలు మాత్రమే నమోదు చేయండి).",
      errFatherName: "తండ్రి / భర్త పేరు తప్పనిసరి.",
      errDob: "పూర్తి పుట్టిన తేదీ (తేదీ / నెల / సం.) తప్పనిసరి.",
      errCaste: "కులం వివరం తప్పనిసరి.",
      errAadhaar: "ఆధార్ కార్డు నంబరు సరిగ్గా 12 అంకెలు ఉండాలి.",
      errPhone: "ఫోన్ నంబరు సరిగ్గా 10 అంకెలు ఉండాలి.",
      errDistrictMandal: "దయచేసి జిల్లా మరియు మండలం ఎంచుకోండి.",
    },
    donations: {
      bannerTitle: "మా ఆశయానికి తోడ్పడండి",
      bannerSub: "విద్య, వైద్యం మరియు సమాజ సాధికారత కోసం మీరు అందించే ప్రతి సహాయం ఎంతో విలువైనది",
      breadcrumb: "విరాళాలు",
      badge: "సమాజ సంక్షేమ నిధి",
      impactHeading: "మీ విరాళం సమాజంలో మార్పు తెస్తుంది",
      bankHeading: "బ్యాంక్ ఖాతా & చెల్లింపు వివరాలు",
      bankSub: "సరైన చెల్లింపు విధానాన్ని ఎంచుకోండి",
      tabs: [
        { id: "upi", label: "యూపీఐ" },
        { id: "bank_transfer", label: "బ్యాంక్" },
        { id: "online_payment", label: "ఆన్‌లైన్" },
        { id: "cheque", label: "చెక్" },
        { id: "cash", label: "నగదు" },
      ],
      upiBadge: "ఏదైనా యూపీఐ యాప్ ద్వారా స్కాన్ చేసి చెల్లించండి",
      upiLabel: "యూపీఐ ఐడీ:",
      accInfoHeading: "ఖాతా సమాచారం",
      bankNameLabel: "బ్యాంక్ పేరు:",
      accNameLabel: "ఖాతా పేరు:",
      accNoLabel: "ఖాతా నంబరు:",
      ifscLabel: "IFSC కోడ్:",
      branchLabel: "బ్రాంచ్:",
      chequeHeading: "చెక్ / డీడీ సూచనలు",
      payableTo: "పేయబుల్ టు:",
      mailTo: "పంపవలసిన చిరునామా:",
      cashHeading: "కార్యాలయంలో ప్రత్యక్ష విరాళం",
      cashTextPrefix: "పని వేళల్లో",
      cashTextSuffix: "లోని మాల మహానాడు కేంద్ర కార్యాలయంలో రసీదు పొందవచ్చు.",
      helpHeading: "సహాయం కావాలా?",
      helpSub: "విరాళాల వివరాల కోసం మా కోశాధికారి విభాగాన్ని సంప్రదించండి:",
      formTitle: "విరాళం ధృవీకరణ ఫారమ్",
      formSub: "మీ విరాళం వివరాలను నమోదు చేసి అధికారిక రసీదు పొందండి",
      fullName: "పూర్తి పేరు *",
      fullNamePlaceholder: "మీ పూర్తి పేరు",
      phone: "ఫోన్ నంబరు *",
      email: "ఇమెయిల్ ఐడి",
      method: "చెల్లింపు విధానం *",
      methodOptions: [
        { value: "bank_transfer", label: "బ్యాంక్ ట్రాన్స్‌ఫర్" },
        { value: "upi", label: "యూపీఐ (UPI)" },
        { value: "cash", label: "నగదు" },
        { value: "cheque", label: "చెక్" },
        { value: "online_payment", label: "ఆన్‌లైన్ చెల్లింపు" },
      ],
      amount: "విరాళం మొత్తం (₹) *",
      amountPlaceholder: "మొత్తం నమోదు చేయండి",
      notes: "ట్రాన్సాక్షన్ ఐడీ / రిఫరెన్స్ ఐడీ",
      notesPlaceholder: "UTR / UPI రిఫరెన్స్ నంబరు లేదా వివరాలు నమోదు చేయండి",
      submitBtn: "విరాళం వివరాలు సమర్పించండి",
      errName: "దయచేసి మీ పూర్తి పేరును నమోదు చేయండి.",
      errPhone: "దయచేసి సరైన 10 అంకెల ఫోన్ నంబరును నమోదు చేయండి.",
      errAmount: "దయచేసి కనీసం ₹1 విరాళం మొత్తాన్ని నమోదు చేయండి.",
      modalTitle: "ధన్యవాదాలు!",
      modalDesc: "మీ విరాళం వివరాలు విజయవంతంగా నమోదయ్యాయి. సమాజం తరఫున మీకు కృతజ్ఞతలు!",
      refIdLabel: "రిఫరెన్స్ ఐడీ:",
      donorLabel: "దాత:",
      closeLabel: "మూసివేయండి",
    },
    complaints: {
      bannerTitle: "ఫిర్యాదు నమోదు చేయండి",
      bannerSub: "మీ సమస్యలను మాతో పంచుకోండి — పూర్తి గోప్యతతో పరిష్కారానికి తోడుగా నిలుస్తాము",
      breadcrumb: "ఫిర్యాదులు",
      badge: "ప్రజా ఫిర్యాదుల సహాయ విభాగం",
      helpHeading: "మేము ఎలా సహాయం చేయగలము",
      helpDesc:
        "మాల మహానాడు సమాజ సభ్యుల సమస్యలు మరియు ఇబ్బందులను పరిష్కరించేందుకు కట్టుబడి ఉంది. విద్యా అడ్డంకులు, ఉద్యోగ వివక్ష లేదా ఇతర సమస్యలు ఏవైనా ఉంటే పూర్తి గోప్యతతో మరియు తక్షణ శ్రద్ధతో మీకు అండగా నిలుస్తాము.",
      importantHeading: "ముఖ్యమైన సమాచారం",
      formTitle: "మీ ఫిర్యాదును సమర్పించండి",
      formSub: "మీ సమస్యకు సంబంధించిన సమగ్ర వివరాలను క్రింది ఫారమ్‌లో నమోదు చేయండి",
      secPersonal: "వ్యక్తిగత వివరాలు",
      fullName: "పూర్తి పేరు *",
      fullNamePlaceholder: "మీ పూర్తి పేరు",
      phone: "ఫోన్ నంబరు *",
      email: "ఇమెయిల్ ఐడి",
      address: "చిరునామా",
      addressPlaceholder: "మీ పూర్తి చిరునామా",
      secDetails: "ఫిర్యాదు వివరాలు",
      typeLabel: "ఫిర్యాదు రకం *",
      categories: [
        { value: "Scholarship", label: "విద్యార్థి స్కాలర్‌షిప్ సహాయం" },
        { value: "Employment", label: "నిరుద్యోగి ఉద్యోగ / ఉపాధి సహాయం" },
        { value: "Agriculture", label: "రైతు / వ్యవసాయ సమస్య" },
        { value: "Healthcare", label: "వైద్య సహాయం & ఆరోగ్యం" },
        { value: "Education", label: "విద్యా సంస్థల సమస్యలు" },
        { value: "Infrastructure", label: "గ్రామ మౌలిక వసతులు" },
        { value: "Social Welfare", label: "సామాజిక సంక్షేమం & పెన్షన్లు" },
        { value: "Other", label: "ఇతర అంశాలు" },
      ],
      privacyBadge: "పూర్తి గోప్యత హామీ: మీ వ్యక్తిగత & వైద్య వివరాలు పబ్లిక్‌గా ఎప్పటికీ కనిపించవు.",
      trackLinkTitle: "ఇప్పటికే దరఖాస్తు చేశారా?",
      trackLinkBtn: "మీ దరఖాస్తు స్థితిని ఇక్కడ ట్రాక్ చేయండి",
      subjectLabel: "విషయం *",
      subjectPlaceholder: "ఫిర్యాదు యొక్క సంక్షిప్త శీర్షిక",
      descLabel: "సమగ్ర వివరణ *",
      descPlaceholder: "సంఘటన వివరాలు, ప్రాంతం, తేదీలు మరియు కావాల్సిన సహాయాన్ని నమోదు చేయండి...",
      uploadLabel: "ఆధార పత్రాలు (ఐచ్ఛికం)",
      uploadEmpty: "ఫైల్ అప్‌లోడ్ చేయండి (JPG, PNG, GIF, PDF, TXT)",
      uploadAttachedPrefix: "జతచేసిన ఫైల్:",
      chooseFile: "ఫైల్ ఎంచుకోండి",
      submitBtn: "ఫిర్యాదును సమర్పించండి",
      errName: "దయచేసి మీ పూర్తి పేరును నమోదు చేయండి.",
      errPhone: "దయచేసి సరైన 10 అంకెల ఫోన్ నంబరును నమోదు చేయండి.",
      errSubject: "దయచేసి ఫిర్యాదు విషయాన్ని క్లుప్తంగా నమోదు చేయండి.",
      errDesc: "దయచేసి మీ సమస్యకు సంబంధించిన పూర్తి వివరాలను నమోదు చేయండి.",
      modalTitle: "విజయవంతమైంది!",
      modalDesc: "మీ ఫిర్యాదు విజయవంతంగా నమోదు చేయబడింది! 3 నుండి 5 పని దినాలలోపు మిమ్మల్ని సంప్రదిస్తాము.",
      refIdLabel: "రిఫరెన్స్ ఐడీ:",
      deptLabel: "విభాగం:",
      attachedLabel: "జతచేసిన ఫైల్:",
      closeLabel: "మూసివేయండి",
    },
    verify: {
      bannerTitle: "సభ్యుని గుర్తింపు తనిఖీ",
      bannerSub: "అధికారిక మాల మహానాడు క్యూఆర్ & సభ్యత్వ ఐడీ కార్డుల ప్రామాణికతను తనిఖీ చేయండి",
      breadcrumb: "ఐడీ తనిఖీ",
      badge: "క్యూఆర్ వెరిఫికేషన్ పోర్టల్",
      lookupTitle: "మెంబర్ ఐడీ శోధన",
      lookupHint: "జారీ చేయబడిన అధికారిక మెంబర్ ఐడీ నంబరును నమోదు చేయండి",
      inputPlaceholder: "మెంబర్ ఐడీ నమోదు చేయండి...",
      submitBtn: "సభ్యుని ఐడీ తనిఖీ చేయండి",
      samplesHeading: "సభ్యత్వ దరఖాస్తు ఆమోదించబడిన తర్వాత జారీ అయిన అధికారిక ఐడీ నంబరుతో ఇక్కడ తనిఖీ చేయవచ్చు.",
      resultBannerTitle: "సభ్యుని ధృవీకరణ",
      resultBannerSub: "ఐడీ నంబరు తనిఖీ వివరాలు:",
      backLink: "మరొక మెంబర్ ఐడీ తనిఖీ చేయండి",
      loading: "సభ్యుని వివరాలు తనిఖీ అవుతున్నాయి...",
      verifiedHeading: "ధృవీకరించబడిన సభ్యుడు",
      verifiedSub: "మాల మహానాడు అధికారిక గుర్తింపు నిర్ధారించబడింది",
      idLabel: "సభ్యత్వ ఐడీ",
      nameLabel: "పేరు",
      phoneLabel: "ఫోన్ నంబరు",
      statusLabel: "స్థితి",
      activeStatus: "క్రియాశీల సభ్యుడు (Active)",
      notFoundHeading: "సభ్యుని వివరాలు లభించలేదు",
      notFoundEmpty: "నమోదు చేసిన మెంబర్ ఐడీ ధృవీకరించబడలేదు.",
      pendingNote: "ప్రస్తుతం పెండింగ్ / ఆమోదం కోసం వేచి ఉంది.",
    },
    noticePage: {
      bannerTitle: "అధికారిక పథకం & కార్యక్రమ ప్రకటన",
      bannerSub: "పూర్తి వివరాలు, అర్హతలు, కావాల్సిన పత్రాలు మరియు దరఖాస్తు లింక్",
      breadcrumb: "ప్రకటన వివరాలు",
      badge: "అధికారిక ప్రకటన",
      publishedLabel: "ప్రచురణ తేదీ:",
      scopeLabel: "ప్రాంతం / పరిధి:",
      scheduleLabel: "సమయం / ప్రయోజనం:",
      summaryHeading: "ప్రకటన & పథక వివరాలు",
      printBtn: "ప్రింట్ / PDF సేవ్",
      backHomeBtn: "హోమ్ పేజీకి వెళ్ళండి",
      notFoundTitle: "ప్రకటన వివరాలు లభించలేదు",
      notFoundDesc: "ఈ ప్రకటన లింక్ అందుబాటులో లేదు లేదా తొలగించబడింది.",
    },
    track: {
      bannerTitle: "దరఖాస్తు & సమస్యల ట్రాకింగ్ పోర్టల్",
      bannerSub: "విద్యార్థి స్కాలర్‌షిప్, ఉద్యోగ సహాయం, రైతు లేదా వైద్య సహాయ దరఖాస్తు ఎక్కడుందో గోప్యంగా తనిఖీ చేయండి",
      breadcrumb: "దరఖాస్తు ట్రాకింగ్",
      badge: "గోప్యతతో కూడిన స్థితి తనిఖీ",
      formTitle: "మీ దరఖాస్తు వివరాలను తెలుసుకోండి",
      formDesc: "రిఫరెన్స్ ఐడీ మరియు నమోదు చేసిన 10 అంకెల మొబైల్ నంబరును నమోదు చేయండి.",
      refLabel: "రిఫరెన్స్ ఐడీ *",
      refPlaceholder: "ఉదా: MM-CMP-2026-401",
      phoneLabel: "నమోదిత మొబైల్ నంబరు *",
      phonePlaceholder: "10 అంకెల ఫోన్ నంబరు",
      submitBtn: "దరఖాస్తు స్థితి చూడండి",
      checking: "తనిఖీ అవుతోంది...",
      privacyNoteTitle: "100% గోప్యతా రక్షణ",
      privacyNoteBody:
        "లబ్ధిదారుని పేరు, ఫోన్ నంబరు, చిరునామా, ఆధార్ లేదా వైద్య వివరాలు పబ్లిక్‌గా ఎక్కడా ప్రదర్శించబడవు. కేవలం దరఖాస్తు ఎక్కడ ఉంది, ఎవరు పరిశీలిస్తున్నారు మరియు తీసుకున్న చర్య మాత్రమే కనిపిస్తాయి.",
      stages: [
        { step: 1, title: "నమోదైంది", sub: "24/7 మానిటరింగ్ డెస్క్ స్వీకరించింది" },
        { step: 2, title: "పరిశీలనలో ఉంది", sub: "సంబంధిత విభాగం & కమిటీ పరిశీలన" },
        { step: 3, title: "చర్య తీసుకోబడింది", sub: "ప్రభుత్వ విభాగం / సహాయ చర్య ప్రారంభం" },
        { step: 4, title: "ముగింపు", sub: "సమస్య పరిష్కరించబడింది / ఫైల్ మూసివేత" },
      ],
      statusOverviewTitle: "ప్రస్తుత దరఖాస్తు నివేదిక",
      refIdCaption: "రిఫరెన్స్ నంబరు",
      categoryCaption: "సహాయ విభాగం",
      unitCaption: "పరిశీలిస్తున్న విభాగం / అధికారి బృందం",
      actionCaption: "తీసుకున్న చర్య & తాజా గమనిక",
      submittedCaption: "నమోదు తేదీ",
      updatedCaption: "చివరి నవీకరణ",
      privacyProtectedTag: "వ్యక్తిగత & వైద్య వివరాలు గోప్యంగా దాచబడినవి",
      errMissing: "దయచేసి సరైన రిఫరెన్స్ ఐడీ మరియు 10 అంకెల మొబైల్ నంబరును నమోదు చేయండి.",
      errNotFound: "మీరు ఇచ్చిన రిఫరెన్స్ ఐడీ మరియు మొబైల్ నంబరుతో దరఖాస్తు కనుగొనబడలేదు.",
      newApplicationLink: "కొత్త సహాయం లేదా ఫిర్యాదు నమోదు చేయండి",
    },
    knowledgeCentre: {
      bannerTitle: "మాల అవగాహన & విజ్ఞాన కేంద్రం",
      bannerSub: "Mala Awareness & Knowledge Centre — రాజ్యాంగ హక్కులు, విద్య, స్కాలర్‌షిప్‌లు, న్యాయ మార్గదర్శనం & ప్రజా కార్యక్రమాల సమాచారం",
      breadcrumb: "విజ్ఞాన కేంద్రం",
      badge: "విద్య, హక్కులు & డిజిటల్ చైతన్యం",
      searchPlaceholder: "రాజ్యాంగ హక్కులు, స్కాలర్‌షిప్, ట్రాకింగ్ లేదా డిజిటల్ డేటా గురించి వెతకండి...",
      filterTabs: [
        { id: "all" as const, label: "అన్ని అంశాలు" },
        { id: "rights" as const, label: "రాజ్యాంగ హక్కులు" },
        { id: "education" as const, label: "విద్య & స్కాలర్‌షిప్" },
        { id: "legal" as const, label: "న్యాయం & ట్రాకింగ్" },
        { id: "data" as const, label: "డిజిటల్ డేటా" },
        { id: "activities" as const, label: "ప్రధాన కార్యక్రమాలు" },
      ],
      activitiesHeading: "మాల మహానాడు 5 ప్రధాన కార్యక్రమాలు (Core Activities)",
      activitiesSub: "విద్య, ఉద్యమాలు, సేవ, చట్టబద్ధ పోరాటాలు మరియు సంఘటిత నిర్మాణం",
      trackBannerTitle: "విద్య, ఉద్యోగ, రైతు లేదా వైద్య సహాయం కోరారా?",
      trackBannerDesc:
        "మీ దరఖాస్తు ఎక్కడ ఉంది, ఎవరు పరిశీలిస్తున్నారు, ఏ చర్య తీసుకున్నారో వ్యక్తిగత గోప్యతతో వెంటనే ట్రాక్ చేయండి.",
      trackBtn: "దరఖాస్తు ట్రాకర్ తెరవండి",
      applyBtn: "సహాయం / ఫిర్యాదు నమోదు",
    },
    admin: {
      panelTitle: "అడ్మిన్ ప్యానెల్",
      checkingSession: "అడ్మిన్ సెషన్ తనిఖీ అవుతోంది...",
      visitSite: "ప్రధాన వెబ్‌సైట్‌కు వెళ్ళండి",
      liveSite: "ప్రత్యక్ష వెబ్‌సైట్",
      logout: "లాగౌట్",
      nav: {
        dashboard: "డ్యాష్‌బోర్డ్",
        content: "వెబ్‌సైట్ CMS",
        members: "సభ్యులు",
        donations: "విరాళాలు",
        complaints: "ఫిర్యాదులు",
        gallery: "గ్యాలరీ",
        socialMedia: "సోషల్ మీడియా",
      },
      loginTitle: "అడ్మిన్ లాగిన్",
      loginSub: "మాల మహానాడు సభ్యత్వ నిర్వహణ విభాగం",
      usernameLabel: "వినియోగదారు పేరు (Username)",
      passwordLabel: "పాస్‌వర్డ్ (Password)",
      demoCredentials: "",
      signInBtn: "సైన్ ఇన్ చేయండి",
      loginError: "వినియోగదారు పేరు లేదా పాస్‌వర్డ్ తప్పుగా ఉంది. దయచేసి మళ్ళీ ప్రయత్నించండి.",
      dashTitle: "అడ్మిన్ డ్యాష్‌బోర్డ్",
      dashSub: "సభ్యులు, విరాళాలు, ఫిర్యాదులు మరియు గ్యాలరీ సమీక్ష & గణాంకాలు",
      kpiMembers: "మొత్తం సభ్యులు",
      kpiDonations: "మొత్తం విరాళాలు",
      kpiComplaints: "మొత్తం ఫిర్యాదులు",
      kpiGallery: "గ్యాలరీ (చిత్రాలు, వీడియోలు)",
      recentApps: "తాజా సభ్యత్వ దరఖాస్తులు",
      manageAll: "అన్నీ నిర్వహించండి",
      recentComplaints: "తాజా ఫిర్యాదుల జాబితా",
      goDetails: "వివరాలకు వెళ్ళండి",
      membersTitle: "సభ్యుల నిర్వహణ",
      membersSub: "దరఖాస్తులను ఆమోదించండి, సభ్యుల వివరాలను నిర్వహించండి మరియు CSV ఎగుమతి చేయండి",
      approvedMembers: "ఆమోదించబడిన సభ్యులు",
      pendingApps: "పెండింగ్ దరఖాస్తులు",
      allStates: "అన్ని రాష్ట్రాలు",
      allDistricts: "అన్ని జిల్లాలు",
      allMandals: "అన్ని మండలాలు",
      exportCsv: "CSV డౌన్‌లోడ్",
      donationsTitle: "విరాళాల నిర్వహణ",
      donationsSub: "లావాదేవీ రిఫరెన్స్‌లను తనిఖీ చేసి రసీదులను జారీ చేయండి",
      allStatuses: "అన్ని స్థితులు",
      complaintsTitle: "ఫిర్యాదుల నిర్వహణ",
      complaintsSub: "ఫిర్యాదుల పరిష్కార స్థితిని ట్రాక్ చేసి 3-5 పని దినాలలోపు సంప్రదించండి",
      allCategories: "అన్ని విభాగాలు",
      galleryTitle: "గ్యాలరీ నిర్వహణ",
      gallerySub: "ప్రజా గ్యాలరీ కోసం ఫోటోలు మరియు వీడియోలను జోడించండి లేదా తొలగించండి",
      addItem: "కొత్త అంశాన్ని జోడించండి",
      addModalTitle: "కొత్త గ్యాలరీ అంశాన్ని జోడించండి",
      saveBtn: "సేవ్ చేయండి",
    },
    legal: {
      privacyTitle: "గోప్యతా విధానం",
      privacySub: "సభ్యులు, దాతలు మరియు ఫిర్యాదుదారుల సమాచారాన్ని మాల మహానాడు ఎలా సంరక్షిస్తుందో తెలుసుకోండి",
      privacySections: [
        {
          heading: "1. మేము సేకరించే సమాచారం",
          body: "సభ్యత్వ దరఖాస్తు, విరాళాల ధృవీకరణ మరియు ఫిర్యాదుల నమోదు ఫారమ్‌ల ద్వారా మీరు స్వచ్ఛందంగా అందించిన వ్యక్తిగత, చిరునామా మరియు గుర్తింపు వివరాలను సంస్థాగత పరిపాలన మరియు డిజిటల్ ఐడీ కార్డు జారీ కోసం మాత్రమే ఉపయోగిస్తాము.",
        },
        {
          heading: "2. గోప్యత & డేటా రక్షణ",
          body: "అన్ని ఫిర్యాదులు మరియు గుర్తింపు వివరాలు (ఆధార్ రిఫరెన్స్ నంబర్లు, ఫోటోలు సహా) అత్యంత గోప్యతతో భద్రపరచబడతాయి. మూడవ పక్షాలకు ఎటువంటి సమాచారం విక్రయించబడదు లేదా పంచబడదు.",
        },
      ],
      privacyContactHeading: "3. సంప్రదింపు వివరాలు",
      privacyContactBefore: "సమాచార సవరణలు లేదా సందేహాల కోసం ",
      privacyContactMiddle: " కు ఇమెయిల్ పంపండి లేదా ",
      privacyContactAfter: " లో సంప్రదించండి.",
      termsTitle: "సేవా నిబంధనలు",
      termsSub: "సమాజ పోర్టల్ వినియోగ మార్గదర్శకాలు, సభ్యత్వ నియమాలు మరియు డిజిటల్ ఐడీ కార్డు నిబంధనలు",
      terms1Heading: "1. సభ్యత్వం & ఐడీ కార్డు యాజమాన్యం",
      terms1Body:
        "జారీ చేయబడిన మాల మహానాడు గుర్తింపు కార్డులు మాల మహానాడు సంస్థ ఆస్తి. ఈ కార్డును ఇతరులకు బదిలీ చేయరాదు. ఎవరికైనా దొరికిన పక్షంలో బంజారా హిల్స్, హైదరాబాద్‌లోని కేంద్ర కార్యాలయానికి తిరిగి ఇవ్వవలెను.",
      terms2Heading: "2. నియమ నిబంధనలు — సభ్యత్వ రద్దు",
      terms3Heading: "3. ఫిర్యాదుల సమర్పణ",
      terms3Body:
        "ఫిర్యాదులు దాఖలు చేసే వినియోగదారులు నిజమైన సమాచారాన్ని మాత్రమే నమోదు చేయాలి. తప్పుడు లేదా దురుద్దేశపూరిత ఫిర్యాదులు తిరస్కరించబడతాయి.",
      sitemapTitle: "సైట్‌మ్యాప్",
      sitemapSub: "మాల మహానాడు ప్రజా పోర్టల్‌లోని అన్ని పేజీల సమగ్ర జాబితా",
      sitemapGroups: [
        {
          title: "ప్రజా పోర్టల్",
          links: [
            { label: "హోమ్", href: "/" },
            { label: "మాల మహానాడు గురించి & చరిత్ర", href: "/about" },
            { label: "ప్రధాన నాయకులు", href: "/key-persons" },
            { label: "ముఖ్య నాయకులు (విభాగాలు)", href: "/important-persons" },
            { label: "జిల్లా అధ్యక్షుల జాబితా", href: "/district-persons" },
            { label: "సోషల్ మీడియా అప్‌డేట్లు", href: "/social-media" },
            { label: "ఫోటో & వీడియో గ్యాలరీ", href: "/gallery" },
          ],
        },
        {
          title: "సభ్యత్వం & ప్రజా సేవలు",
          links: [
            { label: "సభ్యునిగా చేరండి & డిజిటల్ ఐడీ కార్డు", href: "/membership" },
            { label: "సభ్యుని ఐడీ తనిఖీ", href: "/verify" },
            { label: "దరఖాస్తు & సమస్య ట్రాకర్", href: "/track" },
            { label: "మాల అవగాహన & విజ్ఞాన కేంద్రం", href: "/knowledge-centre" },
            { label: "మా ఆశయానికి తోడ్పడండి (విరాళాలు)", href: "/donations" },
            { label: "ఫిర్యాదు నమోదు", href: "/complaints" },
          ],
        },
        {
          title: "పరిపాలన & నియమాలు",
          links: [
            { label: "అడ్మిన్ లాగిన్", href: "/admin-login" },
            { label: "గోప్యతా విధానం", href: "/privacy-policy" },
            { label: "సేవా నిబంధనలు", href: "/terms-of-service" },
          ],
        },
      ],
      notFoundHeading: "క్షమించండి! పేజీ కనుగొనబడలేదు",
      notFoundDesc: "మీరు వెతుకుతున్న పేజీ అందుబాటులో లేదు లేదా మార్చబడింది.",
      notFoundBtn: "హోమ్ పేజీకి తిరిగి వెళ్ళండి",
    },
  },
  en: {
    langSwitchButton: "తెలుగు",
    langSwitchAria: "వెబ్‌సైట్‌ను తెలుగులోకి మార్చండి",
    regionSwitcher: {
      label: "Region:",
      ariaLabel: "Select regional view",
      options: [
        { id: "central" as const, label: "All (TS & AP)", shortLabel: "All" },
        { id: "telangana" as const, label: "Telangana", shortLabel: "Telangana" },
        { id: "andhra_pradesh" as const, label: "Andhra Pradesh", shortLabel: "Andhra Pradesh" },
      ],
      scopeHints: {
        central: "Telangana & Andhra Pradesh",
        telangana: "Telangana",
        andhra_pradesh: "Andhra Pradesh",
      },
    },
    shell: {
      topDigitalId: "Digital ID Card",
      topComplaints: "Grievances",
      topVerify: "Verify Member ID",
      joinCta: "Join Membership",
      donateCta: "Donate",
      mobileJoin: "Join",
      mobileDonate: "Donate",
      primaryNavAria: "Primary navigation",
      searchAria: "Search",
      verifyAria: "Verify Member ID",
      districtAria: "District Presidents",
      openMenuAria: "Open navigation menu",
      closeMenuAria: "Close navigation menu",
      submenuAriaSuffix: "submenu",
      hqHelpline: "Headquarters Helpline",
      searchPlaceholder: "Search leaders, districts, news, membership...",
      closeSearchAria: "Close search",
      quickLinksTitle: "Quick Links",
      quickLinks: [
        { label: "Become a Member", href: "/membership" },
        { label: "Track Application", href: "/track" },
        { label: "File a Complaint", href: "/complaints" },
        { label: "Knowledge Centre", href: "/knowledge-centre" },
        { label: "District Presidents", href: "/district-persons" },
      ],
      noSearchResultsPrefix: "No results found for",
      footerBannerLead: "Educate! • Agitate! • Organise! —",
      footerBannerBrand: "Jai Bhim • Mala Mahanadu",
      footerQuickLinksHeading: "Quick Links",
      footerServicesHeading: "Services & Portal",
      footerContactHeading: "Contact Us",
      footerQuickLinks: [
        { label: "Home", href: "/" },
        { label: "About Mala Mahanadu", href: "/about" },
        { label: "Mala Awareness & Knowledge Centre", href: "/knowledge-centre" },
        { label: "Key Persons", href: "/key-persons" },
        { label: "Important Persons", href: "/important-persons" },
        { label: "District Presidents", href: "/district-persons" },
        { label: "Photo & Video Gallery", href: "/gallery" },
        { label: "Become a Member", href: "/membership" },
      ],
      footerServicesLinks: [
        { label: "Track Application & Case", href: "/track" },
        { label: "File Complaint / Seek Help", href: "/complaints" },
        { label: "Support & Donations", href: "/donations" },
        { label: "Verify Member ID", href: "/verify" },
        { label: "Admin Login Portal", href: "/admin-login" },
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Terms of Service", href: "/terms-of-service" },
        { label: "Sitemap", href: "/sitemap" },
      ],
      privacyLabel: "Privacy Policy",
      termsLabel: "Terms of Service",
      sitemapLabel: "Sitemap",
      toastBadge: "Breaking Update",
      dismissAria: "Dismiss notification",
      scrollTopAria: "Back to top",
      breadcrumbHome: "Home",
      breadcrumbAria: "Breadcrumb",
    },
    home: {
      breakingLabel: "Latest News",
      heroAria: "Campaign Hero Banners",
      prevBannerAria: "Previous Banner",
      nextBannerAria: "Next Banner",
      slideAriaPrefix: "Slide",
      topNewsHeading: "Top News",
      readMoreBtn: "Read Full Story",
      recentHeading: "Recent Events",
      liveBadge: "LIVE",
      moreNews: "More News",
      leadershipHeading: "Our Leadership",
      prevLeaderAria: "Previous Leader",
      nextLeaderAria: "Next Leader",
      leadersDetailBtn: "Full Leadership Profiles",
      telanganaCol: "Telangana Districts",
      nationalCol: "Andhra Pradesh & National",
      welfareCol: "Youth, Education & Health",
      moreCol: "More",
      visionSubtitle: "Equitable & Socially Just Society",
      missionSubtitle: "Collective Action & Upliftment",
      learnMoreInfo: "Learn More",
      pollBadge: "Opinion Poll",
      votesUnit: "votes",
      votedBtn: "Vote Recorded",
      voteSubmitBtn: "Submit Opinion",
      totalResponsesPrefix: "Total",
      totalResponsesSuffix: "responses",
      broadcastHeading: "Live Broadcasts & Videos",
      viewAll: "View All",
      founderHeading: "Our Founders — Our Inspiration",
      founderSubheading: "Bharat Ratna Dr. B.R. Ambedkar & Late Sri P.V. Rao Garu",
      founderCaption: "“Educate, Agitate, Organise” — Eternal Inspiration of Mala Mahanadu",
      pvRaoName: "Late Sri P.V. Rao Garu",
      pvRaoRole: "Founder • Mala Mahanadu",
      pvRaoBio:
        "Laid the foundation for the Mala Mahanadu movement in 1997 to protect Mala community dignity and constitutional safeguards.",
      pillarsHeading: "Empowering Millions With Dignity & Strength",
      pillarsSubtitle: "Education, Agriculture, Women's Dignity & Youth Development",
      galleryHeading: "Photo & Event Gallery",
      moreGalleryBtn: "More Galleries",
      socialPlatformSuffix: "Channel",
      socialFollowPrefix: "Follow on",
      quickJoinHeading: "Mala Mahanadu Membership — Quick Registration",
      quickJoinBadge: "Digital ID Card",
      quickJoinStep: "Personal Details (Step 1):",
      titleLabel: "Title",
      titleOptions: [
        { value: "Mr.", label: "Mr." },
        { value: "Mrs.", label: "Mrs." },
        { value: "Ms.", label: "Ms." },
      ],
      fullNameLabel: "Full Name *",
      fullNamePlaceholder: "Enter your full name",
      phoneLabel: "Phone Number *",
      phonePlaceholder: "10-digit mobile number",
      emailLabel: "Email Address (Optional)",
      quickConfirmText:
        "I verify that the details entered above are accurate and would like to proceed to complete my Mala Mahanadu membership application.",
      quickBankHint: "Click here for Bank Transfer or UPI donation details",
      quickNextBtn: "Next: Full Application",
      quickErrName: "Please enter your full name.",
      quickErrPhone: "Please enter a valid 10-digit mobile number.",
      quickErrAccept: "Please check the confirmation box to proceed.",
      testimonialsHeading: "Our People Say",
      testimonialsSubheading:
        "Hear from our community leaders and members about their vision for the Mala community",
      orgHeading: "Empowering Communities Across Telangana & Andhra Pradesh",
      orgLearnMore: "Learn More About Us",
      orgDistrictList: "District Presidents",
      closeLabel: "Close",
      joinMembership: "Join Membership",
      initiativesHeading: "Programs, Events & Welfare Schemes",
      initiativesSubtitle:
        "Select All (TS & AP), Telangana, or Andhra Pradesh to view tailored programs, events, and welfare schemes",
      initiativeTabs: [
        { id: "all" as const, label: "All" },
        { id: "program" as const, label: "Programs" },
        { id: "event" as const, label: "Events" },
        { id: "scheme" as const, label: "Schemes" },
      ],
      categoryLabels: {
        program: "Program",
        event: "Event",
        scheme: "Welfare Scheme",
      },
      regionBadges: {
        central: "Mala Mahanadu",
        telangana: "Telangana",
        andhra_pradesh: "Andhra Pradesh",
      },
      emptyInitiatives: "Official programs, events & announcements will be updated soon.",
      emptyTicker: "Official news updates and announcements will be posted soon.",
      emptyNews: "Top featured news will be updated soon.",
      emptyBulletins: "Recent bulletins will be published once official updates arrive.",
      emptyUpdates: "Official regional updates will be added soon.",
      emptyPollTitle: "Official community poll will open soon.",
      emptyPollDesc: "New priority poll topics will appear here once configured by the committee.",
      emptyBroadcast: "Featured broadcast videos will be updated soon.",
      emptyGallery: "Photo & video gallery items will be added soon.",
      emptyTestimonials: "Community testimonials will be updated soon.",
    },
    schemesBoard: {
      heading: "Announcements & Government Welfare Schemes",
      publishedLabel: "Published on",
      clickHere: "Click Here",
      allFilter: "All",
      categories: {
        education: "Education",
        employment: "Loans & Jobs",
        housing: "Housing",
        welfare: "Welfare",
      },
      countSuffix: "Schemes",
      deptLabel: "Department:",
      eligibilityLabel: "Eligibility:",
      benefitLabel: "Key Benefits:",
      docsLabel: "Required Documents:",
      helpdeskBtn: "Request Mala Mahanadu Helpdesk",
      closeLabel: "Close",
    },
    idCard: {
      frontTab: "Front Side",
      backTab: "Back Side (QR)",
      flipBtn: "Flip Card",
      printBtn: "Print / Save PDF",
      title: "MALA MAHANADU",
      regNoBadge: "Regd. No. 2377/1997",
      subtitle: "(State Unit)",
      validThru: "Valid Upto : 31-12-2026",
      nameLabel: "Name :",
      designationLabel: "Designation :",
      stateLabel: "State :",
      idNoLabel: "ID No :",
      mobileLabel: "Mobile :",
      officialPhoneLabel: "Official Mala Mahanadu :",
      defaultDesignation: "Member",
      defaultState: "Telangana",
      previewIdValue: "MM-TS-STATE-PREVIEW",
      regLine: "Regd. No. 2377/1997 • Jai Bhim",
      signLabel: "Authorized Signatory",
      backHeader: "MALA MAHANADU — MEMBER DETAILS",
      fatherLabel: "Father's / Spouse Name :",
      addressLabel: "Address:",
      bloodLabel: "Blood Group:",
      emergencyLabel: "Official Mala Mahanadu:",
      objectiveHeading: "Organization's Objective:",
      disclaimer:
        "This ID card is the property of Mala Mahanadu. If found, please return to Mala Mahanadu Office.",
      scanVerify: "Scan to Verify",
    },
    about: {
      bannerTitle: "About Mala Mahanadu",
      bannerSub: "Our Journey, Our Mission, Our Commitment",
      breadcrumb: "About Us",
      badge: "Serving Since 1997",
      joinBtn: "Become a Member",
      meetLeadersBtn: "Meet Key Persons",
      visionHeading: "Equality & Constitutional Values",
      missionHeading: "Our Mission — Empowerment of the Mala Community",
      coreActivitiesHeading: "Core Activities",
      coreActivitiesSub: "Awareness, Education, Social Service, Legal Battles & Organized Action",
      summaryBadge: "Summary",
      knowledgeCentreCta: "Visit Mala Awareness & Knowledge Centre",
      keyElementsHeading: "Key Elements",
      keyElementsSub: "The core principles that guide our approach to community development",
      historySuper: "Mala Community of Andhra Pradesh and Telangana",
      historyHeading: "Historical Background",
      historyFooterNote: "Connect with district committees across Telangana & Andhra Pradesh",
      viewDistrictsLink: "View District Presidents",
    },
    keyPersons: {
      bannerTitle: "Key Persons",
      bannerSub: "Meet our dedicated leadership team working for community upliftment",
      breadcrumb: "Key Persons",
      badge: "National & State Leadership",
      detailsBtn: "Full Biography & Contact",
      msgTitle: "Leadership Message",
      msgQuote:
        "\"Our leadership team is committed to serving the Mala community with dedication, integrity, and passion. We work tirelessly to ensure that every community member has access to education, healthcare, and economic opportunities. Together, we are building a stronger, more prosperous future for our community.\"",
      msgAuthor: "— Mala Mahanadu Leadership Team",
      closeLabel: "Close",
    },
    importantPersons: {
      bannerTitle: "Important Persons & Wing Presidents",
      bannerSub: "Dedicated wing leaders driving youth mobilization, women's empowerment, and grassroots community upliftment",
      breadcrumb: "Important Persons",
      badge: "Wing Leadership",
      detailsBtn: "Full Biography & Contact",
      msgTitle: "Wing Leadership Message",
      msgQuote:
        "\"Youth energy and women's leadership are vital pillars of Mala Mahanadu. Through organized wings across districts and campuses, we advance education, dignity, employment justice, and community solidarity.\"",
      msgAuthor: "— Mala Mahanadu Wing Leadership",
      closeLabel: "Close",
    },
    districtPersons: {
      bannerTitle: "District Presidents",
      bannerSub: "Connect with your district leadership for local civic assistance and events",
      breadcrumb: "District Presidents",
      badge: "District Leadership Units",
      introTitle: "Find Your District President",
      introDesc:
        "Our district presidents work tirelessly at the grassroots level to address local issues, organize community events, and ensure that the voices of our community members are heard at the district level. Feel free to reach out to your district president for any assistance or to get involved in local activities.",
      searchPlaceholder: "Search by president name or district...",
      filterAria: "Filter by district",
      allDistrictsValue: "__ALL__",
      allDistrictsLabel: "All Districts",
      districtSuffix: " District",
      callNow: "Call Now",
      sendEmail: "Send Email",
      howToHeading: "How to Get Involved",
      howCards: [
        {
          title: "Visit Office",
          description: "Visit your district president's office during working hours for in-person assistance.",
        },
        {
          title: "Call Us",
          description: "Call your district president directly for urgent matters and quick assistance.",
        },
        {
          title: "Email Us",
          description: "Send detailed queries and documents via email for proper documentation.",
        },
      ],
    },
    gallery: {
      bannerTitle: "Gallery",
      bannerSub: "View our collection of rallies, leadership portraits, events, and videos",
      breadcrumb: "Gallery",
      badge: "Media & Video Archive",
      allLabel: "All",
      categories: [
        { key: "__ALL__", label: "All" },
        { key: "Rallies", label: "Rallies" },
        { key: "Leadership", label: "Leadership" },
        { key: "Events", label: "Events" },
        { key: "Videos", label: "Videos" },
      ],
      countPrefix: "Showing",
      countSuffix: "items",
      closeLabel: "Close",
    },
    membership: {
      bannerTitle: "Become a Member",
      bannerSub: "Join our community and contribute to social justice and social change",
      breadcrumb: "Membership",
      badge: "Digital ID Card Portal • 2026",
      whyTitle: "Why Join Mala Mahanadu?",
      whySub:
        "By becoming a member of Mala Mahanadu, you join a powerful community dedicated to social justice, equality, and empowerment.",
      formTitle: "Membership Application",
      formSub: "Fill in your details (auto-saved automatically) to generate your live Digital ID preview",
      secPersonal: "Personal Information",
      fullName: "Full Name *",
      fullNamePlaceholder: "Enter your full name (letters only)",
      fatherName: "Father's / Husband's Name *",
      fatherPlaceholder: "Enter father's or husband's name",
      gender: "Gender *",
      genderOptions: [
        { value: "Male", label: "Male" },
        { value: "Female", label: "Female" },
        { value: "Other", label: "Other" },
      ],
      dob: "Date of Birth * (DD / MM / YYYY)",
      dayPlaceholder: "DD",
      monthPlaceholder: "MM",
      yearPlaceholder: "YYYY",
      caste: "Caste *",
      casteDefault: "Mala",
      bloodGroup: "Blood Group",
      aadhaar: "Aadhar Card Number *",
      aadhaarPlaceholder: "123456789012 (12 digits)",
      designation: "Designation (73 Organizational Roles)",
      secContact: "Contact Information",
      phone: "Phone Number *",
      phonePlaceholder: "9876543210 (10 digits)",
      email: "Email Address",
      emailPlaceholder: "your.email@example.com",
      autoTeluguOn: "Telugu Typing: ON",
      autoTeluguOff: "Telugu Typing: OFF",
      teluguLivePrefix: "Telugu:",
      applyTeluguBtn: "Convert to Telugu",
      secAddress: "Address Information",
      state: "State *",
      stateValue: "Telangana",
      stateValueAp: "Andhra Pradesh",
      district: "District * (33 Districts)",
      districtAp: "District * (28 Districts)",
      selectDistrict: "Select district",
      mandal: "Mandal *",
      selectMandal: "Select mandal",
      selectDistrictFirst: "Please select a district first",
      village: "Village / Town",
      villagePlaceholder: "Enter your village",
      fullAddress: "Full Address",
      fullAddressPlaceholder: "House No., Street, Landmark",
      photoTitle: "Photo Upload *",
      takePhoto: "Take Photo",
      chooseGallery: "Choose from Gallery",
      photoHint: "Camera: 2MB max | Gallery: compressed automatically",
      clickPhoto: "Capture Photo",
      submitBtn: "Submit Application",
      successHeading: "Your membership application has been submitted successfully!",
      successIdLabel: "Assigned Member ID:",
      successPendingNote: "(Pending admin approval). Once approved in Admin Portal,",
      successVerifyLink: "Verify Here",
      previewTitle: "Live Digital ID Card Preview",
      verifiedSampleLink: "Sample Verified ID »",
      moreInfoHeading: "Need More Information?",
      rulesHeading: "Terms and Conditions — Cancellation of Membership",
      rulesIntro: "Membership shall be cancelled under the following circumstances:",
      previewFallbackName: "YOUR FULL NAME",
      previewFallbackFather: "Father / Spouse Name",
      previewFallbackDistrict: "Hyderabad",
      previewFallbackMandal: "Khairatabad",
      previewFallbackVillage: "Banjara Hills",
      previewFallbackDistrictAp: "NTR (Vijayawada)",
      previewFallbackMandalAp: "Vijayawada City",
      previewFallbackVillageAp: "Vijayawada",
      errPhotoSize: "Please select a photo under 4MB.",
      errCamera: "Camera unavailable. Please use 'Choose from Gallery'.",
      errFullName: "Full name is required (letters only).",
      errFatherName: "Father's / Husband's name is required.",
      errDob: "Complete Date of Birth (DD / MM / YYYY) is required.",
      errCaste: "Caste field is required.",
      errAadhaar: "Aadhar Card Number must be exactly 12 digits.",
      errPhone: "Phone Number must be exactly 10 digits.",
      errDistrictMandal: "Please select both District and Mandal.",
    },
    donations: {
      bannerTitle: "Support Our Mission",
      bannerSub: "Your contribution helps empower our community through education, healthcare & livelihoods",
      breadcrumb: "Donations",
      badge: "Community Welfare Fund",
      impactHeading: "Your Donation Makes a Difference",
      bankHeading: "Bank Account Details",
      bankSub: "Select your preferred payment method",
      tabs: [
        { id: "upi", label: "UPI" },
        { id: "bank_transfer", label: "Bank" },
        { id: "online_payment", label: "Online" },
        { id: "cheque", label: "Cheque" },
        { id: "cash", label: "Cash" },
      ],
      upiBadge: "Scan & Pay using any UPI app",
      upiLabel: "UPI ID:",
      accInfoHeading: "Account Information",
      bankNameLabel: "Bank Name:",
      accNameLabel: "Account Name:",
      accNoLabel: "Account Number:",
      ifscLabel: "IFSC Code:",
      branchLabel: "Branch:",
      chequeHeading: "Cheque / DD Instructions",
      payableTo: "Payable To:",
      mailTo: "Mail To:",
      cashHeading: "In-Person Cash Contribution",
      cashTextPrefix: "Visit Mala Mahanadu Headquarters at",
      cashTextSuffix: "during working hours for an official receipt.",
      helpHeading: "Need Help?",
      helpSub: "Contact our treasury helpdesk for donation inquiries:",
      formTitle: "Donation Acknowledgment Form",
      formSub: "Submit your transaction reference so we can acknowledge your contribution",
      fullName: "Full Name *",
      fullNamePlaceholder: "Your full name",
      phone: "Phone Number *",
      email: "Email Address",
      method: "Payment Method *",
      methodOptions: [
        { value: "bank_transfer", label: "Bank Transfer" },
        { value: "upi", label: "UPI" },
        { value: "cash", label: "Cash" },
        { value: "cheque", label: "Cheque" },
        { value: "online_payment", label: "Online Payment" },
      ],
      amount: "Donation Amount (₹) *",
      amountPlaceholder: "Enter donation amount",
      notes: "Transaction ID / Reference ID",
      notesPlaceholder: "Enter UTR / UPI reference number or notes",
      submitBtn: "Submit Donation Details",
      errName: "Please enter your full name.",
      errPhone: "Please enter a valid 10-digit phone number.",
      errAmount: "Please enter a donation amount of at least ₹1.",
      modalTitle: "Success!",
      modalDesc: "Your donation has been recorded. Thank you for your contribution!",
      refIdLabel: "Reference ID:",
      donorLabel: "Donor:",
      closeLabel: "Close",
    },
    complaints: {
      bannerTitle: "File a Complaint",
      bannerSub: "Share your concerns confidentially and we'll help you find timely solutions",
      breadcrumb: "Complaints",
      badge: "Public Grievance Redressal Desk",
      helpHeading: "How We Can Help",
      helpDesc:
        "Mala Mahanadu is committed to addressing the concerns and grievances of our community members. Whether you're facing educational barriers, employment discrimination, or any other issues, we're here to provide support and work towards resolution. Your complaints are handled with confidentiality and urgency.",
      importantHeading: "Important Information",
      formTitle: "Submit Your Complaint",
      formSub: "Fill out the form below with detailed information about your concern",
      secPersonal: "Personal Information",
      fullName: "Full Name *",
      fullNamePlaceholder: "Your full name",
      phone: "Phone Number *",
      email: "Email Address",
      address: "Address",
      addressPlaceholder: "Your complete address",
      secDetails: "Complaint Details",
      typeLabel: "Complaint Type *",
      categories: [
        { value: "Scholarship", label: "Student Scholarship Aid" },
        { value: "Employment", label: "Unemployed Youth / Job Aid" },
        { value: "Agriculture", label: "Farmer / Agriculture Issue" },
        { value: "Healthcare", label: "Medical Assistance & Healthcare" },
        { value: "Education", label: "Academic / Institution Issue" },
        { value: "Infrastructure", label: "Village Infrastructure" },
        { value: "Social Welfare", label: "Social Welfare & Pensions" },
        { value: "Other", label: "Other" },
      ],
      privacyBadge: "Strict Privacy Protection: Personal identity & medical details are never publicly exposed.",
      trackLinkTitle: "Already submitted a request?",
      trackLinkBtn: "Track Your Application Status Privately",
      subjectLabel: "Subject *",
      subjectPlaceholder: "Short title describing your grievance",
      descLabel: "Detailed Description *",
      descPlaceholder: "Provide full context, location, dates, and assistance needed...",
      uploadLabel: "Supporting Documents (Optional)",
      uploadEmpty: "Upload File (Supported: JPG, PNG, GIF, PDF, TXT)",
      uploadAttachedPrefix: "Attached file:",
      chooseFile: "Upload File",
      submitBtn: "Submit Complaint",
      errName: "Please enter your full name.",
      errPhone: "Please enter a valid 10-digit phone number.",
      errSubject: "Please enter a brief subject for your complaint.",
      errDesc: "Please provide a detailed description of your issue.",
      modalTitle: "Success!",
      modalDesc: "Your complaint has been submitted successfully! We will contact you within 3-5 working days.",
      refIdLabel: "Reference ID:",
      deptLabel: "Category:",
      attachedLabel: "Attached File:",
      closeLabel: "Close",
    },
    verify: {
      bannerTitle: "Verify Member ID",
      bannerSub: "Verify authentic Mala Mahanadu QR codes and official digital membership cards",
      breadcrumb: "Verify ID",
      badge: "QR Verification Portal",
      lookupTitle: "Member ID Lookup",
      lookupHint: "Enter an issued official Membership ID number",
      inputPlaceholder: "Enter Member ID...",
      submitBtn: "Verify Member",
      samplesHeading: "Enter an official Membership ID issued after application approval to verify authenticity.",
      resultBannerTitle: "Member Verification",
      resultBannerSub: "Verification record for ID:",
      backLink: "Verify another Member ID",
      loading: "Verifying member...",
      verifiedHeading: "Verified Member",
      verifiedSub: "Official Mala Mahanadu identity confirmed",
      idLabel: "Membership ID",
      nameLabel: "Name",
      phoneLabel: "Phone",
      statusLabel: "Status",
      activeStatus: "Active",
      notFoundHeading: "Member Not Found",
      notFoundEmpty: "The member ID could not be verified.",
      pendingNote: "Currently awaiting admin approval.",
    },
    track: {
      bannerTitle: "Application & Support Tracker",
      bannerSub: "Privately track scholarship, employment, farmer agriculture, and medical support applications without exposing personal data",
      breadcrumb: "Track Application",
      badge: "Privacy-Shielded Case Tracking",
      formTitle: "Check Your Application Status",
      formDesc: "Enter your Reference ID along with the registered 10-digit mobile number.",
      refLabel: "Reference ID *",
      refPlaceholder: "e.g. MM-CMP-2026-401",
      phoneLabel: "Registered Mobile Number *",
      phonePlaceholder: "10-digit mobile number",
      submitBtn: "Track Status",
      checking: "Checking...",
      privacyNoteTitle: "Strict Privacy Guarantee",
      privacyNoteBody:
        "Personal names, phone numbers, home addresses, and sensitive medical notes are strictly concealed from public lookup. Only workflow stage, reviewing desk/unit, and action notes are shown.",
      stages: [
        { step: 1, title: "Submitted", sub: "Received by 24/7 Monitoring Desk" },
        { step: 2, title: "Under Review", sub: "Reviewed by designated committee" },
        { step: 3, title: "Action Taken", sub: "Official representation / aid initiated" },
        { step: 4, title: "Closed / Resolved", sub: "Outcome confirmed and file closed" },
      ],
      statusOverviewTitle: "Live Case Status Report",
      refIdCaption: "Reference ID",
      categoryCaption: "Support Category",
      unitCaption: "Assigned Reviewing Desk / Unit",
      actionCaption: "Official Action Taken",
      submittedCaption: "Submitted Date",
      updatedCaption: "Last Updated",
      privacyProtectedTag: "Personal & Medical Details Privately Masked",
      errMissing: "Please enter a valid Reference ID and 10-digit mobile number.",
      errNotFound: "No application found matching that Reference ID and mobile number.",
      newApplicationLink: "Submit a New Support Request / Complaint",
    },
    knowledgeCentre: {
      bannerTitle: "Mala Awareness & Knowledge Centre",
      bannerSub: "Constitutional Rights, Scholarships, Legal Remedies, Digital Census & Organized Empowerment",
      breadcrumb: "Knowledge Centre",
      badge: "Rights, Education & Digital Knowledge",
      searchPlaceholder: "Search constitutional rights, scholarships, tracking, or digital census...",
      filterTabs: [
        { id: "all" as const, label: "All Topics" },
        { id: "rights" as const, label: "Constitutional Rights" },
        { id: "education" as const, label: "Education & Scholarships" },
        { id: "legal" as const, label: "Legal & Tracking" },
        { id: "data" as const, label: "Digital Data" },
        { id: "activities" as const, label: "Core Activities" },
      ],
      activitiesHeading: "5 Core Activities of Mala Mahanadu",
      activitiesSub: "Awareness, Youth Education, Social Service, Legal Advocacy & Grassroots Mobilization",
      trackBannerTitle: "Applied for Scholarship, Job, Farmer, or Medical Aid?",
      trackBannerDesc:
        "Check exactly where your petition is, who is reviewing it, and what action has been taken—without exposing private medical or identity details.",
      trackBtn: "Open Application Tracker",
      applyBtn: "File Request / Complaint",
    },
    noticePage: {
      bannerTitle: "Official Scheme & Program Notification",
      bannerSub: "Complete notification details, eligibility, required documents, and application link",
      breadcrumb: "Notice Details",
      badge: "Official Bulletin",
      publishedLabel: "Published on:",
      scopeLabel: "Scope / Location:",
      scheduleLabel: "Schedule / Benefit:",
      summaryHeading: "Program & Notice Overview",
      printBtn: "Print / Save PDF",
      backHomeBtn: "Back to Home",
      notFoundTitle: "Notification Not Found",
      notFoundDesc: "This notice link is unavailable or could not be located.",
    },
    admin: {
      panelTitle: "Admin Panel",
      checkingSession: "Checking admin session...",
      visitSite: "Visit Main Site",
      liveSite: "Live Site",
      logout: "Logout",
      nav: {
        dashboard: "Dashboard",
        content: "Website CMS",
        members: "Members",
        donations: "Donations",
        complaints: "Complaints",
        gallery: "Gallery",
        socialMedia: "Social Media",
      },
      loginTitle: "Admin Login",
      loginSub: "Mala Mahanadu Membership Management",
      usernameLabel: "Username",
      passwordLabel: "Password",
      demoCredentials: "",
      signInBtn: "Sign In",
      loginError: "Invalid username or password. Please verify your credentials and try again.",
      dashTitle: "Admin Dashboard",
      dashSub: "Overview and Analytics across Members, Donations, Complaints & Gallery",
      kpiMembers: "Total Members",
      kpiDonations: "Total Donations",
      kpiComplaints: "Total Complaints",
      kpiGallery: "Gallery (Images, Videos)",
      recentApps: "Recent Member Applications",
      manageAll: "Manage All",
      recentComplaints: "Recent Complaints",
      goDetails: "View Details",
      membersTitle: "Member Dashboard",
      membersSub: "Approve applications, manage member records, and export CSV",
      approvedMembers: "Approved Members",
      pendingApps: "Pending Applications",
      allStates: "All States",
      allDistricts: "All Districts",
      allMandals: "All Mandals",
      exportCsv: "Export CSV",
      donationsTitle: "Donations Management",
      donationsSub: "Verify payment references and issue donor acknowledgments",
      allStatuses: "All Statuses",
      complaintsTitle: "Complaints Management",
      complaintsSub: "Track complaint resolution status within 3-5 working days",
      allCategories: "All Types",
      galleryTitle: "Gallery Management",
      gallerySub: "Manage photos and videos for the public gallery",
      addItem: "Add New Item",
      addModalTitle: "Add New Gallery Item",
      saveBtn: "Save Item",
    },
    legal: {
      privacyTitle: "Privacy Policy",
      privacySub: "How Mala Mahanadu protects member, donor, and complainant records",
      privacySections: [
        {
          heading: "1. Information We Collect",
          body: "We collect personal, contact, and identity fields voluntarily submitted through membership applications, donation acknowledgments, and grievance forms solely for organizational administration and digital ID card issuance.",
        },
        {
          heading: "2. Confidentiality & Security",
          body: "All complaints and identity documents (including Aadhaar reference numbers and photographs) are treated with strict confidentiality and are never sold or shared with third-party advertisers.",
        },
      ],
      privacyContactHeading: "3. Contact",
      privacyContactBefore: "For data updates or privacy inquiries, email ",
      privacyContactMiddle: " or call ",
      privacyContactAfter: ".",
      termsTitle: "Terms of Service",
      termsSub: "Guidelines governing use of the Mala Mahanadu community portal and ID cards",
      terms1Heading: "1. Membership & ID Card Ownership",
      terms1Body:
        "Issued Mala Mahanadu identity cards remain the property of Mala Mahanadu. Cards are non-transferable and if found must be returned to the Banjara Hills, Hyderabad office.",
      terms2Heading: "2. Terms and Conditions — Cancellation of Membership",
      terms3Heading: "3. Complaints Submission",
      terms3Body:
        "Users filing grievances agree to provide truthful information. False or malicious complaints may lead to appropriate legal action.",
      sitemapTitle: "Sitemap",
      sitemapSub: "Complete route index of the Mala Mahanadu public portal",
      sitemapGroups: [
        {
          title: "Public Portal",
          links: [
            { label: "Home", href: "/" },
            { label: "About & Historical Background", href: "/about" },
            { label: "Key Persons", href: "/key-persons" },
            { label: "Important Persons (Wing Leaders)", href: "/important-persons" },
            { label: "District Presidents Directory", href: "/district-persons" },
            { label: "Social Media Updates", href: "/social-media" },
            { label: "Photo & Video Gallery", href: "/gallery" },
          ],
        },
        {
          title: "Membership & Services",
          links: [
            { label: "Become a Member & Digital ID Card", href: "/membership" },
            { label: "Verify Member ID", href: "/verify" },
            { label: "Application & Case Tracker", href: "/track" },
            { label: "Mala Awareness & Knowledge Centre", href: "/knowledge-centre" },
            { label: "Support Our Mission (Donations)", href: "/donations" },
            { label: "File a Complaint", href: "/complaints" },
          ],
        },
        {
          title: "Admin & Legal",
          links: [
            { label: "Admin Login", href: "/admin-login" },
            { label: "Privacy Policy", href: "/privacy-policy" },
            { label: "Terms of Service", href: "/terms-of-service" },
          ],
        },
      ],
      notFoundHeading: "Oops! Page not found",
      notFoundDesc: "The page you are looking for is unavailable or has been moved.",
      notFoundBtn: "Return to Home",
    },
  },
} as const;

export function getUiCopy(locale: PortalLocale) {
  return UI_COPY[locale];
}

export function getPageTitle(pathname: string, locale: PortalLocale): string {
  const ui = UI_COPY[locale];
  const suffix = locale === "en" ? "Mala Mahanadu" : "మాల మహానాడు";

  if (pathname === "/") {
    return locale === "en"
      ? "Mala Mahanadu — Empowering Communities"
      : "మాల మహానాడు — సమాజ సాధికారత";
  }
  if (pathname.startsWith("/about")) return `${ui.about.bannerTitle} | ${suffix}`;
  if (pathname.startsWith("/knowledge-centre")) return `${ui.knowledgeCentre.bannerTitle} | ${suffix}`;
  if (pathname.startsWith("/track")) return `${ui.track.bannerTitle} | ${suffix}`;
  if (pathname.startsWith("/key-persons")) return `${ui.keyPersons.bannerTitle} | ${suffix}`;
  if (pathname.startsWith("/important-persons")) return `${ui.importantPersons.bannerTitle} | ${suffix}`;
  if (pathname.startsWith("/district-persons")) return `${ui.districtPersons.bannerTitle} | ${suffix}`;
  if (pathname.startsWith("/social-media")) {
    return locale === "en"
      ? `Social Media Updates | ${suffix}`
      : `సోషల్ మీడియా అప్‌డేట్లు | ${suffix}`;
  }
  if (pathname.startsWith("/gallery")) return `${ui.gallery.bannerTitle} | ${suffix}`;
  if (pathname.startsWith("/membership")) return `${ui.membership.bannerTitle} | ${suffix}`;
  if (pathname.startsWith("/donations")) return `${ui.donations.bannerTitle} | ${suffix}`;
  if (pathname.startsWith("/complaints")) return `${ui.complaints.bannerTitle} | ${suffix}`;
  if (pathname.startsWith("/verify/")) return `${ui.verify.resultBannerTitle} | ${suffix}`;
  if (pathname.startsWith("/verify")) return `${ui.verify.bannerTitle} | ${suffix}`;
  if (pathname.startsWith("/privacy-policy")) return `${ui.legal.privacyTitle} | ${suffix}`;
  if (pathname.startsWith("/terms-of-service")) return `${ui.legal.termsTitle} | ${suffix}`;
  if (pathname.startsWith("/sitemap")) return `${ui.legal.sitemapTitle} | ${suffix}`;
  if (pathname.startsWith("/admin-login")) return `${ui.admin.loginTitle} | ${suffix}`;
  if (pathname.startsWith("/admin/content")) return `${ui.admin.nav.content} | ${suffix}`;
  if (pathname.startsWith("/admin/social-media")) return `${ui.admin.nav.socialMedia} | ${suffix}`;
  if (pathname.startsWith("/admin/members")) return `${ui.admin.membersTitle} | ${suffix}`;
  if (pathname.startsWith("/admin/donations")) return `${ui.admin.donationsTitle} | ${suffix}`;
  if (pathname.startsWith("/admin/complaints")) return `${ui.admin.complaintsTitle} | ${suffix}`;
  if (pathname.startsWith("/admin/gallery")) return `${ui.admin.galleryTitle} | ${suffix}`;
  if (pathname.startsWith("/admin")) return `${ui.admin.dashTitle} | ${suffix}`;

  return suffix;
}

/** Sync html[lang] and document.title cleanly while preserving dynamic /notices titles. */
export function syncDocumentLocale(
  pathname: string,
  locale: PortalLocale,
): () => void {
  const preserveDynamicTitle = pathname.startsWith("/notices/");
  const expectedTitle = getPageTitle(pathname, locale);
  const apply = () => {
    if (document.documentElement.lang !== locale) {
      document.documentElement.lang = locale;
    }
    if (!preserveDynamicTitle && document.title !== expectedTitle) {
      document.title = expectedTitle;
    }
  };

  apply();
  const raf = window.requestAnimationFrame(apply);
  const t1 = window.setTimeout(apply, 50);
  const t2 = window.setTimeout(apply, 250);
  const observer = new MutationObserver(apply);
  observer.observe(document.head, {
    childList: true,
    subtree: true,
    characterData: true,
  });

  return () => {
    window.cancelAnimationFrame(raf);
    window.clearTimeout(t1);
    window.clearTimeout(t2);
    observer.disconnect();
  };
}

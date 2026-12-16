import type {
  AdBannerItem,
  ComplaintRecord,
  CoreActivityGroup,
  DigitalMovementCharter,
  DistrictPresident,
  DonationRecord,
  GalleryMediaItem,
  GoogleFormItem,
  GovernmentSchemeItem,
  HeroSlideItem,
  HistoricalAccordionItem,
  KeyLeader,
  KnowledgeCentreArticle,
  MemberRecord,
  NavMenuItem,
  NewsArticle,
  PillarCardItem,
  PollOption,
  RegionalInitiativeItem,
  TestimonialItem,
} from "@/types/malamahanadu";

export const SITE_BRAND = {
  name: "మాల మహానాడు",
  shortName: "మాల మహానాడు",
  regNumber: "",
  tagline: "సమాజ సాధికారత",
  slogan: "గౌరవంతో ఎదుగుదాం — శక్తితో నడిపిద్దాం",
  sloganSub: "చదువుకోండి! పోరాడండి! సంఘటితం కండి! — జై భీమ్",
  description:
    "విద్య, సామాజిక న్యాయం మరియు ఆర్థిక అభివృద్ధి కార్యక్రమాల ద్వారా మాల సమాజ సంక్షేమం, హక్కుల పరిరక్షణ మరియు సాధికారత కోసం అంకితమైన ప్రజా సంస్థ.",
  copyright: "© 2026 మాల మహానాడు. సర్వ హక్కులు ప్రత్యేకించబడినవి.",
  credits: "Developed by NavaVeera Technologies",
} as const;

export const SITE_ASSETS = {
  favicon: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162550/malamahanadu/site-assets/favicon.png",
  logo: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162594/malamahanadu/site-assets/logo.png",
  ambedkar: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162545/malamahanadu/site-assets/ambedkar.png",
  chennaiah: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162549/malamahanadu/site-assets/chennaiah.jpg",
  venkateswarlu: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162741/malamahanadu/site-assets/venkateswarlu.jpg",
  ranjithKumar: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162739/malamahanadu/site-assets/ranjith-kumar.jpg",
  gathering1: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162551/malamahanadu/site-assets/gathering-1.jpg",
  gathering2: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162552/malamahanadu/site-assets/gathering-2.jpg",
  ashokaChakra: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162546/malamahanadu/site-assets/ashoka-chakra.png",
  signature: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162740/malamahanadu/site-assets/signature.jpg",
  pvRao: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162738/malamahanadu/site-assets/pv-rao.jpg",
  bhaindlaSrinivas: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797424786/malamahanadu/site-assets/bhaindla-srinivas.jpg",
  koteswaraRao: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797425951/malamahanadu/site-assets/p-koteswara-rao.jpg",
  vSudhakar: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797425953/malamahanadu/site-assets/v-sudhakar.jpg",
  mSarla: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797425955/malamahanadu/site-assets/m-sarla.jpg",
  qr: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162738/malamahanadu/site-assets/qr.jpg",
  pillarEducation: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162733/malamahanadu/site-assets/pillar-education.jpg",
  pillarFarmer: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162734/malamahanadu/site-assets/pillar-farmer.jpg",
  pillarWomen: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162736/malamahanadu/site-assets/pillar-women.jpg",
  pillarYouth: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162737/malamahanadu/site-assets/pillar-youth.jpg",
  bannerCampaign1: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162555/malamahanadu/site-assets/hero-banner-1.png",
  bannerFounderTribute: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162548/malamahanadu/site-assets/banner-founder-tribute.jpg",
  heroBanner1: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162555/malamahanadu/site-assets/hero-banner-1.png",
  heroBanner2: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162556/malamahanadu/site-assets/hero-banner-2.png",
  heroBanner3: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162557/malamahanadu/site-assets/hero-banner-3.png",
  heroBanner4: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162559/malamahanadu/site-assets/hero-banner-4.png",
  heroBannerTs: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162593/malamahanadu/site-assets/hero-banner-ts.png",
  heroBannerAp: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162559/malamahanadu/site-assets/hero-banner-ap.png",
  heroBannerMahaDharna: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162591/malamahanadu/site-assets/hero-banner-maha-dharna.png",
  heroBannerRosterCampaignTe: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162592/malamahanadu/site-assets/hero-banner-roster-campaign-te.png",
  heroBannerDemandsCampaignTe: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162561/malamahanadu/site-assets/hero-banner-demands-campaign-te.png",
  posterMahaDharnaTe: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162698/malamahanadu/site-assets/maha-dharna-poster-te.png",
  posterMahaDharnaEn: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162695/malamahanadu/site-assets/maha-dharna-poster-en.png",
  posterRosterFactsTe: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162704/malamahanadu/site-assets/maha-dharna-roster-facts-te.png",
  posterRosterFactsEn: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162701/malamahanadu/site-assets/maha-dharna-roster-facts-en.png",
  posterRosterDemandsTe: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162693/malamahanadu/site-assets/maha-dharna-demands-te.png",
  posterRosterDemandsEn: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162691/malamahanadu/site-assets/maha-dharna-demands-en.png",
  chennaiahRanjithRoster: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162707/malamahanadu/site-assets/media/chennaiah-ranjith-roster-call.jpg",
} as const;

export const CONTACT_INFO = {
  phone: "+91 63039 77720",
  phoneHref: "tel:+916303977720",
  generalEmail: "info@malamahanadu.org",
  membershipEmail: "membership@malamahanadu.org",
  address:
    "8-2-682-32/125, రోడ్ నం. 13, మంత్రుల క్వార్టర్స్ ఎదురుగా, బంజారా హిల్స్, హైదరాబాద్ – 500034",
  membershipAddress:
    "8-2-682-32/125, రోడ్ నం. 13, మంత్రుల క్వార్టర్స్ ఎదురుగా, బంజారా హిల్స్, హైదరాబాద్ – 500 034",
} as const;

export const SOCIAL_CHANNELS = [
  {
    id: "facebook",
    label: "ఫేస్‌బుక్",
    handle: "@malamahanadu.org",
    href: "https://www.facebook.com/malamahanadu.org",
    color: "#1877F2",
    previewImage: SITE_ASSETS.bannerCampaign1,
    summary:
      "రోజువారీ సమాజ వార్తలు, అంబేద్కర్ జయంతి ఉత్సవాలు, జిల్లాల సభలు మరియు హైదరాబాద్ కేంద్ర కార్యాలయ ప్రత్యక్ష ప్రకటనలు.",
  },
  {
    id: "twitter",
    label: "ఎక్స్ (X)",
    handle: "@malamahanadu5",
    href: "https://x.com/malamahanadu5",
    color: "#111827",
    previewImage: SITE_ASSETS.heroBannerMahaDharna,
    summary:
      "ఎస్సీ రాజ్యాంగ రక్షణలు, రిజర్వేషన్ల న్యాయం, విద్యార్థి స్కాలర్‌షిప్‌లు మరియు జేఏసీ కార్యక్రమాలపై తక్షణ స్పందనలు.",
  },
  {
    id: "instagram",
    label: "ఇన్‌స్టాగ్రామ్",
    handle: "@malamahanadu_org",
    href: "https://www.instagram.com/malamahanadu_org/",
    color: "#E4405F",
    previewImage: SITE_ASSETS.posterMahaDharnaTe,
    summary:
      "తెలంగాణ మరియు ఆంధ్రప్రదేశ్ జిల్లాల సదస్సులు, యువజన నాయకత్వ శిబిరాలు మరియు సేవా కార్యక్రమాల ఫోటో కథనాలు.",
  },
  {
    id: "youtube",
    label: "యూట్యూబ్",
    handle: "@Malamahanadu-l5d",
    href: "https://www.youtube.com/@Malamahanadu-l5d",
    color: "#FF0000",
    previewImage: SITE_ASSETS.chennaiahRanjithRoster,
    summary:
      "జాతీయ అధ్యక్షులు జి. చెన్నయ్య, డాక్టర్ మంద రంజిత్ కుమార్ ప్రసంగాలు మరియు ప్రజా చైతన్య వీడియో ప్రసారాలు.",
  },
] as const;

export const PRIMARY_NAV: NavMenuItem[] = [
  { label: "హోమ్", href: "/" },
  {
    label: "మన గురించి",
    href: "/about",
    children: [
      { label: "మాల మహానాడు పరిచయం", href: "/about" },
      { label: "డిజిటల్ డేటా & అభివృద్ధి ప్లాట్‌ఫామ్", href: "/#digital-movement" },
      { label: "లక్ష్యం, ఆశయం & సంక్షిప్తం", href: "/about#vision-mission" },
      { label: "ప్రధాన కార్యక్రమాలు", href: "/about#core-activities" },
      { label: "చారిత్రక నేపథ్యం", href: "/about#historical-background" },
    ],
  },
  {
    label: "నాయకత్వం",
    href: "/key-persons",
    children: [
      { label: "ప్రధాన నాయకులు", href: "/key-persons" },
      { label: "ముఖ్య నాయకులు (విభాగాలు)", href: "/important-persons" },
      { label: "జిల్లా అధ్యక్షులు", href: "/district-persons" },
      { label: "సంస్థాగత హోదాలు", href: "/membership#designations" },
    ],
  },
  {
    label: "మీడియా & గ్యాలరీ",
    href: "/gallery",
    children: [
      { label: "సోషల్ మీడియా అప్‌డేట్లు", href: "/social-media" },
      { label: "ఫోటో & వీడియో గ్యాలరీ", href: "/gallery" },
      { label: "సమాజ వార్తలు", href: "/#news-bulletins" },
      { label: "మాల అవగాహన & విజ్ఞాన కేంద్రం", href: "/knowledge-centre" },
    ],
  },
  {
    label: "సభ్యత్వం",
    href: "/membership",
    badge: "2026",
    children: [
      { label: "సభ్యత్వ నమోదు", href: "/membership" },
      { label: "డిజిటల్ ఐడీ కార్డు", href: "/membership#id-card-preview" },
      { label: "సభ్యుని గుర్తింపు తనిఖీ", href: "/verify" },
      { label: "సభ్యత్వ నియమాలు", href: "/membership#cancellation-rules" },
    ],
  },
  {
    label: "ప్రజా సేవలు",
    href: "/complaints",
    children: [
      { label: "ప్రభుత్వ సంక్షేమ పథకాలు", href: "/#government-schemes" },
      { label: "దరఖాస్తు & సమస్య ట్రాకర్", href: "/track" },
      { label: "ఫిర్యాదు & సహాయ నమోదు", href: "/complaints" },
      { label: "మాల అవగాహన & విజ్ఞాన కేంద్రం", href: "/knowledge-centre" },
      { label: "విరాళాలు & సహాయం", href: "/donations" },
    ],
  },
  { label: "ట్రాకర్", href: "/track" },
  { label: "అడ్మిన్", href: "/admin-login" },
];

export const TICKER_HEADLINES: {
  id: string;
  label: string;
  href: string;
  region: "central" | "telangana" | "andhra_pradesh";
}[] = [
  {
    id: "maha-dharna-ticker",
    label:
      "మాలలకు రోస్టర్ పాయింట్ల కేటాయింపులో తీవ్ర అన్యాయం! ఉద్యోగాల్లో అవకాశాలు ఎక్కడ? విద్యలో సమాన వాటా ఎక్కడ? మొదటి 20 రోస్టర్ పాయింట్లలో మాలలకు 2 పాయింట్లు కేటాయించాలి! — మాలల మహా ధర్నా (డిసెంబర్ 27, 2026 | ఇందిరా పార్క్, హైదరాబాద్)",
    href: "/#news-bulletins",
    region: "telangana",
  },
  {
    id: "maha-dharna-roster-ticker-2",
    label:
      "రోస్టర్ వాస్తవం: 7వ పాయింట్ గ్రూప్–I, 2 & 16 గ్రూప్–II, 22వ పాయింట్ గ్రూప్–III — అంటే మొదటి 20లో మాలలకు 0 అవకాశాలు! మా వాటా మాకు కావాలి – మా హక్కులకు న్యాయం కావాలి!",
    href: "/#social-campaign-kit",
    region: "telangana",
  },
  {
    id: "ap-mobilization-ticker",
    label:
      "ఆంధ్రప్రదేశ్ జిల్లాల సదస్సు: కోస్తా & రాయలసీమ జిల్లాలలో సభ్యత్వ నమోదు, విదేశీ విద్యాధివెన సహాయం & గ్రామ కమిటీల బలోపేతం",
    href: "/#news-bulletins",
    region: "andhra_pradesh",
  },
  {
    id: "simha-garjana-ticker",
    label:
      "“మాలల సింహ గర్జన” పోస్టర్ ట్యాంక్ బండ్ అంబేద్కర్ విగ్రహం వద్ద జాతీయ అధ్యక్షులు జి. చెన్నయ్య చేతుల మీదుగా ఆవిష్కరణ — సికింద్రాబాద్ పరేడ్ గ్రౌండ్ మహాసభకు పిలుపు",
    href: "/#news-bulletins",
    region: "telangana",
  },
  {
    id: "adilabad-ticker",
    label:
      "“మాలలు మరో ఉద్యమానికి సిద్ధం కావాలి” — ఆదిలాబాద్ ఉమ్మడి జిల్లా సమావేశంలో ఎమ్మెల్యే డా. వివేక్ వెంకటస్వామి & జి. చెన్నయ్య పిలుపు",
    href: "/#news-bulletins",
    region: "telangana",
  },
  {
    id: "jntuh-ticker",
    label:
      "జేఎన్‌టీయూహెచ్ నాన్‌టీచింగ్ ఎస్సీ మాల ఉద్యోగులతో జి. చెన్నయ్య & డా. మంద రంజిత్ కుమార్ సమావేశం — సమస్యల పరిష్కారానికి భరోసా",
    href: "/#news-bulletins",
    region: "telangana",
  },
  {
    id: "ddp-t1",
    label:
      "మాల జాతి డేటా & అభివృద్ధి డిజిటల్ ప్లాట్‌ఫామ్ — TG & AP వ్యాప్తంగా 3 నెలల ఆధార్-ఆధారిత సంపూర్ణ డేటా రిజిస్ట్రేషన్ & 24/7 సపోర్ట్",
    href: "/#digital-movement",
    region: "central",
  },
];

export const HERO_SLIDES: HeroSlideItem[] = [
  {
    id: "banner-maha-dharna-roster",
    title:
      "మాలలకు రోస్టర్ పాయింట్ల కేటాయింపులో తీవ్ర అన్యాయం! మొదటి 20 రోస్టర్ పాయింట్లలో మాలలకు 2 పాయింట్లు కేటాయించాలి! — మాలల మహా ధర్నా (డిసెంబర్ 27, 2026)",
    image: SITE_ASSETS.heroBannerRosterCampaignTe,
    href: "/#news-bulletins",
    region: "telangana",
  },
  {
    id: "banner-maha-dharna",
    title:
      "మహా ధర్నా (డిసెంబర్ 27, 2026 | ఇందిరా పార్క్, హైదరాబాద్) — మాలలకు రోస్టర్ పాయింట్ల కేటాయింపులో జరిగిన అన్యాయాన్ని సరిదిద్దాలి! మొదటి 20 రోస్టర్ పాయింట్లలో 2 పాయింట్లు కేటాయించాలి!",
    image: SITE_ASSETS.heroBannerMahaDharna,
    href: "/#news-bulletins",
    region: "telangana",
  },
  {
    id: "banner-maha-dharna-demands",
    title:
      "మా హక్కులు అడుగుతున్నాం… అన్యాయం వద్దంటున్నాం! — 5 ప్రధాన డిమాండ్లు & డిసెంబర్ 27 ఇందిరా పార్క్ మహా ధర్నా పిలుపు",
    image: SITE_ASSETS.heroBannerDemandsCampaignTe,
    href: "/#social-campaign-kit",
    region: "telangana",
  },
  {
    id: "banner-1",
    title: "మాల మహానాడు — 2026–28 డిజిటల్ ఐడీ సభ్యత్వ నమోదు కార్యక్రమం",
    image: SITE_ASSETS.heroBanner1,
    href: "/membership",
    region: "central",
  },
  {
    id: "banner-ts",
    title: "తెలంగాణ మాల మహానాడు — 33 జిల్లాల సాధికారత & సంక్షేమ ప్రస్థానం",
    image: SITE_ASSETS.heroBannerTs,
    href: "/district-persons",
    region: "telangana",
  },
  {
    id: "banner-ap",
    title: "ఆంధ్రప్రదేశ్ మాల మహానాడు — కోస్తా & రాయలసీమ ఐక్యతా సదస్సు",
    image: SITE_ASSETS.heroBannerAp,
    href: "/district-persons",
    region: "andhra_pradesh",
  },
  {
    id: "banner-2",
    title: "దళిత ఐక్యత — సమాన హక్కులు & రాజ్యాంగ పరిరక్షణ",
    image: SITE_ASSETS.heroBanner2,
    href: "/key-persons",
    region: "central",
  },
  {
    id: "banner-3",
    title: "విద్య, వ్యవసాయం, మహిళా శక్తి & యువత ఉపాధి ప్రగతి",
    image: SITE_ASSETS.heroBanner3,
    href: "/about",
    region: "central",
  },
  {
    id: "banner-4",
    title: "వ్యవస్థాపక స్ఫూర్తి పి.వి. రావు — ప్రజా సేవా, విరాళాలు & ఐడీ తనిఖీ",
    image: SITE_ASSETS.heroBanner4,
    href: "/donations",
    region: "central",
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: "maha-dharna-roster-points-2026",
    slug: "maha-dharna-dec-27-2026-indira-park-roster-points-justice",
    title:
      "మాలలకు రోస్టర్ పాయింట్ల కేటాయింపులో తీవ్ర అన్యాయం! ఉద్యోగాల్లో అవకాశాలు ఎక్కడ? విద్యలో సమాన వాటా ఎక్కడ? — మొదటి 20 రోస్టర్ పాయింట్లలో 2 పాయింట్లు కేటాయించాలి!",
    category: "మహా ధర్నా • ప్రధాన వార్త",
    categoryColor: "red",
    date: "డిసెంబర్ 27, 2026 | ఆదివారం",
    image: SITE_ASSETS.heroBannerRosterCampaignTe,
    posterImage: SITE_ASSETS.posterRosterFactsTe,
    excerpt:
      "తెలంగాణ SC వర్గీకరణ రోస్టర్ విధానంలో 7వ పాయింట్ గ్రూప్–I, 2 & 16వ పాయింట్లు గ్రూప్–II, 22వ పాయింట్ గ్రూప్–III — అంటే మొదటి 20లో మాలలకు ఒక్క అవకాశం కూడా లేదు! డిసెంబర్ 27న ఇందిరా పార్క్, హైదరాబాద్ వద్ద మాలల మహా ధర్నా.",
    body: [
      "తెలంగాణ రాష్ట్రంలో ఎస్సీ వర్గీకరణ అమలులో భాగంగా రూపొందించిన రోస్టర్ విధానంలో మాలలు, మాల ఉపకులాలకు తీవ్ర అన్యాయం జరుగుతోంది.",
      "ప్రభుత్వం ప్రకటించిన రోస్టర్ ప్రకారం: • 7వ పాయింట్ – గ్రూప్–I | • 2, 16వ పాయింట్లు – గ్రూప్–II | • 22వ పాయింట్ – గ్రూప్–III. అంటే మొదటి 20 రోస్టర్ పాయింట్లలో గ్రూప్–IIIకి ఒక్క అవకాశం కూడా లేదు!",
      "మాలలు, మాల ఉపకులాలకు గ్రూప్–IIIలో 5 శాతం రిజర్వేషన్ కేటాయించినప్పటికీ, ఉద్యోగ నియామకాల రోస్టర్‌లో తొలి 20 పాయింట్లలో ప్రాతినిధ్యం లేకపోవడం తీవ్ర ఆందోళన కలిగిస్తోంది.",
      "ఈ రోస్టర్ విధానం వల్ల ఎదురవుతున్న సమస్యలు: (1) ప్రభుత్వ ఉద్యోగ నియామకాల్లో ప్రారంభ రోస్టర్ అవకాశాలు కోల్పోయే పరిస్థితి. (2) నిరుద్యోగ మాల యువతకు ఉద్యోగ అవకాశాలు అందడంలో తీవ్ర అసమానత. (3) ఉన్నత విద్య, వృత్తి విద్యా కోర్సుల అడ్మిషన్లలో తమకు కేటాయించిన రిజర్వేషన్ వాటా సమర్థవంతంగా అమలవుతుందా అనే ఆందోళన. (4) మాల విద్యార్థులు, నిరుద్యోగ యువతకు గ్రూప్‌వారీగా ఎన్ని సీట్లు, ఎన్ని ఉద్యోగాలు లభించాయో ప్రభుత్వం స్పష్టమైన గణాంకాలు వెల్లడించాలి.",
      "మా ప్రధాన డిమాండ్లు: (1) మొదటి 20 రోస్టర్ పాయింట్లలో మాలలకు రెండు రోస్టర్ పాయింట్లు కేటాయించాలి. (2) రోస్టర్ విధానాన్ని సమీక్షించి మాలలకు న్యాయం చేయాలి. (3) విద్యా ప్రవేశాల్లో మాలలకు కేటాయించిన 5 శాతం రిజర్వేషన్‌ను సమర్థవంతంగా అమలు చేయాలి. (4) ఉద్యోగ నియామకాలు, విద్యా ప్రవేశాల్లో గ్రూప్‌వారీగా భర్తీ చేసిన స్థానాల వివరాలను ప్రభుత్వం బహిర్గతం చేయాలి. (5) మాల విద్యార్థులు, నిరుద్యోగ యువతకు జరిగిన నష్టంపై సమగ్ర సమీక్ష నిర్వహించాలి.",
      "మా హక్కులు అడుగుతున్నాం… అన్యాయం వద్దంటున్నాం! మాలల ఆత్మగౌరవం కోసం… విద్యార్థుల భవిష్యత్తు కోసం… నిరుద్యోగ యువత ఉద్యోగాల కోసం… మాలల మహా ధర్నా — డిసెంబర్ 27, 2026 | ఆదివారం | వేదిక: ఇందిరా పార్క్, హైదరాబాద్. రండి… కదలిరండి! మాలల హక్కుల సాధన కోసం ఐక్యంగా ఉద్యమిద్దాం! మా వాటా మాకు కావాలి – మా హక్కులకు న్యాయం కావాలి!",
    ],
    author: "జి. చెన్నయ్య & డా. రంజిత్ కుమార్ మంద • మాల మహానాడు",
    featured: true,
    region: "telangana",
  },
  {
    id: "maha-dharna-demands-charter-2026",
    slug: "maha-dharna-5-demands-charter-indira-park-dec-27",
    title:
      "మా హక్కులు అడుగుతున్నాం… అన్యాయం వద్దంటున్నాం! — డిసెంబర్ 27 మాలల మహా ధర్నా 5 ప్రధాన డిమాండ్లు & సమస్యల నివేదిక",
    category: "5 ప్రధాన డిమాండ్లు",
    categoryColor: "gold",
    date: "డిసెంబర్ 27, 2026 | ఆదివారం",
    image: SITE_ASSETS.heroBannerDemandsCampaignTe,
    posterImage: SITE_ASSETS.posterRosterDemandsTe,
    excerpt:
      "మాలల ఆత్మగౌరవం కోసం, విద్యార్థుల భవిష్యత్తు కోసం, నిరుద్యోగ యువత ఉద్యోగాల కోసం ఇందిరా పార్క్, హైదరాబాద్‌లో డిసెంబర్ 27న జరిగే మహా ధర్నా డిమాండ్ల పత్రం.",
    body: [
      "మాలల ఆత్మగౌరవం కోసం… విద్యార్థుల భవిష్యత్తు కోసం… నిరుద్యోగ యువత ఉద్యోగాల కోసం… మాల మహానాడు ఆధ్వర్యంలో డిసెంబర్ 27, 2026 (ఆదివారం) ఇందిరా పార్క్, హైదరాబాద్ వద్ద భారీ మాలల మహా ధర్నా నిర్వహించబడుతోంది.",
      "ప్రధాన డిమాండ్లు: (1) మొదటి 20 రోస్టర్ పాయింట్లలో మాలలకు రెండు రోస్టర్ పాయింట్లు కేటాయించాలి. (2) రోస్టర్ విధానాన్ని సమీక్షించి మాలలకు న్యాయం చేయాలి. (3) విద్యా ప్రవేశాల్లో మాలలకు కేటాయించిన 5 శాతం రిజర్వేషన్‌ను సమర్థవంతంగా అమలు చేయాలి.",
      "(4) ఉద్యోగ నియామకాలు, విద్యా ప్రవేశాల్లో గ్రూప్‌వారీగా భర్తీ చేసిన స్థానాల వివరాలను ప్రభుత్వం బహిర్గతం చేయాలి. (5) మాల విద్యార్థులు, నిరుద్యోగ యువతకు జరిగిన నష్టంపై సమగ్ర సమీక్ష నిర్వహించాలి.",
      "రండి… కదలిరండి! మాలల హక్కుల సాధన కోసం ఐక్యంగా ఉద్యమిద్దాం! మా వాటా మాకు కావాలి – మా హక్కులకు న్యాయం కావాలి!",
    ],
    author: "మాల మహానాడు • రాష్ట్ర & జాతీయ నాయకత్వం",
    featured: true,
    region: "telangana",
  },
  {
    id: "simha-garjana-poster-release",
    slug: "malala-simha-garjana-poster-release-tankbund",
    title: "“మాలల సింహ గర్జన” పోస్టర్ ట్యాంక్ బండ్ అంబేద్కర్ విగ్రహం వద్ద ఆవిష్కరణ — సికింద్రాబాద్ పరేడ్ గ్రౌండ్ సభకు పిలుపు",
    category: "మహాసభ ప్రకటన",
    categoryColor: "red",
    date: "డిసెంబర్ 1, 2024",
    image: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162728/malamahanadu/site-assets/media/simha-garjana-poster-tankbund.jpg",
    excerpt:
      "సికింద్రాబాద్ పరేడ్ గ్రౌండ్‌లో జరగబోయే సభ సందర్భంగా ట్యాంక్ బండ్ అంబేద్కర్ విగ్రహం వద్ద జి. చెన్నయ్య గారి చేతుల మీదుగా పోస్టర్ ఆవిష్కరణ.",
    body: [
      "“మాలల సింహ గర్జన” పోస్టర్‌ను డిసెంబర్ 1, 2024న హైదరాబాదులోని సికింద్రాబాద్ పరేడ్ గ్రౌండ్‌లో జరగబోయే సభ సందర్భంగా ట్యాంక్ బండ్ అంబేద్కర్ విగ్రహం దగ్గర ఎస్సీ వర్గీకరణ వ్యతిరేక పోరాట సమితి ఛైర్మన్ జి. చెన్నయ్య గారి చేతుల మీదుగా విడుదల చేశారు.",
      "ఈ సభ మాలల ఆత్మగౌరవ సభకు ప్రతిబింబంగా ఉంటుందని జి. చెన్నయ్య గారు అన్నారు. గ్రామం, మండలం, పట్టణం, జిల్లా స్థాయిలో ప్రజలు తండోపతండాలుగా తరలిరావాలని ఆయన పిలుపునిచ్చారు. మాల సమాజ హక్కులు, గౌరవం మరియు సమానత్వం కోసం ఈ సభ ముఖ్యమైన వేదికగా నిలుస్తుందని వ్యాఖ్యానించారు.",
      "ఈ కార్యక్రమంలో కో ఛైర్మన్ డా. రంజిత్ కుమార్ మంద, చేరుకు రాంచందర్, పవన్, మహేష్ మరియు రాజు రవి గారు పాల్గొన్నారు. ఈ సభ ఎస్సీ వర్గీకరణకు వ్యతిరేకంగా జరుగుతున్న పోరాటంలో భాగంగా ఏర్పాటు చేశారు.",
    ],
    author: "మాల మహానాడు మీడియా విభాగం",
    featured: true,
    region: "telangana",
  },
  {
    id: "jntuh-non-teaching-meeting",
    slug: "jntuh-non-teaching-sc-mala-employees-meeting",
    title: "జేఎన్‌టీయూహెచ్ నాన్‌టీచింగ్ ఎస్సీ మాల ఉద్యోగులతో జి. చెన్నయ్య గారి సమావేశం & శాలువాతో సత్కారం",
    category: "ఉద్యోగ సంఘాలు",
    categoryColor: "blue",
    date: "డిసెంబర్ 2024",
    image: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162713/malamahanadu/site-assets/media/jntuh-staff-felicitation.jpg",
    excerpt:
      "జేఎన్‌టీయూహెచ్‌లోని ఎస్సీ మాల ఉద్యోగుల సమస్యలను తెలుసుకుని పరిష్కారానికి హామీ ఇచ్చిన జి. చెన్నయ్య & రాష్ట్ర ప్రధాన కార్యదర్శి మంద రంజిత్ కుమార్.",
    body: [
      "జేఎన్‌టీయూహెచ్ నాన్‌టీచింగ్ ఉద్యోగులతో ఎస్సీ డివిజన్ పోరాట సమితి చైర్మన్ మరియు మాల మహానాడు జాతీయ అధ్యక్షుడు జి. చెన్నయ్య గారు సమావేశమయ్యారు. ఈ సందర్భంగా జేఎన్‌టీయూహెచ్‌లోని ఎస్సీ మాల ఉద్యోగులు ఎదుర్కొంటున్న సమస్యలను తెలుసుకుని, వాటి పరిష్కారానికి చర్యలు తీసుకుంటామని హామీ ఇచ్చారు.",
      "డిసెంబర్ 1న నిర్వహించిన మాలల సింహ గర్జన సభకు జేఎన్‌టీయూహెచ్ నాన్‌టీచింగ్ మాల ఉద్యోగులందరూ హాజరై సమగ్ర మద్దతు అందించాలని కోరగా ఉద్యోగ సంఘ ప్రతినిధులు సంపూర్ణ మద్దతు ప్రకటించారు.",
      "సమావేశం చివర్లో నాన్‌టీచింగ్ ఉద్యోగులు జి. చెన్నయ్య గారిని శాలువాతో సత్కరించి బొకే అందజేశారు. ఈ కార్యక్రమంలో కో ఛైర్మన్ మరియు మాల మహానాడు రాష్ట్ర ప్రధాన కార్యదర్శి డా. మంద రంజిత్ కుమార్ గారు పాల్గొన్నారు.",
    ],
    author: "JNTUH - JAC & మాల మహానాడు",
    featured: true,
    region: "telangana",
  },
  {
    id: "adilabad-vivek-venkataswamy-meeting",
    slug: "adilabad-district-mala-associations-meeting-vivek-venkataswamy",
    title: "మాలలు మరో ఉద్యమానికి సిద్ధం కావాలి — ఆదిలాబాద్ ఉమ్మడి జిల్లా సమావేశంలో ఎమ్మెల్యే డా. వివేక్ వెంకటస్వామి & జి. చెన్నయ్య",
    category: "రాజ్యాంగ రక్షణ",
    categoryColor: "red",
    date: "డిసెంబర్ 2024",
    image: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162724/malamahanadu/site-assets/media/ranabheri-stage-turban.jpg",
    excerpt:
      "ఆదిలాబాద్ మాల సంక్షేమభవన్‌లో కొప్పుల రమేష్ అధ్యక్షతన ఉమ్మడి జిల్లా మాల సంఘాల విస్తృత సమావేశం — రాజ్యాంగ పరిరక్షణకు ఐక్యతా పిలుపు.",
    body: [
      "భారత రాజ్యాంగానికి వ్యతిరేకంగా జరిగే ఎలాంటి చర్యలను అంబేద్కర్ వాదులైన మాలలు ఉపేక్షించబోరని చెన్నూరు శాసనసభ్యులు డాక్టర్ గడ్డం వివేక్ వెంకటస్వామి పేర్కొన్నారు. ఆదిలాబాద్‌లోని మాల సంక్షేమభవన్‌లో జరిగిన ఉమ్మడి ఆదిలాబాద్ జిల్లా మాల సంఘాల విస్తృత స్థాయి సమావేశంలో ముఖ్య అతిథిగా పాల్గొని, దేశంలో దళితులను విచ్ఛిన్నం చేసే కుట్రలను ఎదుర్కోవటానికి మనమంతా ఒక్కటై సిద్ధంగా ఉండాలని పిలుపునిచ్చారు.",
      "మాల మహానాడు జాతీయ అధ్యక్షులు, జేఏసీ చైర్మన్ జి. చెన్నయ్య గారు మాట్లాడుతూ — మాలల ఐక్యత, హక్కుల కోసం వివేక్ గారి నాయకత్వంలో సింహగర్జన సభను విజయవంతంగా నిర్వహించుకున్నామని, అంబేద్కర్ గారికి తగిన గౌరవం మరియు ఇచ్చిన హామీల అమలు కోసం కేంద్ర ప్రభుత్వాన్ని ప్రశ్నించాలని సూచించారు.",
      "కొప్పుల రమేష్ అధ్యక్షతన జరిగిన ఈ సమావేశంలో కన్వీనర్ సర్వయ్య, వర్కింగ్ చైర్మన్లు బూరుగుల వెంకటేశ్వర్లు, పిల్లి బాలరాజు, గోపోజు రమేష్, ఎం. లక్ష్మీనారాయణ, ఎం. భాస్కర్, రవి, మేకల మల్లన్న, డా. రంజిత్ కుమార్ తదితరులు పాల్గొని ప్రసంగించారు.",
    ],
    author: "ఉమ్మడి ఆదిలాబాద్ మాల సంఘాలు",
    featured: true,
    region: "telangana",
  },
  {
    id: "ddp-launch",
    slug: "mala-community-digital-data-development-platform",
    title: "మాల జాతి డేటా & అభివృద్ధి డిజిటల్ ప్లాట్‌ఫామ్ ప్రారంభం — ప్రతి గ్రామం, ప్రతి కుటుంబం నమోదు",
    category: "డిజిటల్ ఉద్యమం",
    categoryColor: "blue",
    date: "డిసెంబర్ 11, 2026",
    image: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162719/malamahanadu/site-assets/media/press-media-ranjith.jpg",
    excerpt:
      "మన జాతి డేటా ఎవరో ఇస్తారు అని ఎదురు చూడకుండా, మన డేటాను మనమే ప్రామాణికంగా, నిజాయితీగా, వ్యవస్థబద్ధంగా సేకరించేందుకు ప్రతి గ్రామానికి ప్రత్యక్ష డిజిటల్ వేదిక.",
    body: [
      "మన జాతి డేటా ఎవరో ఇస్తారు అని ఎదురు చూడడం కంటే, మన డేటాను మనమే ప్రామాణికంగా, నిజాయితీగా, వ్యవస్థబద్ధంగా సేకరించాలనే దృఢ నిర్ణయం తీసుకున్నాం. గ్రామాల నుంచి హైదరాబాద్‌కి వచ్చి సమస్యలు చెప్పే అవకాశం లేకపోయిన అనేక కుటుంబాల కోసం ప్రతి గ్రామానికి ప్రత్యక్ష వేదికగా ఈ డిజిటల్ ప్లాట్‌ఫామ్ పనిచేస్తుంది.",
      "ఇప్పటివరకు జరిగిన వర్గీకరణలో మన జాతి జనాభా ఎంత అన్నది ఏ కమిటీ కూడా బహిర్గతం చేయలేదు — అయినా వర్గీకరణ అమలు జరుగుతోంది. గ్రామాల నుంచి వచ్చే మన గొంతు నిర్ణయ కేంద్రాలకు చేరని లోటును పూరించేందుకే ఆధార్-ఆధారిత, నకిలీ లేని జాతి డేటా సేకరణను చేపడుతున్నాము.",
      "డేటాను బలంగా మార్చడం, సమస్యలను పరిష్కారాలుగా మార్చడం, రిజిస్ట్రేషన్‌ను అధికారంగా మార్చడం మరియు జాతి అభివృద్ధికి శాశ్వత వేదిక నిర్మించడమే మా దృష్టి. ఇది కేవలం ఒక వెబ్‌సైట్ కాదు — మాల జాతి అభివృద్ధికి ఒక చారిత్రాత్మక అడుగు.",
    ],
    author: "డా. రంజిత్ కుమార్ మంద (రాష్ట్ర ప్రధాన కార్యదర్శి)",
    featured: true,
    region: "central",
  },
  {
    id: "ddp-3month-drive",
    slug: "tg-ap-3month-aadhaar-data-registration",
    title: "TG & AP వ్యాప్తంగా కేవలం 3 నెలల్లో ప్రతి మాల కుటుంబం సంపూర్ణ ఆధార్ రిజిస్ట్రేషన్ లక్ష్యం",
    category: "3 నెలల లక్ష్యం",
    categoryColor: "gold",
    date: "డిసెంబర్ 11, 2026",
    image: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162730/malamahanadu/site-assets/media/telangana-executive-meet.jpg",
    excerpt:
      "గ్రామాల వారీగా ప్రణాళిక, స్థానిక ప్రతినిధుల సమన్వయం & కేంద్ర స్థాయి డిజిటల్ మానిటరింగ్‌తో మన జాతి చరిత్రలో తొలిసారి సంపూర్ణ డేటా రిజిస్ట్రేషన్.",
    body: [
      "తెలంగాణ మరియు ఆంధ్రప్రదేశ్ రాష్ట్రాలలో ఉన్న ప్రతి మాల కుటుంబం 3 నెలల వ్యవధిలో ఆధార్ కార్డ్ ద్వారా నకిలీ లేకుండా నమోదు కావాల్సిన చారిత్రక కార్యాచరణ ప్రారంభమైంది.",
      "ఆధార్ ప్రభుత్వ గుర్తింపు పొందిన ఐడీ కావడంతో డూప్లికేషన్ ఉండదు మరియు సేకరించిన డేటాకు చట్టబద్ధమైన విలువ ఉంటుంది. గమనిక: రిజిస్ట్రేషన్‌తో పని ముగియదు — అక్కడి నుంచే అసలు సేవ ప్రారంభమవుతుంది.",
    ],
    author: "కేంద్ర డిజిటల్ మానిటరింగ్ సెల్",
    featured: false,
    region: "central",
  },
  {
    id: "ddp-24x7-support",
    slug: "monitoring-support-team-24x7-grievance-resolution",
    title: "24/7 మానిటరింగ్ & సపోర్ట్ టీమ్: సమస్యల నమోదు, డాక్యుమెంట్స్ సేకరణ & తుది ఫాలో-అప్",
    category: "24/7 సపోర్ట్",
    categoryColor: "red",
    date: "డిసెంబర్ 11, 2026",
    image: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162709/malamahanadu/site-assets/media/community-roundtable.jpg",
    excerpt:
      "రోజూ 24 గంటలు అందుబాటులో ఉండే ప్రత్యేక బృందం — సభ్యుల సమస్యల నమోదు, స్పష్టమైన మార్గదర్శనం, అవసరమైతే డాక్యుమెంట్స్‌ను ప్రత్యక్షంగా సేకరించి ముగింపు వరకు ఫాలో-అప్.",
    body: [
      "ప్రత్యేకంగా ఏర్పాటు చేసిన 24/7 మానిటరింగ్ & సపోర్ట్ టీమ్ గ్రామీణ మరియు పట్టణ ప్రాంతాలలోని జాతి సభ్యుల సమస్యలను నమోదు చేస్తుంది.",
      "ప్రతి దరఖాస్తు ఎక్కడ ఉంది, ఎవరు పరిశీలిస్తున్నారు, ఏ చర్య తీసుకున్నారు అనే వివరాలు వ్యక్తిగత గోప్యతతో వెబ్‌సైట్‌లో ట్రాక్ చేయవచ్చు.",
    ],
    author: "24/7 మానిటరింగ్ & సపోర్ట్ టీమ్",
    featured: false,
    region: "central",
  },
  {
    id: "ddp-welfare-edu",
    slug: "free-family-insurance-and-first-gen-education-cell",
    title: "నమోదైన కుటుంబాలకు ఉచిత ఇన్సూరెన్స్ పాలసీ లక్ష్యం & ఫస్ట్ జనరేషన్ విద్యార్థులకు ఎడ్యుకేషన్ సెల్",
    category: "అభివృద్ధి & విద్య",
    categoryColor: "green",
    date: "డిసెంబర్ 11, 2026",
    image: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162708/malamahanadu/site-assets/media/community-certificate-honour.jpg",
    excerpt:
      "రిజిస్ట్రేషన్ అయిన ప్రతి కుటుంబానికి ఆర్థిక భద్రత & అత్యవసర రక్షణగా ఉచిత ఇన్సూరెన్స్ లక్ష్యం, విద్యార్థులకు స్కాలర్‌షిప్ & కెరీర్ మార్గదర్శనం.",
    body: [
      "డిజిటల్ ప్లాట్‌ఫామ్ ద్వారా రిజిస్ట్రేషన్ అయిన ప్రతి కుటుంబానికి ఆర్థిక భద్రత & అత్యవసర రక్షణ కల్పించేందుకు ఉచిత ఇన్సూరెన్స్ పాలసీని లక్ష్యంగా పెట్టుకున్నాము.",
      "విద్యార్థుల కోసం ఏర్పాటు చేసిన ఎడ్యుకేషన్ సెల్ ద్వారా హయ్యర్ ఎడ్యుకేషన్ మార్గదర్శనం, స్కాలర్‌షిప్స్ సమాచారం, కెరీర్ ప్లానింగ్ మరియు ముఖ్యంగా ఫస్ట్ జనరేషన్ స్టూడెంట్స్‌పై ప్రత్యేక దృష్టి సారిస్తున్నాము.",
    ],
    author: "ఎడ్యుకేషన్ & సంక్షేమ విభాగం",
    featured: false,
    region: "central",
  },
  {
    id: "ap-mobilization-drive",
    slug: "andhra-pradesh-coastal-rayalaseema-unity-drive",
    title: "ఆంధ్రప్రదేశ్ జిల్లాల సదస్సు: కోస్తా & రాయలసీమలో సభ్యత్వం, స్కాలర్‌షిప్ సహాయం & గ్రామ స్థాయి కమిటీల విస్తరణ",
    category: "ఆంధ్రప్రదేశ్",
    categoryColor: "green",
    date: "డిసెంబర్ 2026",
    image: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162711/malamahanadu/site-assets/media/crane-garland-welcome.jpg",
    excerpt:
      "ఆంధ్రప్రదేశ్‌లోని అన్ని జిల్లాలలో కుటుంబ రిజిస్ట్రేషన్, విద్యార్థుల విదేశీ విద్యాధివెన సహాయం మరియు SC కార్పొరేషన్ రుణాల మార్గదర్శకత్వం.",
    body: [
      "ఆంధ్రప్రదేశ్ రాష్ట్రవ్యాప్తంగా కోస్తా మరియు రాయలసీమ జిల్లాలలో గ్రామ, మండల స్థాయిలో మాల మహానాడు కమిటీలు మరింత బలోపేతమవుతున్నాయి.",
      "విద్యార్థుల ఫీజు రీయింబర్స్‌మెంట్, రైతు సహాయం మరియు ఉపాధి సమస్యలను ప్రజా సేవా పోర్టల్ ద్వారా నేరుగా నమోదు చేసి ట్రాక్ చేయవచ్చు.",
    ],
    author: "ఆంధ్రప్రదేశ్ మాల మహానాడు విభాగం",
    featured: true,
    region: "andhra_pradesh",
  },
];

export const KEY_LEADERS: KeyLeader[] = [
  {
    id: "chennaiah",
    name: "జి. చెన్నయ్య",
    role: "జాతీయ అధ్యక్షులు – మాల మహానాడు",
    shortRole: "జాతీయ అధ్యక్షులు",
    image: SITE_ASSETS.chennaiah,
    snippet:
      "తెలంగాణ మరియు ఆంధ్రప్రదేశ్ వ్యాప్తంగా మాల సమాజ సామాజిక, విద్యా, ఆర్థిక మరియు రాజకీయ సాధికారతకు అంకితమైన 'మాల మహానాడు' జాతీయ అధ్యక్షులుగా జి. చెన్నయ్య సేవలందిస్తున్నారు.",
    cardSummary:
      "సామాజిక న్యాయం, సమానత్వం, ఆత్మగౌరవం మరియు డా. బి.ఆర్. అంబేద్కర్ రాజ్యాంగ ఆశయాల స్ఫూర్తితో సారథ్యం వహిస్తున్నారు.",
    location: "బంజారా హిల్స్, హైదరాబాద్",
    phone: "+91 63039 77720",
    email: "info@malamahanadu.org",
    region: "central",
    modalSections: [
      {
        heading: "నాయకత్వం & దార్శనికత",
        paragraphs: [
          "తెలంగాణ మరియు ఆంధ్రప్రదేశ్ రాష్ట్రాల వ్యాప్తంగా మాల సమాజ సామాజిక, విద్యా, ఆర్థిక మరియు రాజకీయ సాధికారతకు అంకితమైన సంస్థ 'మాల మహానాడు' జాతీయ అధ్యక్షులుగా జి. చెన్నయ్య గారు సేవలందిస్తున్నారు. సామాజిక న్యాయం, సమానత్వం, ఆత్మగౌరవం మరియు డా. బి.ఆర్. అంబేద్కర్ రాజ్యాంగ ఆదర్శాలే ఆయన నాయకత్వానికి మార్గదర్శకాలు.",
        ],
      },
      {
        heading: "ప్రజా హక్కుల పోరాటం & సామాజిక నిబద్ధత",
        intro:
          "సమాజ నాయకులుగా జి. చెన్నయ్య గారు షెడ్యూల్డ్ కులాల హక్కులు, ప్రాతినిధ్యం మరియు సంక్షేమానికి సంబంధించిన కార్యక్రమాలలో చురుకైన పాత్ర పోషిస్తున్నారు. ఆయన ప్రధాన కార్యాచరణ అంశాలు:",
        bullets: [
          "రాజ్యాంగ హక్కులు మరియు ఎస్సీ/ఎస్టీ రిజర్వేషన్ రక్షణల పరిరక్షణ.",
          "సంక్షేమ మరియు అభివృద్ధి కార్యక్రమాల సమర్థవంతమైన అమలు కోసం పోరాటం.",
          "నాణ్యమైన విద్య మరియు ఉపాధి అవకాశాల సాధనకు ప్రోత్సాహం.",
          "యువత భాగస్వామ్యం, నాయకత్వ అభివృద్ధి మరియు సమాజ సేవా కార్యక్రమాలను ప్రోత్సహించడం.",
          "రాష్ట్ర, జిల్లా మరియు క్షేత్రస్థాయిలో సంస్థాగత నెట్‌వర్క్‌లను బలోపేతం చేయడం.",
          "సామాజిక సమానత్వం, ఆత్మగౌరవం మరియు రాజ్యాంగ రక్షణలపై అవగాహన కల్పించడం.",
        ],
      },
      {
        heading: "ప్రజా కార్యక్రమాలు & ప్రధాన ప్రాధాన్యతలు",
        paragraphs: [
          "ప్రజా మరియు విధానపరమైన చర్చలలో మాల సమాజ గళాన్ని బలోపేతం చేయడం, విద్య మరియు ఉపాధిలో సమాన అవకాశాలు కోరడం, సంక్షేమ పథకాలలో పారదర్శకతను ప్రోత్సహించడం మరియు రాజకీయ, పరిపాలనా, సామాజిక సంస్థలలో భాగస్వామ్యాన్ని పెంచడం ఆయన ప్రధాన సంస్థాగత ప్రాధాన్యతలు.",
          "వెనుకబడిన వర్గాలు ఎదుర్కొంటున్న సమస్యలను పరిష్కరించడానికి ఐక్యత, సమష్టి బాధ్యత మరియు నిర్మాణాత్మక భాగస్వామ్యం ఎంతో అవసరమని ఆయన స్పష్టం చేస్తారు.",
        ],
      },
      {
        heading: "అంబేద్కర్ సిద్ధాంతం & సామాజిక దృక్పథం",
        paragraphs: [
          "డా. బి.ఆర్. అంబేద్కర్ ఆదర్శాల నుండి ప్రేరణ పొంది, విద్య, సంఘటితం మరియు సమిష్టి పురోగతిపై ఆయన ప్రజా దృక్పథం కేంద్రీకృతమై ఉంటుంది. ప్రతి వ్యక్తికీ సమాన అవకాశాలు, గౌరవం, ప్రాతినిధ్యం మరియు న్యాయం అందే సమాజాన్ని ఆయన ఆకాంక్షిస్తున్నారు.",
        ],
      },
      {
        heading: "సంస్థాగత బాధ్యత & సమాజ అనుసంధానం",
        paragraphs: [
          "జాతీయ అధ్యక్షులుగా, మాల మహానాడు సంస్థాగత ఉనికిని బలోపేతం చేయడం, సమాజ ప్రతినిధుల మధ్య సమన్వయాన్ని పెంపొందించడం మరియు సమాజ సంక్షేమం, సాధికారతకు తోడ్పడే కార్యక్రమాలను ముందుకు తీసుకెళ్లడం జి. చెన్నయ్య గారి ప్రధాన బాధ్యత.",
          "సంస్థాగత కార్యక్రమాలు, బహిరంగ సభలు మరియు ప్రజా సంక్షేమ కార్యక్రమాల ద్వారా మరింత చైతన్యవంతమైన, ఐక్యత గల మరియు సాధికార సమాజాన్ని నిర్మించేందుకు మాల మహానాడు కృషి చేస్తోంది.",
        ],
        closing:
          "మా దార్శనికత: రాజ్యాంగ విలువల మార్గదర్శకత్వంలో, సమానత్వం మరియు న్యాయానికి కట్టుబడి ఉండి — విద్యావంతమైన, ఐక్యత గల, ఆర్థికంగా బలోపేతమైన మరియు సామాజికంగా గౌరవించబడే మాల సమాజ నిర్మాణం.",
      },
    ],
  },
  {
    id: "burugula-venkateswarlu",
    name: "బూరుగుల వెంకటేశ్వర్లు",
    role: "రాష్ట్ర అధ్యక్షులు – మాల మహానాడు",
    shortRole: "రాష్ట్ర అధ్యక్షులు",
    image: SITE_ASSETS.venkateswarlu,
    snippet:
      "రాష్ట్ర స్థాయి కార్యక్రమాలకు నాయకత్వం వహిస్తూ, తెలంగాణలోని 33 జిల్లాల కమిటీలను సమన్వయం చేస్తూ ప్రజా సంక్షేమానికి కృషి చేస్తున్నారు.",
    cardSummary:
      "రాష్ట్ర స్థాయి కార్యక్రమాలను నడిపిస్తూ జిల్లాల కమిటీలను సమన్వయం చేస్తున్నారు.",
    location: "హైదరాబాద్, తెలంగాణ",
    phone: "+91 63039 77720",
    email: "info@malamahanadu.org",
    region: "telangana",
    modalSections: [
      {
        heading: "రాష్ట్ర స్థాయి సంస్థాగత సారథ్యం",
        paragraphs: [
          "బూరుగుల వెంకటేశ్వర్లు గారు మాల మహానాడు రాష్ట్ర అధ్యక్షులుగా తెలంగాణలోని 33 జిల్లాలలో సంస్థాగత బలోపేతం, మండల మరియు గ్రామ బూత్ కమిటీల సమన్వయ బాధ్యతలను నిర్వహిస్తున్నారు.",
        ],
      },
      {
        heading: "ప్రధాన కార్యాచరణ అంశాలు",
        bullets: [
          "జిల్లా అధ్యక్షుల నెట్‌వర్క్‌ను బలోపేతం చేయడం మరియు నెలవారీ ప్రజా సమీక్షలు నిర్వహించడం.",
          "సమాజ కుటుంబాలకు న్యాయ, విద్యా మరియు ఫిర్యాదుల సహాయ కేంద్రాలను సమన్వయం చేయడం.",
          "ఎస్సీ సంక్షేమం, గృహ నిర్మాణం మరియు స్కాలర్‌షిప్ చెల్లింపులపై నిరంతర పర్యవేక్షణ.",
          "దళిత పౌర సమాజ వేదికలలో ఐక్యతను పెంపొందించడం.",
        ],
      },
    ],
  },
  {
    id: "dr-ranjith-kumar-manda",
    name: "డా. మంద రంజిత్ కుమార్",
    role: "బి.టెక్, ఎం.టెక్, పిహెచ్.డి (JNTUH), చైర్మన్ – JNTUH JAC, రాష్ట్ర ప్రధాన కార్యదర్శి – మాల మహానాడు",
    shortRole: "రాష్ట్ర ప్రధాన కార్యదర్శి",
    image: SITE_ASSETS.ranjithKumar,
    snippet:
      "JNTUH లో పిహెచ్‌డి పట్టభద్రులు, JNTUH JAC చైర్మన్ మరియు రాష్ట్ర ప్రధాన కార్యదర్శిగా యువత, విద్య మరియు స్వచ్ఛ ఇంధన పరిశోధనలో మార్గదర్శి.",
    cardSummary:
      "ఉన్నత విద్యావేత్త మరియు యువజన, సంస్థాగత సమన్వయకర్త.",
    location: "హైదరాబాద్, తెలంగాణ",
    phone: "+91 63039 77720",
    email: "info@malamahanadu.org",
    region: "telangana",
    modalSections: [
      {
        heading: "ప్రాథమిక & ఉన్నత పాఠశాల విద్య",
        paragraphs: [
          "జులూరుపాడు జెడ్పీహెచ్ఎస్ పాఠశాలలో విద్యాభ్యాసం పూర్తి చేసి, 10వ తరగతిలో మండల స్థాయిలో 2వ ర్యాంక్ సాధించి ప్రతిభావంతుడైన విద్యార్థిగా గుర్తింపు పొందారు.",
        ],
      },
      {
        heading: "ఇంటర్మీడియట్ & ఇంజనీరింగ్ (B.Tech – EEE)",
        paragraphs: [
          "కొత్తగూడెం నలందా జూనియర్ కళాశాలలో ఇంటర్మీడియట్‌లో 1000 కి 920 మార్కులు సాధించి, ఆడమ్స్ ఇంజనీరింగ్ కళాశాల (పాల్వంచ) లో EEE పూర్తి చేశారు. బీటెక్ దశలోనే అఖిల భారత GATE పరీక్షలో ఉత్తమ ర్యాంకు సాధించారు.",
        ],
      },
      {
        heading: "M.Tech & Ph.D (JNTUH)",
        paragraphs: [
          "ప్రఖ్యాత JNTUH నుండి M.Tech పూర్తి చేసి, మెరిట్ ప్రాతిపదికన Ph.D లో ప్రవేశం పొందారు. ప్రొఫెసర్ డా. కె. విజయ కుమార్ రెడ్డి గారి మార్గదర్శకత్వంలో 'Design and Analysis of SPV Systems for Higher Electrical Output with Different MPPT Techniques' అనే అంశంపై సోలార్ ఫోటోవోల్టాయిక్ శక్తి సామర్థ్యాన్ని పెంచే డాక్టోరల్ పరిశోధనను విజయవంతంగా పూర్తి చేశారు.",
        ],
      },
      {
        heading: "విద్యార్థి ఉద్యమాలు & JNTUH JAC సేవలు",
        paragraphs: [
          "విద్యార్థి హక్కులు, విశ్వవిద్యాలయ సంస్కరణలు, బోధన-బోధనేతర సిబ్బంది సంక్షేమం కోసం పోరాడి JNTUH JAC రాష్ట్ర అధ్యక్షులుగా, అనంతరం ఛైర్మన్‌గా ఎన్నికై వేలాది మంది విద్యార్థుల తరఫున బలమైన గళాన్ని వినిపించారు.",
        ],
      },
      {
        heading: "సామాజిక సేవ & వ్యక్తిత్వం",
        paragraphs: [
          "మాల మహానాడు రాష్ట్ర ప్రధాన కార్యదర్శిగా గ్రామీణ విద్యాభివృద్ధి, యువత సాధికారత, రాజ్యాంగ సమానత్వం కోసం కృషి చేస్తున్నారు. క్రమశిక్షణ, నిజాయితీ, వినయం మరియు సేవాభావంతో తెలంగాణ యువతకు ఆదర్శంగా నిలుస్తున్నారు.",
        ],
      },
      {
        heading: "మాల జాతి డేటా & అభివృద్ధి డిజిటల్ ప్లాట్‌ఫామ్",
        intro:
          "రాష్ట్ర ప్రధాన కార్యదర్శి డా. రంజిత్ కుమార్ మంద నాయకత్వంలో TG & AP వ్యాప్తంగా 3 నెలల్లో సంపూర్ణ మాల జాతి డేటా రిజిస్ట్రేషన్ ఉద్యమం:",
        bullets: [
          "ఆధార్ ఆధారిత నకిలీ లేని డేటా సేకరణ — ప్రతి కుటుంబం & ప్రతి గ్రామం నమోదు.",
          "24/7 మానిటరింగ్ & సపోర్ట్ టీమ్ ద్వారా సమస్యల నమోదు, డాక్యుమెంట్స్ సేకరణ & కేస్ క్లోజర్.",
          "రిజిస్ట్రేషన్ అయిన ప్రతి కుటుంబానికి ఉచిత ఇన్సూరెన్స్ పాలసీ ద్వారా ఆర్థిక భద్రత & అత్యవసర రక్షణ లక్ష్యం.",
          "ఎడ్యుకేషన్ సెల్ ద్వారా ఫస్ట్ జనరేషన్ విద్యార్థులకు ఉన్నత విద్య, స్కాలర్‌షిప్స్ & కెరీర్ మార్గదర్శనం.",
        ],
        closing:
          "ఇది కేవలం ఒక వెబ్‌సైట్ కాదు — మన జాతి స్వయం ఆధారిత డేటా ఉద్యమం, మన భవిష్యత్ పోరాటాలకు పునాది, మాల జాతి అభివృద్ధికి ఒక చారిత్రాత్మక అడుగు.",
      },
    ],
  },
  {
    id: "p-koteswara-rao",
    name: "పి. కోటేశ్వర రావు",
    role: "ప్రభుత్వ ఉద్యోగుల సంఘం అధ్యక్షులు – మాల మహానాడు",
    shortRole: "ప్రభుత్వ ఉద్యోగుల సంఘం అధ్యక్షులు",
    image: SITE_ASSETS.koteswaraRao,
    snippet:
      "ప్రభుత్వ మరియు ప్రభుత్వ రంగ సంస్థల ఉద్యోగుల సర్వీసు హక్కులు, పదోన్నతి సమానత్వం, రిజర్వేషన్ రోస్టర్ రక్షణ మరియు సంక్షేమం కోసం కృషి చేస్తున్నారు.",
    cardSummary:
      "ప్రభుత్వ ఉద్యోగుల హక్కులు, రోస్టర్ రక్షణ మరియు సంక్షేమం కోసం ప్రాతినిధ్యం.",
    location: "హైదరాబాద్, తెలంగాణ",
    phone: "+91 63039 77720",
    email: "info@malamahanadu.org",
    region: "central",
    modalSections: [
      {
        heading: "ప్రభుత్వ ఉద్యోగుల హక్కుల పరిరక్షణ",
        paragraphs: [
          "పి. కోటేశ్వర రావు గారు కేంద్ర, రాష్ట్ర ప్రభుత్వ, బ్యాంకింగ్, రైల్వే మరియు ప్రభుత్వ రంగ సంస్థల ఉద్యోగులను మాల మహానాడు ప్రభుత్వ ఉద్యోగుల సంఘం వేదికపై సంఘటితం చేస్తున్నారు.",
        ],
      },
      {
        heading: "ప్రధాన కార్యక్రమాలు",
        bullets: [
          "నియామకాలు మరియు పదోన్నతులలో రాజ్యాంగబద్ధమైన రిజర్వేషన్ రోస్టర్ రక్షణ.",
          "ప్రభుత్వ ఉద్యోగ సభ్యులకు సర్వీసు నిబంధనలు మరియు న్యాయ సలహాలు.",
          "ఉద్యోగ విభాగాల ద్వారా గ్రామీణ విద్యార్థులకు స్కాలర్‌షిప్ ప్రోత్సాహం.",
        ],
      },
    ],
  },
  {
    id: "bhaindla-srinivas",
    name: "భైండ్ల శ్రీనివాస్",
    role: "అధ్యక్షులు – గ్రేటర్ హైదరాబాద్, మాల మహానాడు",
    shortRole: "గ్రేటర్ హైదరాబాద్ అధ్యక్షులు",
    image: SITE_ASSETS.bhaindlaSrinivas,
    snippet:
      "1981 డిసెంబర్ 12న హైదరాబాద్ నగరంలో జన్మించిన భైండ్ల శ్రీనివాస్ (బి.ఏ.), కష్టాల నుండి ఎదిగి ఎస్సీ మాల సమాజ ఆత్మగౌరవం, న్యాయం మరియు సమిష్టి అభ్యున్నతి కోసం నిరంతరం కృషి చేస్తున్న ప్రజా నాయకులు.",
    cardSummary:
      "డివిజన్ అధ్యక్షులు నుండి గ్రేటర్ హైదరాబాద్ అధ్యక్షుల వరకు వేలాది మాల కుటుంబాల హక్కులు, గొంతుక మరియు ఆశయాల పరిరక్షణకు అంకితభావంతో నాయకత్వం.",
    location: "బంజారా హిల్స్, హైదరాబాద్",
    email: "hyderabad@malamahanadu.org",
    region: "telangana",
    modalSections: [
      {
        heading: "జీవిత నేపథ్యం & విద్యాభ్యాసం",
        paragraphs: [
          "1981 డిసెంబర్ 12న హైదరాబాద్ నగర హృదయ భాగంలో జన్మించిన భైండ్ల శ్రీనివాస్ గారు పోరాటం, కరుణ మరియు సమాజం పట్ల అచంచలమైన నిబద్ధతతో రూపుదిద్దుకున్న నాయకులు. సామాన్య నేపథ్యం నుండి ఎదిగి, ఎస్సీ మాల సమాజ బలాన్ని మరియు గౌరవాన్ని సగర్వంగా మోస్తూ, ప్రతి సవాలును సమిష్టి అభ్యున్నతికి మెట్టుగా మలుచుకున్నారు.",
          "బి.ఏ. (B.A.) విద్యార్హతతో, న్యాయం మరియు ఆత్మగౌరవ విలువలతో కూడిన జీవన విధానంతో ప్రజల సేవకు తమ జీవితాన్ని అంకితం చేశారు.",
        ],
      },
      {
        heading: "నాయకత్వ ప్రస్థానం",
        paragraphs: [
          "డివిజన్ అధ్యక్షులుగా, గ్రేటర్ హైదరాబాద్ ఉపాధ్యక్షులుగా సేవలందించి, ప్రస్తుతం గ్రేటర్ హైదరాబాద్ మాల మహానాడు అధ్యక్షులుగా ఎదిగిన ఆయన ప్రస్థానం కేవలం పదవుల వరుస మాత్రమే కాదు — వేలాది మంది హక్కులు, గొంతుకలు మరియు ఆశయాలను కాపాడే హృదయపూర్వక సంకల్పం.",
        ],
        bullets: [
          "పుట్టిన తేదీ & జన్మస్థలం: డిసెంబర్ 12, 1981 • హైదరాబాద్ (బంజారా హిల్స్)",
          "విద్యార్హత: బి.ఏ. (B.A.)",
          "ఎత్తు: 5.6 అడుగులు • బ్లడ్ గ్రూప్: O+Ve",
          "పదవీ ప్రస్థానం: డివిజన్ అధ్యక్షులు → గ్రేటర్ హైదరాబాద్ ఉపాధ్యక్షులు → అధ్యక్షులు – గ్రేటర్ హైదరాబాద్, మాల మహానాడు",
        ],
      },
      {
        heading: "బంజారా హిల్స్ మూలాలు & సేవా స్ఫూర్తి",
        paragraphs: [
          "బంజారా హిల్స్ గడ్డకు గర్వకారణమైన పుత్రుడిగా, 5.6 అడుగుల నిలువెత్తు ఆత్మస్థైర్యంతో తాను ఎదుగుతూ ఇతరులను కూడా పైకి తీసుకురావాలనే తత్వాన్ని శ్రీనివాస్ గారు విశ్వసిస్తారు. ఆయన O+Ve బ్లడ్ గ్రూప్ ప్రతి పోరాటంలో, ప్రతి ఉద్యమంలో, ప్రతి సమాజ సేవా కార్యక్రమంలో ఆయన తీసుకెళ్లే సానుకూల దృక్పథానికి ప్రతీక.",
        ],
      },
      {
        heading: "ఆశయం, ఆత్మగౌరవం & ప్రజా భరోసా",
        intro: "అనేక మందికి ఆయన కేవలం ఒక నాయకుడు మాత్రమే కాదు —",
        bullets: [
          "ఆయన ఒక ఆశాజ్యోతి.",
          "గళం లేనివారి గళం.",
          "అణగారిన వర్గాలకు అండగా నిలిచే బలం.",
          "మాల ఆత్మగౌరవం మరియు ఐక్యతకు దివిటీ.",
        ],
        closing:
          "గుండె నిండా ధైర్యం, ఆత్మ నిండా సేవాభావంతో — ప్రతి మాల కుటుంబానికి గౌరవం, సమానత్వం మరియు ఉజ్వల భవిష్యత్తు కోసం భైండ్ల శ్రీనివాస్ గారు తన పోరాటాన్ని నిరంతరం కొనసాగిస్తున్నారు.",
      },
    ],
  },
];

export const IMPORTANT_PERSONS: KeyLeader[] = [
  {
    id: "v-sudhakar",
    name: "వి. సుధాకర్",
    role: "యువజన విభాగం అధ్యక్షులు – మాల మహానాడు",
    shortRole: "యువజన విభాగం అధ్యక్షులు",
    image: SITE_ASSETS.vSudhakar,
    snippet:
      "మాల మహానాడు యువజన విభాగం అధ్యక్షులుగా యువతను చైతన్యపరుస్తూ, విద్య, ఉపాధి హక్కులు మరియు ప్రజా ఉద్యమాలలో యువశక్తిని ముందుండి నడిపిస్తున్నారు.",
    cardSummary:
      "యువత సాధికారత, ఉపాధి అవకాశాలు మరియు సమాజ సేవా కార్యక్రమాలకు నాయకత్వం.",
    location: "హైదరాబాద్, తెలంగాణ",
    email: "info@malamahanadu.org",
    region: "central",
    modalSections: [
      {
        heading: "యువజన విభాగం నాయకత్వం",
        paragraphs: [
          "వి. సుధాకర్ గారు మాల మహానాడు యువజన విభాగం అధ్యక్షులుగా కళాశాల యువత, నిరుద్యోగ యువకులు మరియు యువ కార్యకర్తలను అంబేద్కర్ ఆలోచనా విధానంలో సంఘటితం చేస్తున్నారు.",
        ],
      },
      {
        heading: "ప్రధాన కార్యక్రమాలు",
        bullets: [
          "యువతకు ఉద్యోగ, నైపుణ్య అభివృద్ధి మరియు పోటీ పరీక్షల అవగాహన శిబిరాలు.",
          "రాజ్యాంగ హక్కులు మరియు రోస్టర్ న్యాయం కోసం యువజన చైతన్య కార్యక్రమాలు.",
          "గ్రామ, మండల మరియు నగర స్థాయిలో యువజన కమిటీల బలోపేతం.",
        ],
      },
    ],
  },
  {
    id: "m-sarla",
    name: "ఎం. సరళ",
    role: "మహిళా విభాగం అధ్యక్షురాలు – మాల మహానాడు",
    shortRole: "మహిళా విభాగం అధ్యక్షురాలు",
    image: SITE_ASSETS.mSarla,
    snippet:
      "మాల మహానాడు మహిళా విభాగం అధ్యక్షురాలుగా మహిళా సాధికారత, ఆత్మగౌరవ పరిరక్షణ, విద్య మరియు కుటుంబ సంక్షేమ కార్యక్రమాలను నడిపిస్తున్నారు.",
    cardSummary:
      "మహిళల ఆత్మగౌరవం, ఆర్థిక స్వావలంబన మరియు సామాజిక న్యాయం కోసం నాయకత్వం.",
    location: "హైదరాబాద్, తెలంగాణ",
    email: "info@malamahanadu.org",
    region: "central",
    modalSections: [
      {
        heading: "మహిళా విభాగం నాయకత్వం",
        paragraphs: [
          "ఎం. సరళ గారు మాల మహానాడు మహిళా విభాగం అధ్యక్షురాలుగా సమాజంలోని మహిళలకు రక్షణ, విద్యా ప్రోత్సాహం, ఆర్థిక స్వావలంబన మరియు నాయకత్వ భాగస్వామ్యం పెంచేందుకు కృషి చేస్తున్నారు.",
        ],
      },
      {
        heading: "ప్రధాన కార్యక్రమాలు",
        bullets: [
          "మహిళా ఆత్మగౌరవం, భద్రత మరియు చట్టపరమైన హక్కులపై అవగాహన సదస్సులు.",
          "స్వయం సహాయక బృందాలు, ఉపాధి మరియు సంక్షేమ పథకాలపై మార్గదర్శకత్వం.",
          "బాలికల విద్య, ఆరోగ్య శిబిరాలు మరియు సమాజ ఐక్యతా కార్యక్రమాల సమన్వయం.",
        ],
      },
    ],
  },
];

export const DISTRICT_PRESIDENTS: DistrictPresident[] = [];

export const REGIONAL_INITIATIVES: RegionalInitiativeItem[] = [
  {
    id: "event-maha-dharna-dec27",
    region: "telangana",
    category: "event",
    title:
      "మహా ధర్నా: మాలలకు రోస్టర్ పాయింట్ల కేటాయింపులో జరిగిన అన్యాయాన్ని సరిదిద్దాలి! మొదటి 20 రోస్టర్ పాయింట్లలో 2 పాయింట్లు కేటాయించాలి!",
    subtitle: "మా హక్కులు – మా వాటా – మా ఆత్మగౌరవం! | రండి… కదలిరండి…",
    description:
      "తెలంగాణ రాష్ట్రంలో ఎస్సీ వర్గీకరణ అమలులో భాగంగా రోస్టర్ పాయింట్ల కేటాయింపులో మాలలకు జరిగిన అన్యాయాన్ని సరిదిద్ది, మొదటి 20 రోస్టర్ పాయింట్లలో న్యాయంగా దక్కాల్సిన 2 రోస్టర్ పాయింట్లు కేటాయించాలని డిమాండ్ చేస్తూ ఇందిరా పార్క్ వద్ద భారీ మహా ధర్నా.",
    locationOrScope: "ఇందిరా పార్క్, హైదరాబాద్",
    scheduleOrBenefit: "తేదీ: 27 డిసెంబర్ 2026 | ఆదివారం",
    href: "/#news-bulletins",
    ctaLabel: "వివరాలు & పోస్టర్ చూడండి",
  },
  {
    id: "prog-data-drive",
    region: "central",
    category: "program",
    title: "మాల జాతి డేటా & అభివృద్ధి డిజిటల్ ప్లాట్‌ఫామ్ — TG & AP 3 నెలల సంపూర్ణ రిజిస్ట్రేషన్",
    subtitle: "డా. రంజిత్ కుమార్ మంద సారథ్యంలో డిజిటల్ డేటా ఉద్యమం",
    description:
      "ఆధార్ ఆధారిత నకిలీ లేని జాతి డేటా సేకరణ: గ్రామాల వారీగా ప్రణాళిక, స్థానిక ప్రతినిధుల సమన్వయం & కేంద్ర స్థాయి డిజిటల్ మానిటరింగ్‌తో 3 నెలల్లో TG & AP వ్యాప్తంగా ప్రతి మాల కుటుంబం నమోదు.",
    locationOrScope: "తెలంగాణ & ఆంధ్రప్రదేశ్ ప్రతి గ్రామం",
    scheduleOrBenefit: "కేవలం 3 నెలలు • ఆధార్-ఆధారిత నమోదు",
    href: "/membership",
    ctaLabel: "ఇప్పుడే రిజిస్ట్రేషన్ చేయండి",
  },
  {
    id: "prog-24x7-support",
    region: "central",
    category: "program",
    title: "24/7 మానిటరింగ్ & సపోర్ట్ టీమ్ — గ్రామ సమస్యల నమోదు, డాక్యుమెంట్స్ సేకరణ & తుది పరిష్కారం",
    subtitle: "నిరంతర ప్రజా సహాయ & ఫాలో-అప్ కేంద్రం",
    description:
      "గ్రామాల నుంచి హైదరాబాద్‌కి రాలేని కుటుంబాల కోసం ప్రత్యేక బృందం 24 గంటలు అందుబాటులో ఉండి సమస్యలను నమోదు చేసి, అవసరమైతే డాక్యుమెంట్స్ ప్రత్యక్షంగా సేకరించి కేస్ ముగింపు వరకు ఫాలో-అప్ చేస్తుంది.",
    locationOrScope: "24/7 డిజిటల్ మానిటరింగ్ కేంద్రం",
    scheduleOrBenefit: "సమస్య నమోదు నుండి కేస్ ముగింపు వరకు",
    href: "/complaints",
    ctaLabel: "సమస్య నమోదు చేయండి",
  },
  {
    id: "scheme-free-insurance",
    region: "central",
    category: "scheme",
    title: "ఉచిత ఇన్సూరెన్స్ పాలసీ లక్ష్యం — రిజిస్ట్రేషన్ అయిన ప్రతి కుటుంబానికి ఆర్థిక & అత్యవసర రక్షణ",
    subtitle: "మాల జాతి కుటుంబ అభివృద్ధి కార్యక్రమం",
    description:
      "డిజిటల్ ప్లాట్‌ఫామ్ ద్వారా ఆధార్-ధృవీకరణతో నమోదైన ప్రతి మాల కుటుంబానికి ఉచిత ఇన్సూరెన్స్ పాలసీ ద్వారా ఆర్థిక భద్రత & అత్యవసర రక్షణ కల్పించే లక్ష్య కార్యాచరణ.",
    locationOrScope: "TG & AP నమోదైన ప్రతి కుటుంబం",
    scheduleOrBenefit: "ఆర్థిక భద్రత & అత్యవసర రక్షణ",
    href: "/membership",
    ctaLabel: "కుటుంబ రిజిస్ట్రేషన్",
  },
  {
    id: "prog-education-cell",
    region: "central",
    category: "program",
    title: "ఎడ్యుకేషన్ సెల్ — ఫస్ట్ జనరేషన్ విద్యార్థులకు ఉన్నత విద్య, స్కాలర్‌షిప్స్ & కెరీర్ మార్గదర్శనం",
    subtitle: "JNTUH-JAC & మాల మహానాడు విద్యార్థి మార్గదర్శక వేదిక",
    description:
      "హయ్యర్ ఎడ్యుకేషన్ మార్గదర్శనం, ప్రభుత్వ & జాతీయ స్కాలర్‌షిప్స్ సమాచారం, కెరీర్ ప్లానింగ్ మరియు ముఖ్యంగా ఫస్ట్ జనరేషన్ స్టూడెంట్స్‌పై ప్రత్యేక దృష్టి.",
    locationOrScope: "TG & AP విద్యార్థులు (ఫస్ట్ జనరేషన్)",
    scheduleOrBenefit: "ఉచిత విద్యా & కెరీర్ మార్గదర్శనం",
    href: "/about#digital-movement",
    ctaLabel: "వివరాలు చూడండి",
  },
];

export const DIGITAL_MOVEMENT_CHARTER: DigitalMovementCharter = {
  badge: "రాష్ట్ర ప్రధాన కార్యదర్శి • చైర్మన్, JNTUH-JAC సందేశం",
  heading: "మాల జాతి డేటా & అభివృద్ధి డిజిటల్ ప్లాట్‌ఫామ్",
  leadQuotes: [
    "మన జాతి డేటా ఎవరో ఇస్తారు అని ఎదురు చూడడం కంటే, మన డేటాను మనమే – ప్రామాణికంగా, నిజాయితీగా, వ్యవస్థబద్ధంగా సేకరించాలనే దృఢ నిర్ణయం తీసుకున్నాం.",
    "గ్రామాల నుంచి హైదరాబాద్‌కి వచ్చి సమస్యలు చెప్పే అవకాశం లేకపోయిన అనేక కుటుంబాల కోసం, ప్రతి గ్రామానికి ప్రత్యక్ష వేదికగా పనిచేసే ఒక కొత్త వెబ్‌సైట్‌ను ప్రారంభిస్తున్నాము.",
  ],
  faqHeading: "ప్రశ్నలు & సమాధానాలు (8 ముఖ్య ప్రశ్నలు)",
  faqHint: "సమాధానం చూడటానికి క్రింది ప్రశ్నపై క్లిక్ చేయండి",
  cards: [
    {
      id: "why-website",
      badge: "ప్రశ్న 01 • అవసరం",
      title: "1. ఈ వెబ్‌సైట్ ఎందుకు? దీని వల్ల మనకు ఏం లాభం?",
      subtitle: "వాస్తవాలు:",
      points: [
        "ఇప్పటివరకు జరిగిన వర్గీకరణలో మన జాతి జనాభా ఎంత అన్నది ఏ కమిటీ కూడా బహిర్గతం చేయలేదు — అయినా వర్గీకరణ అమలు జరుగుతోంది. ఇది మనందరికీ తెలిసిన కఠిన సత్యం.",
        "గ్రామాల నుంచి వచ్చే మన గొంతు నిర్ణయ కేంద్రాలకు చేరడం లేదు — ఈ లోటును పూరించేందుకే ఈ డిజిటల్ ప్లాట్‌ఫామ్.",
      ],
      tone: "red",
    },
    {
      id: "core-objectives",
      badge: "ప్రశ్న 02 • లక్ష్యాలు",
      title: "2. ఈ వెబ్‌సైట్ ముఖ్య ఉద్దేశ్యాలు ఏమిటి?",
      points: [
        "ఆధార్ ఆధారిత, నకిలీ లేని జాతి డేటా సేకరణ",
        "ప్రతి కుటుంబం – ప్రతి గ్రామం నమోదు",
        "సమస్యల నమోదు & పరిష్కారానికి ఒకే వేదిక",
        "భవిష్యత్ పోరాటాలకు బలమైన డేటా ఆధారం",
        "ప్రభుత్వం ముందు మాట్లాడే నైతిక బలం",
      ],
      tone: "blue",
    },
    {
      id: "registration-method",
      badge: "ప్రశ్న 03 • ఆధార్ విధానం",
      title: "3. రిజిస్ట్రేషన్ విధానం ఏమిటి? ఆధార్ కార్డ్‌తో మాత్రమే ఎందుకు?",
      subtitle: "ఆధార్ కార్డ్ ద్వారా మాత్రమే నమోదు ఎందుకంటే:",
      points: [
        "ఇది ప్రభుత్వ గుర్తింపు పొందిన ఐడీ",
        "డూప్లికేషన్ (నకిలీ నమోదులు) ఉండదు",
        "సేకరించిన డేటాకు చట్టబద్ధమైన విలువ ఉంటుంది",
      ],
      highlightNote:
        "గమనిక: రిజిస్ట్రేషన్‌తో పని ముగియదు – అక్కడి నుంచే అసలు సేవ ప్రారంభమవుతుంది.",
      tone: "gold",
    },
    {
      id: "support-24x7",
      badge: "ప్రశ్న 04 • నిరంతర సేవ",
      title: "4. 24/7 మానిటరింగ్ & సపోర్ట్ టీమ్ ఏ విధంగా సహాయం చేస్తుంది?",
      subtitle: "ప్రత్యేక బృందం రోజూ 24 గంటలు అందుబాటులో ఉంటుంది:",
      points: [
        "జాతి సభ్యుల సమస్యలు నమోదు చేయడం",
        "సమస్య పరిష్కారానికి స్పష్టమైన మార్గదర్శనం అందించడం",
        "అవసరమైతే డాక్యుమెంట్స్‌ను ప్రత్యక్షంగా సేకరించడం",
        "ప్రతి కేస్‌కు ఫాలో-అప్ & తుది ముగింపు వరకు సహాయం చేయడం",
      ],
      tone: "green",
    },
    {
      id: "tg-ap-target",
      badge: "ప్రశ్న 05 • 3 నెలల ప్రణాళిక",
      title: "5. TG & AP వ్యాప్తంగా రిజిస్ట్రేషన్ లక్ష్యం మరియు కాలవ్యవధి ఎంత?",
      subtitle: "TG & AP లో ఉన్న ప్రతి మాల కుటుంబం — కాలవ్యవధి: కేవలం 3 నెలలు",
      points: [
        "గ్రామాల వారీగా పక్కా ప్రణాళిక",
        "స్థానిక ప్రతినిధుల సమన్వయం",
        "కేంద్ర స్థాయి డిజిటల్ మానిటరింగ్",
      ],
      highlightNote:
        "ఇది మన జాతి చరిత్రలో తొలిసారి జరిగే సంపూర్ణ డేటా రిజిస్ట్రేషన్.",
      tone: "blue",
    },
    {
      id: "free-insurance",
      badge: "ప్రశ్న 06 • కుటుంబ భరోసా",
      title: "6. నమోదైన కుటుంబాలకు ఉచిత ఇన్సూరెన్స్ పాలసీ ఎలా వర్తిస్తుంది?",
      subtitle: "రిజిస్ట్రేషన్ అయిన ప్రతి కుటుంబానికి:",
      points: [
        "ప్రతి నమోదైన కుటుంబానికి ఉచిత ఇన్సూరెన్స్ పాలసీ లక్ష్యం",
        "కుటుంబ ఆర్థిక భద్రత & అత్యవసర రక్షణ కల్పన",
      ],
      tone: "green",
    },
    {
      id: "education-cell",
      badge: "ప్రశ్న 07 • విద్యార్థి విభాగం",
      title: "7. విద్యార్థులకు ఎడ్యుకేషన్ సెల్ ద్వారా ఏ సహాయం అందుతుంది?",
      points: [
        "హయ్యర్ ఎడ్యుకేషన్ మార్గదర్శనం",
        "ప్రభుత్వ & ఇతర స్కాలర్‌షిప్స్ పూర్తి సమాచారం",
        "భవిష్యత్ కెరీర్ ప్లానింగ్",
      ],
      highlightNote: "ముఖ్యంగా ఫస్ట్ జనరేషన్ స్టూడెంట్స్‌పై ప్రత్యేక దృష్టి",
      tone: "gold",
    },
    {
      id: "modern-tech",
      badge: "ప్రశ్న 08 • టెక్నాలజీ",
      title: "8. ఈ ఆధునిక టెక్నాలజీ వెబ్‌సైట్ భద్రత & ప్రత్యేకతలు ఏమిటి?",
      points: [
        "అడ్వాన్స్‌డ్ టెక్నాలజీతో డిజైన్",
        "పటిష్టమైన డేటా సెక్యూరిటీ & ప్రైవసీ పరిరక్షణ",
        "గ్రామీణ ప్రాంతాలకు సులభ వినియోగం",
        "ప్రతి ఫోన్‌లో పనిచేసే మొబైల్ ఫ్రెండ్లీ వేదిక",
      ],
      tone: "blue",
    },
  ],
  visionHeading: "మా దృష్టి (Vision)",
  visionItems: [
    "డేటాను బలంగా మార్చడం",
    "సమస్యలను పరిష్కారాలుగా మార్చడం",
    "రిజిస్ట్రేషన్‌ను అధికారంగా మార్చడం",
    "జాతి అభివృద్ధికి శాశ్వత వేదిక నిర్మించడం",
  ],
  closingStatements: [
    "ఇది కేవలం ఒక వెబ్‌సైట్ కాదు.",
    "ఇది మన జాతి స్వయం ఆధారిత డేటా ఉద్యమం.",
    "ఇది మన భవిష్యత్ పోరాటాలకు పునాది.",
    "ఇది మాల జాతి అభివృద్ధికి ఒక చారిత్రాత్మక అడుగు.",
  ],
  signedByLabel: "మీ సోదరుడు",
  signedName: "డాక్టర్ రంజిత్ కుమార్ మంద",
  signedRoles: [
    "చైర్మన్, JNTUH-JAC",
    "రాష్ట్ర ప్రధాన కార్యదర్శి, మాల మహానాడు",
  ],
};

export const VISION_MISSION = {
  aboutHeading: "మాల సమాజ పరిచయం",
  aboutDescription:
    "తెలంగాణ మరియు ఆంధ్రప్రదేశ్ రాష్ట్రాలలో అత్యధిక జనాభా కలిగిన ప్రధాన షెడ్యూల్డ్ కులాలలో మాల సమాజం ఒకటి. రాజ్యాంగ హక్కులు, విద్య, ఆత్మగౌరవం మరియు సామాజిక న్యాయం కోసం నిరంతరం పోరాడుతున్న చైతన్యవంతమైన సమాజం.",
  orgHeading: "మాల మహానాడు",
  orgDescription:
    "Mala Mahanadu — మాలా సమాజం యొక్క గౌరవం, హక్కులు, అభివృద్ధి కోసం నిరంతరం పోరాడే ఒక బలమైన ప్రజా ఉద్యమ సంస్థ. సమానత్వం, విద్య, న్యాయం, రాజకీయ శక్తి — ఇవే మా విలువలు. సంఘటిత పోరాటమే మాలా సమాజ భవిష్యత్‌ను తీర్చిదిద్దుతుంది.",
  vision: {
    title: "దృష్టి (Vision)",
    description:
      "సమానత్వం, సామాజిక న్యాయం, రాజ్యాంగ విలువలు కలిగిన భారతదేశ నిర్మాణం. మాల సమాజం ప్రతి వ్యక్తి తన ప్రతిభను వికసింపజేసుకునేలా, విద్య, ఉపాధి, రాజకీయ శక్తి, సామాజిక గౌరవం వంటి అన్ని రంగాలలో సమాన అవకాశాలు కలిగిన బలోపేతమైన సమాజం నిర్మించడం మా దృష్టి.",
  },
  mission: {
    title: "మిషన్ / లక్ష్యం (Mission)",
    description:
      "మాలా సమాజానికి రాజ్యాంగపరమైన హక్కులు, రిజర్వేషన్లు, సమాన అవకాశాల కోసం నిరంతర పోరాటం చేస్తూ, విద్య, ఉపాధి, నైపుణ్యాభివృద్ధి మరియు బహుజన ఐక్యత ద్వారా ప్రజాస్వామ్యాన్ని రక్షించడం.",
  },
  missionPoints: [
    "మాలా సమాజానికి రాజ్యాంగపరమైన హక్కులు, రిజర్వేషన్లు, సమాన అవకాశాల కోసం నిరంతర పోరాటం.",
    "విద్య, ఉపాధి, నైపుణ్యాభివృద్ధి ద్వారా యువతను శక్తివంతం చేయడం.",
    "అన్యాయాలపై, అసమానతలపై, వంచనలపై ప్రజాస్వరం బలంగా వినిపించడం.",
    "సమాజాన్ని రాజకీయంగా, ఆర్థికంగా, సామాజికంగా సంఘటితం చేసి అభివృద్ధి దిశగా నడిపించడం.",
    "SC విషయాలలో, ముఖ్యంగా మాలా వర్గ సమస్యలపై ప్రభుత్వాలకు స్పష్టమైన ప్రతిపాదనలు ఇచ్చి పరిష్కారాలు సాధించడం.",
    "బహుజన ఉద్యమాలను బలోపేతం చేసి, ప్రజాస్వామ్యాన్ని రక్షించడం.",
  ],
  summaryTitle: "సంక్షిప్తం (Summary)",
  summaryDescription:
    "Mala Mahanadu — మాలా సమాజం యొక్క గౌరవం, హక్కులు, అభివృద్ధి కోసం నిరంతరం పోరాడే ఒక బలమైన ప్రజా ఉద్యమ సంస్థ. సమానత్వం, విద్య, న్యాయం, రాజకీయ శక్తి — ఇవే మా విలువలు. సంఘటిత పోరాటమే మాలా సమాజ భవిష్యత్‌ను తీర్చిదిద్దుతుంది.",
};

export const CORE_ACTIVITIES: CoreActivityGroup[] = [
  {
    id: "awareness-movements",
    badge: "01",
    title: "అవగాహన & ఉద్యమాలు",
    bullets: [
      "రాజ్యాంగ హక్కులు, రిజర్వేషన్లు, సామాజిక న్యాయం అంశాలపై అవగాహన కార్యక్రమాలు",
      "ధర్నాలు, భారీ సభలు, ర్యాలీలు, ప్రజా డిమాండ్ కార్యక్రమాలు",
      "వివక్ష, అన్యాయం, అక్రమాలపై వెంటనే స్పందించడం",
    ],
  },
  {
    id: "education-youth",
    badge: "02",
    title: "విద్య & యువ శక్తివికాసం",
    bullets: [
      "స్టూడెంట్ వింగ్ ద్వారా విద్యా మార్గదర్శకత్వం",
      "స్కాలర్‌షిప్, కోచింగ్, కెరీర్ గైడెన్స్ కార్యకలాపాలు",
      "యువజన సమాఖ్య కార్యకలాపాలు",
    ],
  },
  {
    id: "social-service",
    badge: "03",
    title: "సామాజిక సేవ కార్యక్రమాలు",
    bullets: [
      "ఆరోగ్యం, ఉపాధి, నైపుణ్యాభివృద్ధి శిబిరాలు",
      "పేద & వెనుకబడిన కుటుంబాలకు సహాయం",
      "మహిళల శక్తివికాస కార్యక్రమాలు",
    ],
  },
  {
    id: "legal-battles",
    badge: "04",
    title: "చట్టబద్ధ పోరాటాలు",
    bullets: [
      "కోర్టు కేసులు, ప్రతిపాదనలు, ప్రభుత్వాలకు మేమోరాండం",
      "SC రిజర్వేషన్లు, విద్య-ఉపాధి న్యాయం, భూ హక్కుల కోసం చట్టపరమైన చర్యలు",
    ],
  },
  {
    id: "organizational-building",
    badge: "05",
    title: "సంఘటిత నిర్మాణం",
    bullets: [
      "రాష్ట్ర, జిల్లా, మండల, గ్రామ స్థాయిలో మోబిలైజేషన్",
      "సభ్యత్వ డ్రైవ్‌లు",
      "సమాజ పెద్దలు, యువత, మహిళలతో సమన్వయం",
    ],
  },
];

export const KNOWLEDGE_CENTRE_ARTICLES: KnowledgeCentreArticle[] = [
  {
    id: "kc-constitutional-rights",
    category: "rights",
    badge: "రాజ్యాంగ హక్కులు",
    title: "SC రాజ్యాంగ పరిరక్షణలు, అధికరణాలు 15, 16, 17, 338 & వర్గీకరణ పై అవగాహన",
    summary:
      "భారత రాజ్యాంగం ఎస్సీ సమాజానికి కల్పించిన విద్య, ఉపాధి రిజర్వేషన్లు, అంటరానితన నిషేధం మరియు జాతీయ ఎస్సీ కమిషన్ రక్షణలపై పూర్తి మార్గదర్శి.",
    keyPoints: [
      "అధికరణం 15(4) & 16(4): ఉన్నత విద్య మరియు ప్రభుత్వ ఉద్యోగాల్లో సమాన ప్రాతినిధ్యం.",
      "SC/ST (PoA) చట్టం 1989: కుల వివక్ష మరియు అట్రాసిటీ కేసుల్లో తక్షణ FIR & రక్షణ హక్కు.",
      "ఎస్సీ వర్గీకరణ అంశంలో జనాభా గణాంకాలు మరియు రాజ్యాంగ న్యాయం కోసం సంఘటిత పోరాటం.",
    ],
    actionLabel: "ఫిర్యాదు & న్యాయ సహాయం",
    actionHref: "/complaints",
  },
  {
    id: "kc-education-cell",
    category: "education",
    badge: "ఎడ్యుకేషన్ సెల్",
    title: "విద్యార్థుల స్కాలర్‌షిప్‌లు (ePASS, జ్ఞానభూమి, విదేశీ విద్యాధివెన) & కెరీర్ ప్లానింగ్",
    summary:
      "ఫస్ట్ జనరేషన్ విద్యార్థులు, ఇంటర్ నుండి పీహెచ్‌డీ మరియు విదేశీ విద్య వరకు పొందగల ప్రభుత్వ ఫీజు రీయింబర్స్‌మెంట్ మరియు స్కాలర్‌షిప్ వివరాలు.",
    keyPoints: [
      "తెలంగాణ ePASS & అంబేద్కర్ ఓవర్సీస్ విద్యా నిధి ద్వారా ₹20 లక్షల వరకు విదేశీ విద్యా సహాయం.",
      "ఆంధ్రప్రదేశ్ పోస్ట్-మెట్రిక్ Jnanabhumi విద్యా దీవెన / వసతి దీవెన దరఖాస్తు సహాయం.",
      "కేంద్ర PM-AJAY, SHRESHTA & NSFDC కోచింగ్ మరియు ఫస్ట్-జెన్ మెంటర్‌షిప్.",
    ],
    actionLabel: "స్కాలర్‌షిప్ సహాయం అడగండి",
    actionHref: "/complaints",
  },
  {
    id: "kc-application-tracking",
    category: "legal",
    badge: "గోప్యత & ట్రాకింగ్",
    title: "దరఖాస్తు & సమస్యల ట్రాకింగ్ విధానం — వ్యక్తిగత వివరాలు బహిర్గతం కాకుండా పూర్తి సమాచారం",
    summary:
      "విద్యార్థి స్కాలర్‌షిప్, నిరుద్యోగి ఉద్యోగ సహాయం, రైతు వ్యవసాయ సమస్య లేదా వైద్య సహాయం కోరినప్పుడు దరఖాస్తు స్థితిని గోప్యంగా తనిఖీ చేసే విధానం.",
    keyPoints: [
      "ప్రతి దరఖాస్తుకు ప్రత్యేక రిఫరెన్స్ ఐడీ (ఉదా: MM-CMP-2026-...) కేటాయించబడుతుంది.",
      "మీ దరఖాస్తు ఎక్కడ ఉంది, ఏ విభాగం/కమిటీ పరిశీలిస్తోంది, ఏ చర్య తీసుకున్నారనే వివరాలు మాత్రమే కనిపిస్తాయి.",
      "వైద్య వివరాలు, ఫోన్, చిరునామా, పేరు వంటి వ్యక్తిగత సమాచారం పబ్లిక్‌గా ఎప్పటికీ ప్రదర్శించబడదు.",
    ],
    actionLabel: "ఇప్పుడే దరఖాస్తు ట్రాక్ చేయండి",
    actionHref: "/track",
  },
  {
    id: "kc-digital-data-charter",
    category: "data",
    badge: "డిజిటల్ ఉద్యమం",
    title: "మాల జాతి డేటా & అభివృద్ధి డిజిటల్ ప్లాట్‌ఫామ్ — 3 నెలల TG & AP గ్రామ స్థాయి డ్రైవ్",
    summary:
      "ప్రతి గ్రామం నుండి ఆధార్-ఆధారిత నకిలీ లేని కుటుంబ నమోదు, 24/7 మానిటరింగ్ సపోర్ట్ టీమ్ మరియు ఉచిత కుటుంబ ఇన్సూరెన్స్ లక్ష్యం.",
    keyPoints: [
      "ఆధార్ ఆధారిత నమోదుతో డూప్లికేషన్ నివారణ మరియు ప్రభుత్వ చర్చలకు చట్టబద్ధ డేటా బలం.",
      "24/7 మానిటరింగ్ బృందం ద్వారా గ్రామీణ ప్రాంతాల డాక్యుమెంట్స్ సేకరణ & కేస్ ఫాలో-అప్.",
      "నమోదైన ప్రతి కుటుంబానికి ఆర్థిక భద్రత & అత్యవసర రక్షణగా ఉచిత ఇన్సూరెన్స్ పాలసీ లక్ష్యం.",
    ],
    actionLabel: "కుటుంబ సభ్యత్వ నమోదు",
    actionHref: "/membership",
  },
];

export const KEY_ELEMENTS = [
  {
    title: "దళిత సమాజాల ఐక్యత",
    description:
      "అంతర్గత విభేదాలు లేకుండా ముఖ్యంగా మాల మరియు మాదిగ సోదరుల మధ్య సమిష్టి పురోగతి కోసం ఐక్యతను పెంపొందించడం.",
  },
  {
    title: "న్యాయమైన పంపిణీ",
    description:
      "రిజర్వేషన్ ప్రయోజనాలు ఒకే వర్గానికి పరిమితం కాకుండా వెనుకబడిన వర్గాలన్నింటికీ సమానంగా, న్యాయంగా అందేలా కృషి చేయడం.",
  },
  {
    title: "సమాజ సాధికారత",
    description:
      "సమిష్టి కృషి ద్వారా విద్య, ఉపాధి మరియు సామాజిక-ఆర్థిక ఉన్నతిని ప్రోత్సహించడం.",
  },
];

export const PILLAR_SHOWCASE: PillarCardItem[] = [
  {
    id: "education",
    title: "విద్య & ఐటీ సాధికారత",
    subtitle: "ఉన్నత విద్య & ఉపాధి",
    description: "గ్రామీణ విద్యార్థులకు స్కాలర్‌షిప్‌లు, ఐటీ నైపుణ్యాలు మరియు కెరీర్ మార్గదర్శకత్వం.",
    href: "/key-persons",
    ctaLabel: "విద్యా రంగం",
    image: SITE_ASSETS.pillarEducation,
    overlayClass: "bg-[#0747a6]",
  },
  {
    id: "farmer",
    title: "రైతు & గ్రామీణ సంక్షేమం",
    subtitle: "శ్రామిక కుటుంబాల భరోసా",
    description: "గ్రామీణ వ్యవసాయ కూలీలు, రైతు కుటుంబాలకు సంక్షేమ పథకాలు మరియు భూ హక్కుల సహాయం.",
    href: "/about#key-elements",
    ctaLabel: "రైతు సంక్షేమం",
    image: SITE_ASSETS.pillarFarmer,
    overlayClass: "bg-[#d71920]",
  },
  {
    id: "women",
    title: "మహిళా సాధికారత & గౌరవం",
    subtitle: "స్వయం సహాయక అభివృద్ధి",
    description: "మహిళలకు ఆర్థిక స్వావలంబన, ఆరోగ్య శిబిరాలు మరియు రక్షణ సహాయ కేంద్రాలు.",
    href: "/complaints",
    ctaLabel: "మహిళా సంక్షేమం",
    image: SITE_ASSETS.pillarWomen,
    overlayClass: "bg-[#018141]",
  },
  {
    id: "youth",
    title: "యువత అభివృద్ధి & నాయకత్వం",
    subtitle: "ప్రజా సేవ & చైతన్యం",
    description: "విశ్వవిద్యాలయ విద్యార్థులు మరియు యువతకు నాయకత్వ శిక్షణ మరియు ఉద్యోగ మార్గదర్శనం.",
    href: "/membership",
    ctaLabel: "యువత అభివృద్ధి",
    image: SITE_ASSETS.pillarYouth,
    overlayClass: "bg-[#1a1f37]",
  },
];

export const HISTORICAL_ACCORDIONS: HistoricalAccordionItem[] = [
  {
    id: "our-mala-community",
    title: "మన మాల సమాజం",
    subtitle: "తెలుగు నేలపై మాల సమాజ మూలాలు, కృషి మరియు సామాజిక వారసత్వం",
    content: [
      "తెలంగాణ మరియు ఆంధ్రప్రదేశ్ రాష్ట్రాలలో అత్యధిక జనాభా కలిగిన ప్రధాన షెడ్యూల్డ్ కులాలలో మాల సమాజం ఒకటి. చారిత్రకంగా వ్యవసాయం, గ్రామ సేవలు, చేనేత మరియు శ్రామిక వృత్తులలో నిమగ్నమై, కుల వివక్షను ఎదుర్కొంటూనే ఆత్మగౌరవంతో నిలబడింది.",
      "సామాజిక సంస్కర్తలు మరియు డా. బి.ఆర్. అంబేద్కర్ గారి రాజ్యాంగ స్ఫూర్తితో మాల కుటుంబాలు విద్యకు అత్యంత ప్రాధాన్యత ఇచ్చి ప్రజా పాలన, విశ్వవిద్యాలయాలు మరియు న్యాయ రంగాలలో రాణిస్తున్నాయి.",
    ],
  },
  {
    id: "political-participation-and-activism",
    title: "రాజకీయ భాగస్వామ్యం & ఉద్యమ చరిత్ర",
    subtitle: "రాజ్యాంగ చైతన్యం నుండి మాల మహానాడు స్థాపన వరకు",
    content: [
      "ఉమ్మడి ఆంధ్రప్రదేశ్ కాలంలో దళిత సమాజ హక్కుల సాధన కోసం 1997లో పి.వి. రావు గారి మార్గదర్శకత్వంలో మాల మహానాడు ఆవిర్భవించింది.",
      "శాంతియుత ప్రజా ప్రదర్శనలు, న్యాయ పోరాటాలు, వినతిపత్రాలు మరియు జిల్లా కమిటీల ద్వారా పార్టీలకు అతీతంగా సామాజిక న్యాయం కోసం మాల మహానాడు గళమెత్తుతోంది.",
    ],
  },
  {
    id: "social-and-economic-status-today",
    title: "నేటి సామాజిక మరియు ఆర్థిక పరిస్థితి",
    subtitle: "విద్యా ప్రగతి మరియు గ్రామీణ కుటుంబాల ఆర్థిక స్వావలంబన అవసరం",
    content: [
      "ఇంజనీరింగ్, వైద్యం, న్యాయం మరియు ప్రభుత్వ సేవలలో సమాజ యువత ముందుకు సాగుతున్నప్పటికీ, గ్రామీణ ప్రాంతాలలోని అనేక కుటుంబాలు నేటికీ వ్యవసాయ కూలీపైనే ఆధారపడి ఉన్నాయి.",
      "విద్యార్థి స్కాలర్‌షిప్ అవగాహన, నైపుణ్య శిక్షణ మరియు జిల్లా సహాయ కేంద్రాల ద్వారా ఈ గ్రామీణ-పట్టణ వ్యత్యాసాన్ని తగ్గించేందుకు మాల మహానాడు కృషి చేస్తోంది.",
    ],
  },
  {
    id: "reservation-and-discrimination",
    title: "రిజర్వేషన్లు & వివక్షపై పోరాటం",
    subtitle: "రాజ్యాంగ అధికరణాలు 15, 16, 17 పరిరక్షణ మరియు దళిత సద్భావన",
    content: [
      "రిజర్వేషన్ అనేది కేవలం ఆర్థిక పథకం కాదు, అది సామాజిక ప్రాతినిధ్యం మరియు ఆత్మగౌరవానికి రాజ్యాంగ కవచం. ఎస్సీ/ఎస్టీ అట్రాసిటీ నిరోధక చట్టం కఠిన అమలు, బ్యాక్‌లాగ్ పోస్టుల భర్తీ మరియు దళిత వర్గాల మధ్య విభజన లేకుండా సమాన న్యాయం కోసం మాల మహానాడు పోరాడుతోంది.",
    ],
  },
  {
    id: "religious-and-cultural-practices",
    title: "సాంస్కృతిక & ఆధ్యాత్మిక సంప్రదాయాలు",
    subtitle: "అంబేద్కరిజం విలువలు, జానపద కళలు మరియు సమాజ ఐక్యత",
    content: [
      "జానపద కళలు, పండుగ సంప్రదాయాలతో పాటు అంబేద్కరిజం సమతా విలువలు, రాజ్యాంగ నైతికత సమాజ జీవనంలో భాగమై ఉన్నాయి.",
      "డా. బి.ఆర్. అంబేద్కర్ జయంతి, రాజ్యాంగ దినోత్సవం మరియు మహానాడు సభలు యువతకు దిశానిర్దేశం చేసే ముఖ్య వేదికలుగా నిలుస్తున్నాయి.",
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [];

export const INITIAL_POLL = {
  question:
    "Will you attend the December 27, 2026 Mala Maha Dharna meeting at Indira Park, Hyderabad to make it a grand success?",
  questionTe:
    "డిసెంబర్ 27, 2026న హైదరాబాద్ ఇందిరా పార్క్‌లో జరిగే మాలల మహా ధర్నా సభను విజయవంతం చేయడానికి మీరు హాజరవుతున్నారా?",
  options: [
    {
      id: "dec27-attend-yes",
      label: "అవును — నేను తప్పకుండా హాజరవుతున్నాను",
      labelEn: "Yes — I Will Attend",
      votes: 0,
    },
    {
      id: "dec27-attend-no",
      label: "కాదు — హాజరు కాలేకపోతున్నాను",
      labelEn: "No — Not Attending",
      votes: 0,
    },
  ] as PollOption[],
};

export const GOOGLE_FORMS: GoogleFormItem[] = [];

export const AD_BANNERS: AdBannerItem[] = [];

export const INITIAL_GALLERY_ITEMS: GalleryMediaItem[] = [
  {
    id: "gal-roster-facts-poster-2026",
    type: "image",
    title:
      "రోస్టర్ పాయింట్ల అన్యాయంపై ప్రచార పోస్టర్ (జి. చెన్నయ్య & డా. రంజిత్ కుమార్) — మొదటి 20లో గ్రూప్–IIIకి 0 అవకాశాలు!",
    category: "సభలు",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162592/malamahanadu/site-assets/hero-banner-roster-campaign-te.png",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162704/malamahanadu/site-assets/maha-dharna-roster-facts-te.png",
    date: "డిసెంబర్ 27, 2026 | ఆదివారం",
    description:
      "7వ పాయింట్ గ్రూప్–I, 2 & 16 గ్రూప్–II, 22వ పాయింట్ గ్రూప్–III — మొదటి 20 రోస్టర్ పాయింట్లలో మాలలకు 2 పాయింట్లు కేటాయించాలని డిమాండ్ చేస్తూ ఇందిరా పార్క్ మహా ధర్నా ప్రచార పోస్టర్.",
    region: "central",
  },
  {
    id: "gal-roster-demands-poster-2026",
    type: "image",
    title:
      "మాలల మహా ధర్నా 4 సమస్యలు & 5 ప్రధాన డిమాండ్ల పోస్టర్ — డిసెంబర్ 27, 2026 | ఇందిరా పార్క్, హైదరాబాద్",
    category: "సభలు",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162561/malamahanadu/site-assets/hero-banner-demands-campaign-te.png",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162693/malamahanadu/site-assets/maha-dharna-demands-te.png",
    date: "డిసెంబర్ 27, 2026 | ఆదివారం",
    description:
      "మా హక్కులు అడుగుతున్నాం… అన్యాయం వద్దంటున్నాం! విద్యార్థుల భవిష్యత్తు & నిరుద్యోగ యువత ఉద్యోగాల కోసం 5 ప్రధాన డిమాండ్లు.",
    region: "central",
  },
  {
    id: "gal-chennaiah-ranjith-roster-call",
    type: "image",
    title:
      "మాలల మహా ధర్నా ప్రచార చిత్రం — జి. చెన్నయ్య & డా. మంద రంజిత్ కుమార్ పిలుపు",
    category: "నాయకత్వం",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162707/malamahanadu/site-assets/media/chennaiah-ranjith-roster-call.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162707/malamahanadu/site-assets/media/chennaiah-ranjith-roster-call.jpg",
    date: "డిసెంబర్ 2026",
    description:
      "మొదటి 20 రోస్టర్ పాయింట్లలో మాలలకు 2 పాయింట్లు కేటాయించాలని, డిసెంబర్ 27న ఇందిరా పార్క్ వద్దకు తరలిరావాలని పిలుపునిస్తున్న జాతీయ అధ్యక్షులు జి. చెన్నయ్య & రాష్ట్ర ప్రధాన కార్యదర్శి డా. రంజిత్ కుమార్ మంద.",
    region: "central",
  },
  {
    id: "gal-maha-dharna-poster-2026",
    type: "image",
    title:
      "మహా ధర్నా అధికారిక పోస్టర్ (27 డిసెంబర్ 2026 • ఇందిరా పార్క్, హైదరాబాద్) — మొదటి 20 రోస్టర్ పాయింట్లలో మాలలకు 2 పాయింట్లు!",
    category: "సభలు",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162591/malamahanadu/site-assets/hero-banner-maha-dharna.png",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162698/malamahanadu/site-assets/maha-dharna-poster-te.png",
    date: "27 డిసెంబర్ 2026 | ఆదివారం",
    description:
      "మాలలకు రోస్టర్ పాయింట్ల కేటాయింపులో జరిగిన అన్యాయాన్ని సరిదిద్దాలి! మా హక్కులు – మా వాటా – మా ఆత్మగౌరవం!",
    region: "central",
  },
  {
    id: "gal-simha-garjana-rally-video",
    type: "video",
    title: "మాల మహానాడు మహాసభ & సింహ గర్జన ప్రత్యక్ష దృశ్య ప్రసారం (HD వీడియో)",
    category: "వీడియోలు",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162724/malamahanadu/site-assets/media/ranabheri-stage-turban.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/video/upload/f_auto,q_auto/v1797162768/malamahanadu/site-assets/videos/mala-mahanadu-rally.mp4",
    date: "డిసెంబర్ 2024",
    description:
      "హైదరాబాద్ మహాసభ వేదికపై జాతీయ అధ్యక్షులు జి. చెన్నయ్య ప్రసంగం మరియు వేలాదిగా తరలివచ్చిన సమాజ శ్రేణుల ప్రత్యక్ష వీడియో.",
    region: "telangana",
  },
  {
    id: "gal-tankbund-poster",
    type: "image",
    title: "ట్యాంక్ బండ్ అంబేద్కర్ విగ్రహం వద్ద “మాలల సింహ గర్జన” పోస్టర్ ఆవిష్కరణ",
    category: "సభలు",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162728/malamahanadu/site-assets/media/simha-garjana-poster-tankbund.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162728/malamahanadu/site-assets/media/simha-garjana-poster-tankbund.jpg",
    date: "డిసెంబర్ 1, 2024",
    description:
      "జి. చెన్నయ్య గారి చేతుల మీదుగా డా. రంజిత్ కుమార్ మంద, చేరుకు రాంచందర్, పవన్, మహేష్, రాజు రవి సమక్షంలో పోస్టర్ విడుదల.",
    region: "telangana",
  },
  {
    id: "gal-jntuh-staff",
    type: "image",
    title: "జేఎన్‌టీయూహెచ్ వేదికపై జి. చెన్నయ్య, బూరుగుల వెంకటేశ్వర్లు & డా. రంజిత్ కుమార్ మంద సన్మానం",
    category: "కార్యక్రమాలు",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162713/malamahanadu/site-assets/media/jntuh-staff-felicitation.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162713/malamahanadu/site-assets/media/jntuh-staff-felicitation.jpg",
    date: "డిసెంబర్ 2024",
    description:
      "JNTUH వేదికపై జాతీయ అధ్యక్షులు జి. చెన్నయ్య, రాష్ట్ర అధ్యక్షులు బూరుగుల వెంకటేశ్వర్లు మరియు రాష్ట్ర ప్రధాన కార్యదర్శి డా. రంజిత్ కుమార్ మంద గార్లకు ఉద్యోగ సంఘాల ఘన సన్మానం.",
    region: "telangana",
  },
  {
    id: "gal-vivek-felicitation",
    type: "image",
    title: "ఎమ్మెల్యే డా. జి. వివేక్ వెంకటస్వామి గారిని శాలువా & బొకేతో సత్కరిస్తున్న జి. చెన్నయ్య & బూరుగుల వెంకటేశ్వర్లు",
    category: "నాయకత్వం",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162732/malamahanadu/site-assets/media/vivek-venkataswamy-felicitation.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162732/malamahanadu/site-assets/media/vivek-venkataswamy-felicitation.jpg",
    date: "డిసెంబర్ 2024",
    description:
      "చెన్నూరు శాసనసభ్యులు డా. గడ్డం వివేక్ వెంకటస్వామి గారిని శాలువా మరియు పూలబొకేతో ఘనంగా సత్కరించిన మాల మహానాడు నాయకులు.",
    region: "telangana",
  },
  {
    id: "gal-ranabheri-turban",
    type: "image",
    title: "మహాసభ వేదికపై సంప్రదాయ తలపాగాతో జి. చెన్నయ్య గారి ఆవేశపూరిత ప్రసంగం",
    category: "నాయకత్వం",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162724/malamahanadu/site-assets/media/ranabheri-stage-turban.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162724/malamahanadu/site-assets/media/ranabheri-stage-turban.jpg",
    date: "డిసెంబర్ 2024",
    description:
      "మాలల ఐక్యత, రాజ్యాంగ పరిరక్షణ మరియు ఆత్మగౌరవ పోరాటంపై జాతీయ అధ్యక్షులు జి. చెన్నయ్య గారి ప్రసంగం.",
    region: "central",
  },
  {
    id: "gal-ambedkar-garland",
    type: "image",
    title: "డా. బి.ఆర్. అంబేద్కర్ విగ్రహానికి పూలమాల వేసి నివాళులర్పిస్తున్న నాయకులు",
    category: "నాయకత్వం",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162706/malamahanadu/site-assets/media/ambedkar-garland-tribute.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162706/malamahanadu/site-assets/media/ambedkar-garland-tribute.jpg",
    date: "డిసెంబర్ 2024",
    description:
      "ట్యాంక్ బండ్ వద్ద బాబాసాహెబ్ విగ్రహానికి పూలమాల నివాళి.",
    region: "central",
  },
  {
    id: "gal-press-club-poster",
    type: "image",
    title: "హైదరాబాద్ ప్రెస్ క్లబ్‌లో మీడియా సమావేశం & పోస్టర్ ఆవిష్కరణ",
    category: "కార్యక్రమాలు",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162716/malamahanadu/site-assets/media/press-club-poster-release.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162716/malamahanadu/site-assets/media/press-club-poster-release.jpg",
    date: "నవంబర్ 2024",
    description:
      "సమాజ హక్కులు మరియు మహాసభ సన్నాహకాలపై జి. చెన్నయ్య గారి ప్రెస్ మీట్.",
    region: "central",
  },
  {
    id: "gal-ranabheri-ranjith",
    type: "image",
    title: "మాలల రణభేరి వేదికపై రాష్ట్ర ప్రధాన కార్యదర్శి డా. మంద రంజిత్ కుమార్ ప్రసంగం",
    category: "నాయకత్వం",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162723/malamahanadu/site-assets/media/ranabheri-ranjith-speech.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162723/malamahanadu/site-assets/media/ranabheri-ranjith-speech.jpg",
    date: "డిసెంబర్ 2024",
    description:
      "విద్యార్థులు, యువత మరియు గ్రామ స్థాయి డిజిటల్ డేటా సమీకరణపై డా. రంజిత్ కుమార్ ప్రసంగం.",
    region: "telangana",
  },
  {
    id: "gal-public-stage",
    type: "image",
    title: "సికింద్రాబాద్ మహాసభ — విశాలమైన సభా వేదిక & జనసందోహం",
    category: "సభలు",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162721/malamahanadu/site-assets/media/ranabheri-public-stage.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162721/malamahanadu/site-assets/media/ranabheri-public-stage.jpg",
    date: "డిసెంబర్ 2024",
    description:
      "రాష్ట్రం నలుమూలల నుండి తరలివచ్చిన ప్రజలతో కిక్కిరిసిన సభా ప్రాంగణం.",
    region: "central",
  },
  {
    id: "gal-statue-group",
    type: "image",
    title: "ట్యాంక్ బండ్ అంబేద్కర్ విగ్రహం వద్ద నాయకుల సమగ్ర బృంద చిత్రం",
    category: "సభలు",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162729/malamahanadu/site-assets/media/simha-garjana-statue-group.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162729/malamahanadu/site-assets/media/simha-garjana-statue-group.jpg",
    date: "డిసెంబర్ 1, 2024",
    description:
      "సింహ గర్జన పోస్టర్ ఆవిష్కరణ కార్యక్రమంలో పాల్గొన్న రాష్ట్ర, జిల్లా కమిటీ సభ్యులు.",
    region: "telangana",
  },
  {
    id: "gal-ts-exec-meet",
    type: "image",
    title: "తెలంగాణ రాష్ట్ర కార్యవర్గ & జిల్లాల సమన్వయ సమావేశం",
    category: "కార్యక్రమాలు",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162730/malamahanadu/site-assets/media/telangana-executive-meet.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162730/malamahanadu/site-assets/media/telangana-executive-meet.jpg",
    date: "నవంబర్ 2024",
    description:
      "33 జిల్లాల అధ్యక్షులు మరియు రాష్ట్ర కార్యవర్గ సభ్యులతో వ్యూహ రచన సమావేశం.",
    region: "telangana",
  },
  {
    id: "gal-crane-welcome",
    type: "image",
    title: "గ్రామ, మండల స్థాయిలో కార్యకర్తల ఘనస్వాగతం & ర్యాలీ",
    category: "సభలు",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162711/malamahanadu/site-assets/media/crane-garland-welcome.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162711/malamahanadu/site-assets/media/crane-garland-welcome.jpg",
    date: "డిసెంబర్ 2024",
    description:
      "తెలుగు రాష్ట్రాలలో మాల మహానాడు పర్యటనల సందర్భంగా భారీ గజమాల స్వాగతం.",
    region: "andhra_pradesh",
  },
  {
    id: "gal-youth-bike-rally",
    type: "image",
    title: "యువజన విభాగం బైక్ ర్యాలీ & జై భీమ్ నినాదాలు",
    category: "సభలు",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162732/malamahanadu/site-assets/media/youth-bike-rally.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162732/malamahanadu/site-assets/media/youth-bike-rally.jpg",
    date: "డిసెంబర్ 2024",
    description:
      "నీలి జెండాలతో యువత నిర్వహించిన ఉత్సాహభరిత బైక్ ర్యాలీ.",
    region: "central",
  },
  {
    id: "gal-constitution-tribute",
    type: "image",
    title: "భారత రాజ్యాంగ ప్రతికి & బాబాసాహెబ్ విగ్రహానికి ఘన నివాళి",
    category: "కార్యక్రమాలు",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162710/malamahanadu/site-assets/media/constitution-book-tribute.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162710/malamahanadu/site-assets/media/constitution-book-tribute.jpg",
    date: "నవంబర్ 26, 2024",
    description:
      "రాజ్యాంగ దినోత్సవ వేడుకల్లో రాజ్యాంగ విలువల పరిరక్షణ ప్రతిజ్ఞ.",
    region: "central",
  },
  {
    id: "gal-press-chennaiah",
    type: "image",
    title: "సోమాజిగూడ ప్రెస్ క్లబ్ — జి. చెన్నయ్య గారి పత్రికా ప్రకటన",
    category: "నాయకత్వం",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162714/malamahanadu/site-assets/media/press-club-chennaiah-speech.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162714/malamahanadu/site-assets/media/press-club-chennaiah-speech.jpg",
    date: "నవంబర్ 2024",
    description:
      "ఎస్సీ రిజర్వేషన్ల అంశంపై మీడియా ప్రతినిధులకు సమగ్ర వివరణ.",
    region: "central",
  },
  {
    id: "gal-press-team",
    type: "image",
    title: "సమాజ డిమాండ్లతో నాయకుల సమష్టి పోస్టర్ ప్రదర్శన",
    category: "కార్యక్రమాలు",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162718/malamahanadu/site-assets/media/press-club-team-posters.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162718/malamahanadu/site-assets/media/press-club-team-posters.jpg",
    date: "నవంబర్ 2024",
    description:
      "హక్కుల సాధన కోసం సంఘటిత స్వరం వినిపించిన కమిటీ సభ్యులు.",
    region: "central",
  },
  {
    id: "gal-community-honour",
    type: "image",
    title: "నియామక పత్రాలు & సేవా ప్రశంసా పత్రాల ప్రదానోత్సవం",
    category: "కార్యక్రమాలు",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162708/malamahanadu/site-assets/media/community-certificate-honour.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162708/malamahanadu/site-assets/media/community-certificate-honour.jpg",
    date: "డిసెంబర్ 2024",
    description:
      "నూతన కార్యవర్గ సభ్యులకు నియామక పత్రాల అందజేత.",
    region: "andhra_pradesh",
  },
  {
    id: "gal-roundtable",
    type: "image",
    title: "ప్రజా సమస్యల సమీక్ష & న్యాయ సహాయ విభాగ రౌండ్‌టేబుల్ సమావేశం",
    category: "కార్యక్రమాలు",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162709/malamahanadu/site-assets/media/community-roundtable.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162709/malamahanadu/site-assets/media/community-roundtable.jpg",
    date: "డిసెంబర్ 2024",
    description:
      "విద్య, ఉద్యోగ, రైతు సమస్యల పరిష్కారంపై విస్తృత చర్చ.",
    region: "central",
  },
];

export const BANK_DETAILS = {
  bankName: "",
  accountName: "",
  accountNumber: "",
  ifscCode: "",
  branch: "",
  upiId: "",
  upiQrAsset: "",
  chequePayableTo: "",
  chequeMailTo: "",
  paymentInstructions: [] as string[],
};

export const DONATION_IMPACT_CARDS = [
  {
    title: "విద్య (Education)",
    description: "పేద మరియు ప్రతిభావంతులైన విద్యార్థులకు స్కాలర్‌షిప్‌లు మరియు విద్యా కార్యక్రమాలకు అండగా నిలవండి.",
  },
  {
    title: "వైద్యం (Healthcare)",
    description: "సమాజ సభ్యుల కోసం ఉచిత వైద్య శిబిరాలు మరియు ఆరోగ్య సేవలకు తోడ్పడండి.",
  },
  {
    title: "సాధికారత (Empowerment)",
    description: "నైపుణ్యాభివృద్ధి మరియు ఆర్థిక స్వావలంబన కార్యక్రమాలను ముందుకు నడిపించండి.",
  },
];

export const MEMBERSHIP_WHY_JOIN = [
  {
    title: "సమాజ మద్దతు",
    description: "బలమైన సమాజ నెట్‌వర్క్ ద్వారా పరస్పర సహాయం మరియు ప్రజా వనరులను పొందండి.",
  },
  {
    title: "నాయకత్వ అవకాశాలు",
    description: "నాయకత్వ లక్షణాలను పెంపొందించుకుని గ్రామ, మండల, జిల్లా అభివృద్ధిలో భాగస్వాములు కండి.",
  },
  {
    title: "సామాజిక మార్పు",
    description: "విద్య, న్యాయం మరియు సాధికారత కార్యక్రమాలలో క్రియాశీలక పాత్ర పోషించండి.",
  },
];

export const ORGANIZATION_OBJECTIVE = {
  heading: "సంస్థ ఉద్దేశ్యం",
  text: "మాల మహానాడు మాల సమాజ సామాజిక, విద్యా, ఆర్థిక మరియు రాజకీయ అభివృద్ధి కోసం పనిచేస్తున్న స్వచ్ఛంద, లాభాపేక్షలేని సంస్థ.",
} as const;

export const CANCELLATION_RULES = [
  "సభ్యుడు సంస్థ ప్రయోజనాలకు విరుద్ధమైన కార్యకలాపాలలో పాల్గొన్నప్పుడు",
  "క్రమశిక్షణా ఉల్లంఘనలకు పాల్పడినప్పుడు",
  "సంస్థ ప్రతిష్టకు భంగం కలిగించే చర్యలు చేపట్టినప్పుడు",
  "ముందస్తు నోటీసు తర్వాత కూడా నిర్ణీత కాలం పాటు క్రియాశీలంగా పాల్గొనని పక్షంలో",
];

export const COMPLAINT_INFO_BULLETS = [
  "అన్ని ఫిర్యాదులు అత్యంత గోప్యతతో పరిశీలించబడతాయి",
  "తప్పుడు లేదా దురుద్దేశపూరిత ఫిర్యాదులపై చట్టపరమైన చర్యలు తీసుకోబడతాయి",
  "మీ ఫిర్యాదుపై 3 నుండి 5 పని దినాలలోపు మిమ్మల్ని సంప్రదిస్తాము",
  "త్వరిత స్పందన కోసం సరైన ఫోన్ నంబర్ మరియు చిరునామాను నమోదు చేయండి",
  "సంబంధిత పత్రాలు మరియు పూర్తి వివరాలను జత చేయండి",
];

export interface DesignationGroup {
  label: string;
  items: string[];
}

export const DESIGNATION_GROUPS: DesignationGroup[] = [
  {
    label: "సాధారణ సభ్యత్వం",
    items: ["సభ్యుడు"],
  },
  {
    label: "1. రాష్ట్ర స్థాయి సంస్థాగత హోదాలు",
    items: [
      "రాష్ట్ర అధ్యక్షులు",
      "వర్కింగ్ ప్రెసిడెంట్",
      "రాష్ట్ర చైర్మన్",
      "రాష్ట్ర ఎగ్జిక్యూటివ్ ప్రెసిడెంట్",
      "రాష్ట్ర ఉపాధ్యక్షులు (2–6)",
      "రాష్ట్ర ప్రధాన కార్యదర్శి",
      "రాష్ట్ర వర్కింగ్ జనరల్ సెక్రటరీలు",
      "రాష్ట్ర ఆర్గనైజింగ్ సెక్రటరీ",
      "రాష్ట్ర జాయింట్ సెక్రటరీలు",
      "రాష్ట్ర కోశాధికారి",
      "రాష్ట్ర న్యాయ సలహాదారు",
      "రాష్ట్ర అధికార ప్రతినిధి",
      "రాష్ట్ర మీడియా & ఐటీ ఇన్‌చార్జ్",
      "రాష్ట్ర మహిళా విభాగం అధ్యక్షురాలు",
      "రాష్ట్ర యువజన విభాగం అధ్యక్షులు",
      "రాష్ట్ర విద్యార్థి విభాగం అధ్యక్షులు",
      "రాష్ట్ర సాంస్కృతిక / మేధావుల విభాగం అధిపతి",
      "రాష్ట్ర కార్యవర్గ సభ్యులు",
    ],
  },
  {
    label: "2. జిల్లా స్థాయి సంస్థాగత హోదాలు",
    items: [
      "జిల్లా అధ్యక్షులు",
      "జిల్లా వర్కింగ్ ప్రెసిడెంట్",
      "జిల్లా ఉపాధ్యక్షులు",
      "జిల్లా ప్రధాన కార్యదర్శి",
      "జిల్లా జాయింట్ సెక్రటరీలు",
      "జిల్లా ఆర్గనైజింగ్ సెక్రటరీ",
      "జిల్లా కోశాధికారి",
      "జిల్లా లీగల్ సెల్ కన్వీనర్",
      "జిల్లా మీడియా కోఆర్డినేటర్",
      "జిల్లా మహిళా విభాగం అధ్యక్షురాలు",
      "జిల్లా యువజన విభాగం అధ్యక్షులు",
      "జిల్లా విద్యార్థి విభాగం అధ్యక్షులు",
      "జిల్లా కార్యవర్గ సభ్యులు",
      "జిల్లా సలహా కమిటీ",
    ],
  },
  {
    label: "3. మండల / బ్లాక్ స్థాయి సంస్థాగత హోదాలు",
    items: [
      "మండల అధ్యక్షులు",
      "మండల ఉపాధ్యక్షులు",
      "మండల ప్రధాన కార్యదర్శి",
      "మండల జాయింట్ సెక్రటరీ",
      "మండల ఆర్గనైజింగ్ సెక్రటరీ",
      "మండల కోశాధికారి",
      "మండల లీగల్ సెల్ ప్రతినిధి",
      "మండల మీడియా & ఐటీ కోఆర్డినేటర్",
      "మండల మహిళా విభాగం అధ్యక్షురాలు",
      "మండల యువజన విభాగం అధ్యక్షులు",
      "మండల విద్యార్థి విభాగం అధ్యక్షులు",
      "మండల కార్యవర్గ సభ్యులు",
      "గ్రామ / బూత్ కోఆర్డినేటర్లు (మండల పరిధిలో)",
    ],
  },
  {
    label: "4. గ్రామ / వార్డు స్థాయి హోదాలు",
    items: [
      "గ్రామ అధ్యక్షులు",
      "గ్రామ కార్యదర్శి",
      "గ్రామ కోశాధికారి",
      "గ్రామ కమిటీ సభ్యులు",
    ],
  },
  {
    label: "5. జాతీయ అగ్ర నాయకత్వం",
    items: [
      "జాతీయ అధ్యక్షులు",
      "జాతీయ వర్కింగ్ ప్రెసిడెంట్",
      "జాతీయ చైర్మన్",
      "జాతీయ ఎగ్జిక్యూటివ్ ప్రెసిడెంట్",
      "జాతీయ చీఫ్ పాట్రన్ / పాట్రన్",
      "జాతీయ సలహా మండలి చైర్మన్",
    ],
  },
  {
    label: "6. జాతీయ ప్రధాన పరిపాలన",
    items: [
      "జాతీయ ప్రధాన కార్యదర్శి",
      "జాతీయ వర్కింగ్ జనరల్ సెక్రటరీలు",
      "జాతీయ ఆర్గనైజింగ్ సెక్రటరీ",
      "జాతీయ జాయింట్ సెక్రటరీలు",
      "జాతీయ కోశాధికారి",
      "జాతీయ చీఫ్ కోఆర్డినేటర్",
    ],
  },
  {
    label: "7. గ్రేటర్ హైదరాబాద్ నగర అగ్ర నాయకత్వం",
    items: [
      "గ్రేటర్ హైదరాబాద్ అధ్యక్షులు",
      "గ్రేటర్ హైదరాబాద్ వర్కింగ్ ప్రెసిడెంట్",
      "గ్రేటర్ హైదరాబాద్ చైర్మన్",
      "గ్రేటర్ హైదరాబాద్ ఎగ్జిక్యూటివ్ ప్రెసిడెంట్",
      "గ్రేటర్ హైదరాబాద్ చీఫ్ పాట్రన్ / సలహాదారు",
    ],
  },
  {
    label: "8. గ్రేటర్ హైదరాబాద్ ప్రధాన పరిపాలన",
    items: [
      "గ్రేటర్ హైదరాబాద్ ప్రధాన కార్యదర్శి",
      "గ్రేటర్ హైదరాబాద్ వర్కింగ్ జనరల్ సెక్రటరీలు",
      "గ్రేటర్ హైదరాబాద్ ఆర్గనైజింగ్ సెక్రటరీ",
      "గ్రేటర్ హైదరాబాద్ జాయింట్ సెక్రటరీలు",
      "గ్రేటర్ హైదరాబాద్ కోశాధికారి",
      "గ్రేటర్ హైదరాబాద్ కార్యాలయ కార్యదర్శి",
    ],
  },
];

export const DESIGNATIONS: string[] = DESIGNATION_GROUPS.flatMap(
  (group) => group.items,
);

export {
  TELANGANA_DISTRICTS,
  TELANGANA_MANDALS_BY_DISTRICT,
  ANDHRA_PRADESH_DISTRICTS,
  ANDHRA_PRADESH_MANDALS_BY_DISTRICT,
} from "./locations-te";

export const MEMBERSHIP_STATES: string[] = [
  "తెలంగాణ",
  "ఆంధ్రప్రదేశ్",
];

export const ADMIN_STATES = [
  "తెలంగాణ",
  "ఆంధ్రప్రదేశ్",
  "కర్ణాటక",
  "తమిళనాడు",
  "మహారాష్ట్ర",
  "ఢిల్లీ",
];

export const SEED_MEMBERS: MemberRecord[] = [];

export const SEED_DONATIONS: DonationRecord[] = [];

export const SEED_COMPLAINTS: ComplaintRecord[] = [];

export const GOVERNMENT_SCHEMES: GovernmentSchemeItem[] = [
  {
    id: "gs-ts-1",
    region: "telangana",
    category: "education",
    prefix: "గమనిక:",
    headline:
      "TS-ePASS పోస్ట్-మెట్రిక్ స్కాలర్‌షిప్‌లు మరియు పూర్తి ట్యూషన్ ఫీజు రీయింబర్స్‌మెంట్ దరఖాస్తులు — 2026–27 విద్యా సంవత్సరం",
    notificationNo: "ప్రకటన నం. 01/TS-ePASS/2026",
    publishedDate: "10/12/2026",
    department: "తెలంగాణ షెడ్యూల్డ్ కులాల అభివృద్ధి శాఖ",
    eligibility: "తెలంగాణ ఎస్సీ విద్యార్థులు; వార్షిక కుటుంబ ఆదాయం ₹2 లక్షలలోపు; ఇంటర్ నుండి పీహెచ్‌డీ వరకు.",
    benefitSummary: "100% ట్యూషన్ ఫీజు రీయింబర్స్‌మెంట్ మరియు నెలవారీ మెస్/నిర్వహణ భత్యం నేరుగా విద్యార్థి ఖాతాలో జమ.",
    requiredDocs: [
      "ఆధార్ కార్డు & TS-ePASS అప్లికేషన్ ID",
      "మీ-సేవ కుల ధృవీకరణ & ఆదాయ పత్రం",
      "కళాశాల బోనఫైడ్ & ఫీజు రసీదు",
      "ఆధార్ లింక్ అయిన బ్యాంకు ఖాతా పాస్‌బుక్",
    ],
    officialUrl: "https://telanganaepass.cgg.gov.in/",
    officialPortalLabel: "TS-ePASS అధికారిక పోర్టల్",
  },
  {
    id: "gs-ts-2",
    region: "telangana",
    category: "education",
    prefix: "గమనిక:",
    headline:
      "అంబేద్కర్ ఓవర్సీస్ విద్యానిధి — విదేశీ విశ్వవిద్యాలయాల్లో PG / PhD చదువుకు ₹20 లక్షల స్కాలర్‌షిప్ మంజూరు",
    notificationNo: "ప్రకటన నం. 14/SC-OVN/2026",
    publishedDate: "09/12/2026",
    department: "తెలంగాణ SC ఓవర్సీస్ ఎడ్యుకేషన్ సెల్",
    eligibility: "డిగ్రీ/PG లో కనీసం 60% మార్కులు; GRE/IELTS/TOEFL అర్హత; కుటుంబ ఆదాయం ₹5 లక్షలలోపు.",
    benefitSummary: "₹20 లక్షల వరకు విదేశీ విశ్వవిద్యాలయ ట్యూషన్ ఫీజు + వన్‌వే విమాన ఛార్జీ + వీసా రీయింబర్స్‌మెంట్.",
    requiredDocs: [
      "విదేశీ విశ్వవిద్యాలయ అడ్మిషన్ ఆఫర్ లెటర్",
      "GRE / IELTS / TOEFL స్కోర్ కార్డ్",
      "పాస్‌పోర్ట్, కుల మరియు ఆదాయ ధృవీకరణ పత్రాలు",
    ],
    officialUrl: "https://telanganaepass.cgg.gov.in/",
    officialPortalLabel: "ఓవర్సీస్ విద్యానిధి దరఖాస్తు",
  },
  {
    id: "gs-ts-3",
    region: "telangana",
    category: "employment",
    prefix: "ప్రకటన:",
    headline:
      "T-PRIDE & తెలంగాణ SC కార్పొరేషన్ యువత, మహిళల స్వయం ఉపాధి మరియు రవాణా/ఎంఎస్‌ఎంఈ సబ్సిడీ రుణ దరఖాస్తులు",
    notificationNo: "నోటిఫికేషన్ నం. 22/TS-SCCFC/2026",
    publishedDate: "08/12/2026",
    department: "తెలంగాణ SC సహకార అభివృద్ధి కార్పొరేషన్",
    eligibility: "21 నుండి 55 ఏళ్ల వయస్సు గల ఎస్సీ నిరుద్యోగ యువత మరియు మహిళలు; తెలంగాణ నివాసి.",
    benefitSummary: "యూనిట్ వ్యయంపై 60%–80% వరకు ప్రభుత్వ సబ్సిడీ + MSME పారిశ్రామిక రాయితీలు.",
    requiredDocs: [
      "ప్రాజెక్ట్ రిపోర్ట్ & కొటేషన్",
      "ఆధార్, కుల, ఆదాయ & నివాస పత్రాలు",
      "బ్యాంక్ ఖాతా వివరాలు",
    ],
    officialUrl: "https://tsobmms.cgg.gov.in/",
    officialPortalLabel: "TSOBMMS సబ్సిడీ రుణ పోర్టల్",
  },
  {
    id: "gs-ts-4",
    region: "telangana",
    category: "education",
    prefix: "గమనిక:",
    headline:
      "తెలంగాణ SC స్టడీ సర్కిల్ — UPSC సివిల్స్, TGPSC గ్రూప్-I, గ్రూప్-II మరియు బ్యాంకింగ్ పరీక్షలకు ఉచిత రెసిడెన్షియల్ కోచింగ్",
    notificationNo: "నోటిఫికేషన్ నం. 09/TS-SC-Circle/2026",
    publishedDate: "07/12/2026",
    department: "తెలంగాణ SC స్టడీ సర్కిల్, హైదరాబాద్ & జిల్లా కేంద్రాలు",
    eligibility: "గ్రాడ్యుయేట్ ఎస్సీ అభ్యర్థులు; కుటుంబ ఆదాయం ₹3 లక్షలలోపు; ప్రవేశ పరీక్ష ఆధారంగా ఎంపిక.",
    benefitSummary: "ఉచిత తరగతి శిక్షణ, నివాసం, భోజన వసతి, స్టడీ మెటీరియల్ మరియు మాక్ టెస్టులు.",
    requiredDocs: [
      "డిగ్రీ మార్కుల జాబితా & ప్రొవిజనల్",
      "కుల & ఆదాయ ధృవీకరణ పత్రం",
      "పాస్‌పోర్ట్ సైజు ఫోటోలు",
    ],
    officialUrl: "https://studycircle.cgg.gov.in/",
    officialPortalLabel: "SC స్టడీ సర్కిల్ పోర్టల్",
  },
  {
    id: "gs-ts-5",
    region: "telangana",
    category: "housing",
    prefix: "పథకం:",
    headline:
      "ఇందిరమ్మ ఇండ్లు — ఇంటి స్థలం ఉన్న మరియు స్థలం లేని ఎస్సీ పేద కుటుంబాలకు ₹5 లక్షల ఇళ్ళ నిర్మాణ ఆర్థిక సహాయం",
    notificationNo: "జి.ఓ. నం. 33/హౌసింగ్/2026",
    publishedDate: "06/12/2026",
    department: "తెలంగాణ గృహ నిర్మాణ శాఖ (ప్రజా పాలన)",
    eligibility: "సొంత ఇల్లు లేని ఎస్సీ తెల్ల రేషన్ కార్డు కుటుంబాలు; గ్రామసభ ద్వారా లబ్ధిదారుల ఎంపిక.",
    benefitSummary: "ఇంటి నిర్మాణానికి ₹5 లక్షల ఆర్థిక సహాయం దశలవారీగా బ్యాంకు ఖాతాలోకి నేరుగా జమ.",
    requiredDocs: [
      "తెల్ల రేషన్ కార్డు & ఆధార్ కార్డు",
      "భూమి / ఇంటి స్థలం పత్రం (స్థలం ఉన్నవారికి)",
      "ప్రజా పాలన దరఖాస్తు సంఖ్య",
    ],
    officialUrl: "https://housing.telangana.gov.in/",
    officialPortalLabel: "తెలంగాణ హౌసింగ్ పోర్టల్",
  },
  {
    id: "gs-ts-6",
    region: "telangana",
    category: "education",
    prefix: "గమనిక:",
    headline:
      "TSWREIS సాంఘిక సంక్షేమ గురుకుల పాఠశాలలు & జూనియర్ కళాశాలల (TGCET) 5వ తరగతి నుండి ఇంటర్ అడ్మిషన్ల ప్రకటన",
    notificationNo: "TGCET-2026 ప్రవేశ ప్రకటన",
    publishedDate: "04/12/2026",
    department: "తెలంగాణ సాంఘిక సంక్షేమ గురుకుల విద్యా సంస్థల సొసైటీ",
    eligibility: "4వ/7వ/10వ తరగతి చదువుతున్న అర్హత గల ఎస్సీ విద్యార్థులు.",
    benefitSummary: "100% ఉచిత ఆంగ్ల మాధ్యమ విద్య, IIT-JEE/NEET కోచింగ్, పుస్తకాలు, యూనిఫారాలు & హాస్టల్ భోజనం.",
    requiredDocs: [
      "గత తరగతి మార్కుల జాబితా / స్టడీ సర్టిఫికెట్",
      "కుల & ఆదాయ పత్రాలు",
      "జన్మ తేదీ ధృవీకరణ",
    ],
    officialUrl: "https://tswreis.ac.in/",
    officialPortalLabel: "TSWREIS ప్రవేశ పోర్టల్",
  },
  {
    id: "gs-ap-1",
    region: "andhra_pradesh",
    category: "education",
    prefix: "గమనిక:",
    headline:
      "AP జ్ఞానభూమి పోస్ట్-మెట్రిక్ స్కాలర్‌షిప్, పూర్తి ట్యూషన్ ఫీజు రీయింబర్స్‌మెంట్ & వసతి భత్యం — 2026–27 రిజిస్ట్రేషన్",
    notificationNo: "ప్రకటన నం. 12/Jnanabhumi/2026",
    publishedDate: "10/12/2026",
    department: "ఆంధ్రప్రదేశ్ సాంఘిక సంక్షేమ శాఖ",
    eligibility: "ఆంధ్రప్రదేశ్ ఎస్సీ విద్యార్థులు (పాలిటెక్నిక్, డిగ్రీ, బీటెక్, మెడిసిన్, పీజీ); కుటుంబ ఆదాయం నిబంధన ప్రకారం.",
    benefitSummary: "పూర్తి కళాశాల ట్యూషన్ ఫీజు + సంవత్సరానికి ₹20,000 వరకు హాస్టల్ & మెస్ సహాయం.",
    requiredDocs: [
      "ఆధార్ కార్డు & రైస్ కార్డు",
      "ఆదాయ & కుల ధృవీకరణ (సచివాలయం)",
      "CET అలాట్‌మెంట్ ఆర్డర్ & 75% హాజరు",
    ],
    officialUrl: "https://jnanabhumi.ap.gov.in/",
    officialPortalLabel: "AP జ్ఞానభూమి పోర్టల్",
  },
  {
    id: "gs-ap-2",
    region: "andhra_pradesh",
    category: "education",
    prefix: "గమనిక:",
    headline:
      "AP అంబేద్కర్ ఓవర్సీస్ విద్యాధరణ / విదేశీ విద్యా పథకం — విదేశీ ఉన్నత విద్యకు ₹15–20 లక్షల గ్రాంట్",
    notificationNo: "నోటిఫికేషన్ నం. 18/AP-OVD/2026",
    publishedDate: "09/12/2026",
    department: "ఆంధ్రప్రదేశ్ సాంఘిక సంక్షేమ శాఖ",
    eligibility: "QS టాప్ యూనివర్సిటీల్లో అడ్మిషన్ పొందిన AP ఎస్సీ విద్యార్థులు; GRE/IELTS/GMAT అర్హత.",
    benefitSummary: "QS టాప్ ర్యాంక్ ప్రకారం ₹15–₹20 లక్షల ట్యూషన్ ఫీజు సహాయం + విమాన ప్రయాణ ఛార్జీ.",
    requiredDocs: [
      "విదేశీ విశ్వవిద్యాలయ అడ్మిషన్ పత్రం",
      "పాస్‌పోర్ట్ & వీసా",
      "డిగ్రీ మార్కుల జాబితా & కుల/ఆదాయ పత్రం",
    ],
    officialUrl: "https://jnanabhumi.ap.gov.in/",
    officialPortalLabel: "AP విద్యాధరణ పోర్టల్",
  },
  {
    id: "gs-ap-3",
    region: "andhra_pradesh",
    category: "employment",
    prefix: "ప్రకటన:",
    headline:
      "ఆంధ్రప్రదేశ్ SC కార్పొరేషన్ (APSCFC / OBMMS) — రవాణా వాహనాలు, వ్యవసాయ యూనిట్లు & చిన్న పరిశ్రమల రాయితీ రుణాలు",
    notificationNo: "నోటిఫికేషన్ నం. 27/APSCFC/2026",
    publishedDate: "08/12/2026",
    department: "ఆంధ్రప్రదేశ్ షెడ్యూల్డ్ కులాల సహకార ఆర్థిక కార్పొరేషన్",
    eligibility: "ఆంధ్రప్రదేశ్ లోని 21–50 ఏళ్ల ఎస్సీ నిరుద్యోగ యువత మరియు స్వయం ఉపాధి అభ్యర్థులు.",
    benefitSummary: "యూనిట్‌కు ₹2 లక్షల నుండి ₹10 లక్షల వరకు 50%–60% బ్యాంక్ సబ్సిడీతో ఆర్థిక సహాయం.",
    requiredDocs: [
      "ఆధార్, కుల & ఆదాయ పత్రాలు",
      "డ్రైవింగ్ లైసెన్స్ (రవాణా వాహనాలకు)",
      "బ్యాంక్ సమ్మతి & కొటేషన్",
    ],
    officialUrl: "https://apobmms.apcfss.in/",
    officialPortalLabel: "APSCFC OBMMS పోర్టల్",
  },
  {
    id: "gs-ap-4",
    region: "andhra_pradesh",
    category: "education",
    prefix: "గమనిక:",
    headline:
      "APSC స్టడీ సర్కిల్ — APPSC గ్రూప్-I, గ్రూప్-II, DSC మరియు UPSC సివిల్ సర్వీసెస్ ఉచిత శిక్షణ & స్టైపెండ్",
    notificationNo: "నోటిఫికేషన్ నం. 06/AP-Circle/2026",
    publishedDate: "06/12/2026",
    department: "AP షెడ్యూల్డ్ కులాల సంక్షేమ శాఖ",
    eligibility: "విశాఖపట్నం, విజయవాడ, గుంటూరు, తిరుపతి & కర్నూలు పరిధిలోని పట్టభద్రులైన ఎస్సీ అభ్యర్థులు.",
    benefitSummary: "నిపుణులైన అధ్యాపకులతో ఉచిత కోచింగ్, పుస్తకాలు మరియు నెలవారీ పుస్తక/వసతి భత్యం.",
    requiredDocs: [
      "డిగ్రీ సర్టిఫికెట్ & మార్కులు",
      "కుల & ఆదాయ ధృవీకరణ",
      "ఆధార్ కార్డు",
    ],
    officialUrl: "https://socialwelfare.ap.gov.in/",
    officialPortalLabel: "AP సంక్షేమ శాఖ పోర్టల్",
  },
  {
    id: "gs-ap-5",
    region: "andhra_pradesh",
    category: "housing",
    prefix: "పథకం:",
    headline:
      "AP తల్లికి వందనం & డా. బి.ఆర్. అంబేద్కర్ గురుకుల పాఠశాలల ప్రవేశాలు — బాలబాలికలకు ఉచిత విద్యా & వసతి సహాయం",
    notificationNo: "ప్రకటన నం. 19/APSWREIS/2026",
    publishedDate: "05/12/2026",
    department: "ఆంధ్రప్రదేశ్ సాంఘిక సంక్షేమ గురుకుల సంస్థ & విద్యా శాఖ",
    eligibility: "ఆంధ్రప్రదేశ్ లో 1వ నుండి 12వ తరగతి చదువుతున్న ఎస్సీ విద్యార్థులు.",
    benefitSummary: "విద్యార్థికి తల్లి ఖాతాలో వార్షిక విద్యా సహాయం + గురుకులాల్లో ఉచిత భోజన వసతి విద్య.",
    requiredDocs: [
      "విద్యార్థి ఆధార్ & తల్లి బ్యాంకు ఖాతా",
      "స్టడీ/బోనఫైడ్ & కుల ధృవీకరణ",
    ],
    officialUrl: "https://apswreis.apcfss.in/",
    officialPortalLabel: "AP అంబేద్కర్ గురుకులాలు",
  },
  {
    id: "gs-nat-1",
    region: "central",
    category: "education",
    prefix: "గమనిక:",
    headline:
      "నేషనల్ స్కాలర్‌షిప్ పోర్టల్ (NSP) — ఎస్సీ పోస్ట్-మెట్రిక్ & టాప్ క్లాస్ ఎడ్యుకేషన్ (IIT/IIM/AIIMS/NIT) ఫీజు మినహాయింపు",
    notificationNo: "ప్రకటన నం. NSP-SC/2026–27",
    publishedDate: "10/12/2026",
    department: "సామాజిక న్యాయం మరియు సాధికారత మంత్రిత్వ శాఖ, భారత ప్రభుత్వం",
    eligibility: "దేశవ్యాప్తంగా IIT/IIM/AIIMS/NIT వంటి సంస్థల్లో సీటు పొందిన ఎస్సీ విద్యార్థులు; ఆదాయ పరిమితి ₹8 లక్షలలోపు.",
    benefitSummary: "పూర్తి ట్యూషన్ ఫీజు + ఏడాదికి ₹45,000 పుస్తకాలు, ల్యాప్‌టాప్ మరియు జీవన భత్యం.",
    requiredDocs: [
      "NSP OTR (వన్‌టైమ్ రిజిస్ట్రేషన్) ID",
      "సంస్థ ప్రవేశ ధృవీకరణ & ఫీజు వివరాలు",
      "కుల & ఆదాయ పత్రం",
    ],
    officialUrl: "https://scholarships.gov.in/",
    officialPortalLabel: "నేషనల్ స్కాలర్‌షిప్ పోర్టల్",
  },
  {
    id: "gs-nat-2",
    region: "central",
    category: "education",
    prefix: "గమనిక:",
    headline:
      "నేషనల్ ఓవర్సీస్ స్కాలర్‌షిప్ (NOS) — విదేశాల్లో Master's & PhD చదివే SC విద్యార్థులకు పూర్తి ట్యూషన్ & విమాన సహాయం",
    notificationNo: "నోటిఫికేషన్ నం. NOS-MSJE/2026",
    publishedDate: "08/12/2026",
    department: "సామాజిక న్యాయం మరియు సాధికారత మంత్రిత్వ శాఖ",
    eligibility: "QS టాప్ 500 విదేశీ విశ్వవిద్యాలయాల్లో అడ్మిషన్; కనీసం 60% మార్కులు; వయస్సు 35 ఏళ్లలోపు.",
    benefitSummary: "100% ట్యూషన్ ఫీజు + $15,400 వరకు వార్షిక నిర్వహణ భత్యం + వీసా & విమాన టికెట్.",
    requiredDocs: [
      "QS టాప్ 500 యూనివర్సిటీ అన్‌కండిషనల్ ఆఫర్ లెటర్",
      "డిగ్రీ/PG మార్కుల జాబితా",
      "కుల, ఆదాయ & పాస్‌పోర్ట్ పత్రాలు",
    ],
    officialUrl: "https://nosmsje.gov.in/",
    officialPortalLabel: "NOS అధికారిక పోర్టల్",
  },
  {
    id: "gs-nat-3",
    region: "central",
    category: "employment",
    prefix: "పథకం:",
    headline:
      "స్టాండ్-అప్ ఇండియా & NSFDC పథకం — SC పారిశ్రామికవేత్తలు మరియు మహిళలకు ₹10 లక్షల నుండి ₹1 కోటి వరకు గ్రీన్‌ఫీల్డ్ రుణాలు",
    notificationNo: "సర్క్యులర్ నం. SU-IND/SC/2026",
    publishedDate: "07/12/2026",
    department: "ఆర్థిక సేవల విభాగం & NSFDC",
    eligibility: "18 ఏళ్లు నిండిన ఎస్సీ పురుషులు & మహిళా పారిశ్రామికవేత్తలు (నూతన తయారీ/సేవ/వ్యాపార యూనిట్లు).",
    benefitSummary: "₹10 లక్షల నుండి ₹1 కోటి వరకు రాయితీ బ్యాంకు రుణం + ప్రాజెక్ట్ హ్యాండ్‌హోల్డింగ్ సపోర్ట్.",
    requiredDocs: [
      "వ్యాపార ప్రాజెక్ట్ రిపోర్ట్ & GST/ఉద్యమ్ రిజిస్ట్రేషన్",
      "ఆధార్, పాన్ & కుల ధృవీకరణ పత్రం",
    ],
    officialUrl: "https://www.standupmitra.in/",
    officialPortalLabel: "స్టాండ్-అప్ మిత్ర పోర్టల్",
  },
  {
    id: "gs-nat-4",
    region: "central",
    category: "welfare",
    prefix: "పథకం:",
    headline:
      "PM-AJAY & SHRESHTA పథకం — ఎస్సీ గ్రామీణ ఆదాయ ఉత్పత్తి గ్రాంట్లు, హాస్టళ్లు & CBSE ప్రముఖ పాఠశాలల్లో ఉచిత విద్య",
    notificationNo: "నోటిఫికేషన్ నం. PMAJAY-2026",
    publishedDate: "05/12/2026",
    department: "సామాజిక న్యాయం మరియు సాధికారత మంత్రిత్వ శాఖ",
    eligibility: "దారిద్య్ర రేఖకు దిగువన ఉన్న ఎస్సీ కుటుంబాలు మరియు SHRESHTA ప్రవేశ పరీక్ష అర్హత గల విద్యార్థులు.",
    benefitSummary: "ఆదాయోత్పత్తి యూనిట్‌కు ₹50,000 వరకు సబ్సిడీ & టాప్ CBSE పాఠశాలల్లో 9–12 తరగతుల ఉచిత విద్య.",
    requiredDocs: [
      "ఆధార్ కార్డు & BPL/రేషన్ కార్డు",
      "కుల ధృవీకరణ పత్రం",
      "SHRESHTA అడ్మిట్ కార్డు (విద్యార్థులకు)",
    ],
    officialUrl: "https://pmajay.dosje.gov.in/",
    officialPortalLabel: "PM-AJAY పోర్టల్",
  },
];

export { ADMIN_STATES as REGIONAL_ADMIN_STATES };

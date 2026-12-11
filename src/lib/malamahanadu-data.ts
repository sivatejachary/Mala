import type {
  ComplaintRecord,
  DistrictPresident,
  DonationRecord,
  GalleryMediaItem,
  HistoricalAccordionItem,
  KeyLeader,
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
  regNumber: "రిజి. 2377/1997",
  tagline: "సమాజ సాధికారత",
  slogan: "గౌరవంతో ఎదుగుదాం — శక్తితో నడిపిద్దాం",
  sloganSub: "చదువుకోండి! పోరాడండి! సంఘటితం కండి! — జై భీమ్",
  description:
    "విద్య, సామాజిక న్యాయం మరియు ఆర్థిక అభివృద్ధి కార్యక్రమాల ద్వారా మాల సమాజ సంక్షేమం, హక్కుల పరిరక్షణ మరియు సాధికారత కోసం అంకితమైన ప్రజా సంస్థ.",
  copyright: "© 2026 మాల మహానాడు. సర్వ హక్కులు ప్రత్యేకించబడినవి.",
  credits: "ప్రజా సేవ కోసం అంకితభావంతో రూపొందించబడింది",
} as const;

export const SITE_ASSETS = {
  favicon: "/sites/malamahanadu/favicon.svg",
  logo: "/sites/malamahanadu/logo.png",
  ambedkar: "/sites/malamahanadu/ambedkar.png",
  chennaiah: "/sites/malamahanadu/chennaiah.jpg",
  venkateswarlu: "/sites/malamahanadu/venkateswarlu.jpg",
  ranjithKumar: "/sites/malamahanadu/ranjith-kumar.jpg",
  gathering1: "/sites/malamahanadu/gathering-1.jpg",
  gathering2: "/sites/malamahanadu/gathering-2.jpg",
  ashokaChakra: "/sites/malamahanadu/ashoka-chakra.png",
  signature: "/sites/malamahanadu/signature.jpg",
  pvRao: "/sites/malamahanadu/pv-rao.jpg",
  qr: "/sites/malamahanadu/qr.jpg",
  pillarEducation: "/sites/malamahanadu/pillar-education.jpg",
  pillarFarmer: "/sites/malamahanadu/pillar-farmer.jpg",
  pillarWomen: "/sites/malamahanadu/pillar-women.jpg",
  pillarYouth: "/sites/malamahanadu/pillar-youth.jpg",
  bannerCampaign1: "/sites/malamahanadu/hero-banner-1.png",
  bannerFounderTribute: "/sites/malamahanadu/banner-founder-tribute.jpg",
  heroBanner1: "/sites/malamahanadu/hero-banner-1.png",
  heroBanner2: "/sites/malamahanadu/hero-banner-2.png",
  heroBanner3: "/sites/malamahanadu/hero-banner-3.png",
  heroBanner4: "/sites/malamahanadu/hero-banner-4.png",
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
    handle: "@MalaMahanaduOfficial",
    href: "https://www.facebook.com/",
    color: "#1877F2",
    summary:
      "రోజువారీ సమాజ వార్తలు, అంబేద్కర్ జయంతి ఉత్సవాలు, జిల్లాల సభలు మరియు హైదరాబాద్ కేంద్ర కార్యాలయ ప్రత్యక్ష ప్రకటనలు.",
  },
  {
    id: "twitter",
    label: "ఎక్స్ (X)",
    handle: "@MalaMahanadu",
    href: "https://x.com/",
    color: "#111827",
    summary:
      "ఎస్సీ రాజ్యాంగ రక్షణలు, రిజర్వేషన్ల న్యాయం, విద్యార్థి స్కాలర్‌షిప్‌లు మరియు జేఏసీ కార్యక్రమాలపై తక్షణ స్పందనలు.",
  },
  {
    id: "instagram",
    label: "ఇన్‌స్టాగ్రామ్",
    handle: "@malamahanadu_org",
    href: "https://www.instagram.com/",
    color: "#E4405F",
    summary:
      "తెలంగాణ మరియు ఆంధ్రప్రదేశ్ జిల్లాల సదస్సులు, యువజన నాయకత్వ శిబిరాలు మరియు సేవా కార్యక్రమాల ఫోటో కథనాలు.",
  },
  {
    id: "youtube",
    label: "యూట్యూబ్",
    handle: "మాల మహానాడు టీవీ",
    href: "https://www.youtube.com/",
    color: "#FF0000",
    summary:
      "జాతీయ అధ్యక్షులు చెన్నయ్య, డాక్టర్ మంద రంజిత్ కుమార్ ప్రసంగాలు మరియు ప్రజా చైతన్య ప్రసారాలు.",
  },
] as const;

export const PRIMARY_NAV: NavMenuItem[] = [
  { label: "హోమ్", href: "/" },
  {
    label: "మన గురించి",
    href: "/about",
    children: [
      { label: "మాల మహానాడు పరిచయం", href: "/about" },
      { label: "లక్ష్యం & ఆశయం", href: "/about#vision-mission" },
      { label: "ప్రధాన సిద్ధాంతాలు", href: "/about#key-elements" },
      { label: "చారిత్రక నేపథ్యం", href: "/about#historical-background" },
    ],
  },
  {
    label: "నాయకత్వం",
    href: "/key-persons",
    children: [
      { label: "ప్రధాన నాయకులు", href: "/key-persons" },
      { label: "జిల్లా అధ్యక్షులు", href: "/district-persons" },
      { label: "సంస్థాగత హోదాలు", href: "/membership#designations" },
    ],
  },
  {
    label: "మీడియా & గ్యాలరీ",
    href: "/gallery",
    children: [
      { label: "ఫోటో & వీడియో గ్యాలరీ", href: "/gallery" },
      { label: "సమాజ వార్తలు", href: "/#news-bulletins" },
      { label: "ప్రజా అభిప్రాయాలు", href: "/#testimonials" },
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
      { label: "ఫిర్యాదు నమోదు", href: "/complaints" },
      { label: "విరాళాలు & సహాయం", href: "/donations" },
      { label: "జిల్లా సహాయ కేంద్రం", href: "/district-persons" },
    ],
  },
  { label: "విరాళాలు", href: "/donations" },
  { label: "అడ్మిన్", href: "/admin-login" },
];

export const TICKER_HEADLINES = [
  {
    id: "t1",
    label: "తెలంగాణలోని 33 జిల్లాలలో 2026 డిజిటల్ సభ్యత్వం మరియు క్యూఆర్ గుర్తింపు కార్డు నమోదు ప్రారంభం",
    href: "/membership",
  },
  {
    id: "t2",
    label: "ఎస్సీ రాజ్యాంగ హక్కులు మరియు రిజర్వేషన్ల పరిరక్షణపై జాతీయ అధ్యక్షులు జి. చెన్నయ్య పిలుపు",
    href: "/key-persons",
  },
  {
    id: "t3",
    label: "గ్రామీణ విద్యార్థుల ఉన్నత విద్య మరియు స్కాలర్‌షిప్ మార్గదర్శకత్వంపై డా. మంద రంజిత్ కుమార్ ప్రత్యేక శిబిరాలు",
    href: "/key-persons",
  },
  {
    id: "t4",
    label: "విద్య, వైద్యం, ఉపాధి సమస్యల పరిష్కారానికి ఆన్‌లైన్ ఫిర్యాదు వేదికను ఉపయోగించుకోండి",
    href: "/complaints",
  },
  {
    id: "t5",
    label: "మాల మహానాడు అధికారిక ఐడీ కార్డులను క్యూఆర్ కోడ్ లేదా మెంబర్ ఐడీ ద్వారా తక్షణమే తనిఖీ చేసుకోండి",
    href: "/verify/MM-TS-STATE-0001",
  },
];

export const HERO_SLIDES = [
  {
    id: "banner-1",
    title: "మాల మహానాడు — 2026–28 డిజిటల్ ఐడీ సభ్యత్వ నమోదు కార్యక్రమం",
    image: SITE_ASSETS.heroBanner1,
    href: "/membership",
  },
  {
    id: "banner-2",
    title: "దళిత ఐక్యత — సమాన హక్కులు & రాజ్యాంగ పరిరక్షణ",
    image: SITE_ASSETS.heroBanner2,
    href: "/key-persons",
  },
  {
    id: "banner-3",
    title: "విద్య, వ్యవసాయం, మహిళా శక్తి & యువత ఉపాధి ప్రగతి",
    image: SITE_ASSETS.heroBanner3,
    href: "/about",
  },
  {
    id: "banner-4",
    title: "వ్యవస్థాపక స్ఫూర్తి పి.వి. రావు — ప్రజా సేవా, విరాళాలు & ఐడీ తనిఖీ",
    image: SITE_ASSETS.heroBanner4,
    href: "/donations",
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: "n1",
    slug: "sc-constitutional-safeguards-rally",
    title: "ఎస్సీ రాజ్యాంగ రక్షణల పరిరక్షణపై జాతీయ అధ్యక్షులు చెన్నయ్య స్పష్టమైన సందేశం",
    category: "ముఖ్య వార్తలు",
    categoryColor: "green",
    date: "డిసెంబర్ 9, 2026",
    image: SITE_ASSETS.gathering1,
    excerpt:
      "దళిత వర్గాల మధ్య ఐక్యతను పెంపొందించాలని, సంక్షేమ పథకాల ఫలాలు అర్హులందరికీ పారదర్శకంగా అందాలని జాతీయ అధ్యక్షులు జి. చెన్నయ్య పిలుపునిచ్చారు.",
    body: [
      "తెలంగాణ మరియు ఆంధ్రప్రదేశ్ జిల్లాల సమన్వయకర్తలు, యువజన నాయకులను ఉద్దేశించి జాతీయ అధ్యక్షులు జి. చెన్నయ్య మాట్లాడుతూ రాజ్యాంగ హక్కుల పరిరక్షణలో రాజీలేని పోరాటం కొనసాగుతుందని స్పష్టం చేశారు.",
      "రిజర్వేషన్ ఫలాలు సమానంగా పంపిణీ కావాలని, ప్రభుత్వ సంక్షేమ పథకాలలో పూర్తి పారదర్శకత ఉండాలని మాల మహానాడు డిమాండ్ చేస్తోందని ఆయన పేర్కొన్నారు.",
    ],
    author: "మాల మహానాడు మీడియా విభాగం",
    featured: true,
    region: "central",
  },
  {
    id: "n2",
    slug: "dr-ranjith-kumar-rural-education-drive",
    title: "గ్రామీణ విద్యార్థుల కోసం డాక్టర్ మంద రంజిత్ కుమార్ ప్రత్యేక స్కాలర్‌షిప్ & కెరీర్ శిబిరాలు",
    category: "ముఖ్య వార్తలు",
    categoryColor: "green",
    date: "డిసెంబర్ 7, 2026",
    image: SITE_ASSETS.ranjithKumar,
    excerpt:
      "JNTUH JAC చైర్మన్ మరియు రాష్ట్ర ప్రధాన కార్యదర్శి ఆధ్వర్యంలో ఇంజనీరింగ్, పోటీ పరీక్షలు మరియు సోలార్ రీసెర్చ్ మార్గదర్శక కార్యక్రమాలు.",
    body: [
      "జులూరుపాడు ప్రభుత్వ పాఠశాల నుండి JNTUH లో పిహెచ్‌డి వరకు సాగిన తన విద్యా ప్రయాణాన్ని విద్యార్థులతో పంచుకుంటూ డాక్టర్ మంద రంజిత్ కుమార్ జిల్లాల వారీగా కెరీర్ గైడెన్స్ శిబిరాలను ప్రకటించారు.",
    ],
    author: "విద్యా విభాగం",
    featured: true,
    region: "telangana",
  },
  {
    id: "n3",
    slug: "ambedkar-statue-garlanding-solidarity",
    title: "హైదరాబాద్‌లో డా. బి.ఆర్. అంబేద్కర్ విగ్రహానికి ఘన నివాళి — వేలాది మందితో ఐక్యతా ప్రదర్శన",
    category: "ముఖ్య వార్తలు",
    categoryColor: "green",
    date: "డిసెంబర్ 5, 2026",
    image: SITE_ASSETS.gathering2,
    excerpt:
      "రాజ్యాంగ నిర్మాత భారతరత్న డాక్టర్ బి.ఆర్. అంబేద్కర్ ఆశయాల సాధనకు పునరంకితమవుతూ మాల మహానాడు ఆధ్వర్యంలో భారీ పూలమాల సమర్పణ.",
    body: [
      "గ్రేటర్ హైదరాబాద్ విభాగం, మహిళా, యువజన మరియు విద్యార్థి సంఘాల నాయకులు పెద్ద ఎత్తున తరలివచ్చి అంబేద్కర్ విగ్రహానికి పూలమాలలు వేసి 'చదువుకోండి, పోరాడండి, సంఘటితం కండి' అనే నినాదాన్ని చాటారు.",
    ],
    author: "గ్రేటర్ హైదరాబాద్ విభాగం",
    featured: true,
    region: "telangana",
  },
  {
    id: "n4",
    slug: "digital-membership-qr-card-rollout",
    title: "2026–28 డిజిటల్ సభ్యత్వం మరియు క్యూఆర్ గుర్తింపు కార్డు పోర్టల్ ప్రారంభం",
    category: "తాజా సంఘటనలు",
    categoryColor: "red",
    date: "డిసెంబర్ 4, 2026",
    image: SITE_ASSETS.logo,
    excerpt:
      "తెలంగాణ & ఆంధ్రప్రదేశ్ జిల్లాల సభ్యులు మరియు 73 సంస్థాగత హోదాల నాయకులు ఆన్‌లైన్‌లో నమోదు చేసుకుని తక్షణ డిజిటల్ ఐడీ కార్డు పొందవచ్చు.",
    body: [
      "మాల మహానాడు నూతన డిజిటల్ పోర్టల్ ద్వారా ఫోటో అప్‌లోడ్, జిల్లా-మండల ఎంపిక మరియు 31-12-2026 వరకు చెల్లుబాటు అయ్యే క్యూఆర్ కోడ్ ఐడీ కార్డు సౌకర్యం అందుబాటులోకి వచ్చింది.",
    ],
    author: "సభ్యత్వ విభాగం",
    region: "central",
  },
  {
    id: "n5",
    slug: "state-executive-coordination-meeting",
    title: "రాష్ట్ర అధ్యక్షులు బూరుగుల వెంకటేశ్వర్లు అధ్యక్షతన తెలంగాణ జిల్లాల సమన్వయ సమీక్ష",
    category: "తాజా సంఘటనలు",
    categoryColor: "red",
    date: "డిసెంబర్ 2, 2026",
    image: SITE_ASSETS.venkateswarlu,
    excerpt:
      "బంజారా హిల్స్ కేంద్ర కార్యాలయంలో తెలంగాణ జిల్లాల అధ్యక్షులతో సభ్యత్వ విస్తరణ మరియు ప్రజా సమస్యలపై సమీక్ష సమావేశం.",
    body: [
      "రాష్ట్ర అధ్యక్షులు బూరుగుల వెంకటేశ్వర్లు జిల్లాల వారీగా విద్యార్థి సంక్షేమం, న్యాయ సహాయం మరియు ఫిర్యాదుల పరిష్కార వేగాన్ని సమీక్షించారు.",
    ],
    author: "తెలంగాణ రాష్ట్ర కార్యాలయం",
    region: "telangana",
  },
  {
    id: "n6",
    slug: "greater-hyderabad-helpdesk-expansion",
    title: "గ్రేటర్ హైదరాబాద్ అధ్యక్షులు భైండ్ల శ్రీనివాస్ ఆధ్వర్యంలో డివిజన్ సేవా కేంద్రాలు",
    category: "తాజా సంఘటనలు",
    categoryColor: "red",
    date: "నవంబర్ 29, 2026",
    image: SITE_ASSETS.chennaiah,
    excerpt:
      "హైదరాబాద్ నగరంలోని కుటుంబాలకు వైద్య, విద్యా ప్రవేశాలు మరియు ప్రజా సేవలు అందించేందుకు ప్రత్యేక కేంద్రాలు.",
    body: [
      "అంబర్‌పేట, సికింద్రాబాద్, ఖైరతాబాద్, బంజారా హిల్స్ ప్రాంతాలలో తక్షణ ప్రజా సహాయ కేంద్రాలు ప్రారంభించబడ్డాయి.",
    ],
    author: "హైదరాబాద్ డెస్క్",
    region: "telangana",
  },
  {
    id: "n7",
    slug: "employee-association-welfare-charter",
    title: "జాతీయ ఉద్యోగుల సంఘం అధ్యక్షులు పి. కోటేశ్వర రావు సంక్షేమ నివేదిక",
    category: "అత్యధికంగా వీక్షించినవి",
    categoryColor: "green",
    date: "నవంబర్ 26, 2026",
    image: SITE_ASSETS.venkateswarlu,
    excerpt:
      "ప్రభుత్వ మరియు ప్రభుత్వ రంగ ఉద్యోగుల పదోన్నతులు, బ్యాక్‌లాగ్ పోస్టుల భర్తీ మరియు ఉద్యోగ గౌరవ పరిరక్షణపై ప్రత్యేక నివేదిక.",
    body: [
      "ఉద్యోగుల సర్వీసు నిబంధనలు, ప్రమోషన్ రోస్టర్ న్యాయం మరియు ఉద్యోగ సంఘాల సమస్యలపై జాతీయ స్థాయి వినతిపత్రాన్ని సమర్పించారు.",
    ],
    author: "ఉద్యోగుల విభాగం",
    region: "central",
  },
  {
    id: "n8",
    slug: "pv-rao-founder-legacy-remembrance",
    title: "మాల మహానాడు వ్యవస్థాపకులు పి.వి. రావు స్మృత్యంజలి — ఆత్మగౌరవ ఉద్యమ ప్రస్థానం",
    category: "అత్యధికంగా వీక్షించినవి",
    categoryColor: "green",
    date: "నవంబర్ 22, 2026",
    image: SITE_ASSETS.pvRao,
    excerpt:
      "1997లో రిజి. 2377/1997 ద్వారా లక్షలాది కుటుంబాలను న్యాయం మరియు ఐక్యత వేదికపై నిలిపిన స్ఫూర్తిదాత సేవల స్మరణ.",
    body: [
      "శాంతియుత ప్రజాస్వామ్య పోరాటం, దళిత ఐక్యత మరియు రాజ్యాంగబద్ధమైన హక్కుల సాధనలో పి.వి. రావు గారి ఆశయాలను నేటికీ కొనసాగిస్తున్నాం.",
    ],
    author: "సంపాదకీయ విభాగం",
    region: "central",
  },
  {
    id: "n9",
    slug: "telangana-mandal-units-strengthened",
    title: "తెలంగాణ మండల, గ్రామ కమిటీల బలోపేతం — విద్య మరియు న్యాయ అవగాహన కార్యక్రమాలు",
    category: "తెలంగాణ",
    categoryColor: "green",
    date: "నవంబర్ 20, 2026",
    image: SITE_ASSETS.gathering1,
    excerpt:
      "కరీంనగర్, ఖమ్మం, నల్గొండ, ఆదిలాబాద్ మరియు కొమురం భీమ్ ఆసిఫాబాద్ జిల్లాలలో విస్తృత స్థాయి సభ్యత్వ మరియు సంక్షేమ శిబిరాలు.",
    body: [
      "గ్రామ బూత్ కోఆర్డినేటర్లు మరియు మండల అధ్యక్షులు ఇంటింటికీ వెళ్లి విద్యార్థుల స్కాలర్‌షిప్‌లు మరియు ప్రజా ఫిర్యాదులను నమోదు చేస్తున్నారు.",
    ],
    author: "తెలంగాణ డెస్క్",
    region: "telangana",
  },
  {
    id: "n10",
    slug: "andhra-pradesh-coastal-unity-meet",
    title: "ఆంధ్రప్రదేశ్ ఐక్యతా సదస్సు — సమాన అవకాశాలు మరియు దళిత ఐక్యతపై తీర్మానాలు",
    category: "ఆంధ్రప్రదేశ్",
    categoryColor: "red",
    date: "నవంబర్ 18, 2026",
    image: SITE_ASSETS.gathering2,
    excerpt:
      "విజయవాడ మరియు కోస్తా, రాయలసీమ జిల్లాల ప్రతినిధులు గురుకుల పాఠశాలలు, విశ్వవిద్యాలయ ఫెలోషిప్‌ల బలోపేతానికి పిలుపు.",
    body: [
      "దళిత ఉపకులాల మధ్య సద్భావన, నాణ్యమైన విద్య మరియు యువత నైపుణ్యాభివృద్ధికి ఆంధ్రప్రదేశ్ సదస్సులో ఏకగ్రీవ తీర్మానాలు ఆమోదించబడ్డాయి.",
    ],
    author: "ఆంధ్రప్రదేశ్ డెస్క్",
    featured: true,
    region: "andhra_pradesh",
  },
  {
    id: "n11",
    slug: "student-youth-empowerment-forum",
    title: "యువజన, విద్యార్థి విభాగాల ఆధ్వర్యంలో పోటీ పరీక్షలు & కెరీర్ గైడెన్స్ సదస్సులు",
    category: "యువత & విద్య",
    categoryColor: "blue",
    date: "నవంబర్ 15, 2026",
    image: SITE_ASSETS.ranjithKumar,
    excerpt:
      "GATE, ఇంజనీరింగ్ ప్రవేశాలు, UPSC సివిల్ సర్వీసెస్ మరియు ప్రభుత్వ ఉద్యోగ పరీక్షలపై 1,200 మందికి పైగా విద్యార్థులకు శిక్షణ.",
    body: [
      "అధ్యాపకులు మరియు JNTUH పరిశోధకుల మార్గదర్శకత్వంలో గ్రామీణ విద్యార్థులకు ఉచిత స్టడీ మెటీరియల్ మరియు మెంటార్‌షిప్ అందించబడింది.",
    ],
    author: "విద్యార్థి విభాగం",
    region: "central",
  },
  {
    id: "n12",
    slug: "healthcare-and-blood-donation-camp",
    title: "హైదరాబాద్ మరియు తెలంగాణ జిల్లాలలో ఉచిత వైద్య శిబిరం మరియు రక్తదాన కార్యక్రమం",
    category: "ఆరోగ్యం & సంక్షేమం",
    categoryColor: "gold",
    date: "నవంబర్ 10, 2026",
    image: SITE_ASSETS.gathering1,
    excerpt:
      "400కు పైగా కుటుంబాలకు ఉచిత ఆరోగ్య పరీక్షలు, హెల్త్ కార్డులు మరియు అత్యవసర రక్తదాతల డిజిటల్ డైరెక్టరీ సేవలు.",
    body: [
      "సభ్యత్వ నమోదు సమయంలో సేకరించిన బ్లడ్ గ్రూప్ వివరాల ఆధారంగా అత్యవసర వైద్య సహాయ నెట్‌వర్క్‌ను బలోపేతం చేయడం జరిగింది.",
    ],
    author: "ఆరోగ్య & సంక్షేమ విభాగం",
    region: "telangana",
  },
  {
    id: "n13",
    slug: "andhra-pradesh-vidyadharana-scholarship-drive",
    title: "ఆంధ్రప్రదేశ్‌లో విదేశీ విద్యాధరణ, ఫీజు రీయింబర్స్‌మెంట్ & గురుకుల సహాయ శిబిరాలు",
    category: "ఆంధ్రప్రదేశ్",
    categoryColor: "blue",
    date: "డిసెంబర్ 6, 2026",
    image: SITE_ASSETS.ranjithKumar,
    excerpt:
      "విశాఖపట్నం, తూర్పు గోదావరి మరియు గుంటూరు జిల్లాల విద్యార్థులకు విదేశీ విద్యా స్కాలర్‌షిప్‌లు మరియు హాస్టల్ ప్రవేశ మార్గదర్శకత్వం.",
    body: [
      "ఆంధ్రప్రదేశ్ మాల మహానాడు విద్యా విభాగం ఆధ్వర్యంలో SC పోస్ట్-మెట్రిక్ ఫీజు రీయింబర్స్‌మెంట్ మరియు అంబేద్కర్ విదేశీ విద్యాధరణ దరఖాస్తుల నమోదు శిబిరాలు నిర్వహించబడ్డాయి.",
    ],
    author: "ఆంధ్రప్రదేశ్ విద్యా విభాగం",
    featured: true,
    region: "andhra_pradesh",
  },
  {
    id: "n14",
    slug: "rayalaseema-tirupati-sc-corporation-helpdesk",
    title: "రాయలసీమ & తిరుపతి జిల్లాలలో SC కార్పొరేషన్ స్వయం ఉపాధి రుణాలు & న్యాయ సహాయ శిబిరాలు",
    category: "ఆంధ్రప్రదేశ్",
    categoryColor: "green",
    date: "డిసెంబర్ 1, 2026",
    image: SITE_ASSETS.gathering2,
    excerpt:
      "తిరుపతి, కర్నూలు మరియు నెల్లూరు జిల్లాలలో యువతకు రాయితీ రుణాలు, భూ హక్కుల పరిరక్షణ మరియు ప్రజా సేవా కేంద్రాలు.",
    body: [
      "AP SC కార్పొరేషన్ సబ్సిడీ పథకాలు, SC/ST అట్రాసిటీ చట్టం అమలు మరియు స్థానిక ఫిర్యాదుల పరిష్కారం కోసం ప్రత్యేక న్యాయ సహాయ కేంద్రాలు ప్రారంభించబడ్డాయి.",
    ],
    author: "రాయలసీమ & తిరుపతి డెస్క్",
    featured: true,
    region: "andhra_pradesh",
  },
  {
    id: "n15",
    slug: "vijayawada-coastal-executive-review",
    title: "విజయవాడలో ఆంధ్రప్రదేశ్ 26 జిల్లాల సమన్వయ & సభ్యత్వ విస్తరణ సమావేశం",
    category: "తాజా సంఘటనలు",
    categoryColor: "red",
    date: "నవంబర్ 27, 2026",
    image: SITE_ASSETS.gathering1,
    excerpt:
      "ఎన్టీఆర్ (విజయవాడ), కాకినాడ, గుంటూరు మరియు విశాఖపట్నం జిల్లాల కమిటీల ఆధ్వర్యంలో 2026–28 డిజిటల్ ఐడీ నమోదు లక్ష్యాలు.",
    body: [
      "ఆంధ్రప్రదేశ్ రాష్ట్ర వ్యాప్తంగా ప్రతి మండలంలో మహిళా, విద్యార్థి మరియు ఉద్యోగ విభాగాల బలోపేతానికి సమగ్ర కార్యాచరణ రూపొందించారు.",
    ],
    author: "విజయవాడ డెస్క్",
    region: "andhra_pradesh",
  },
  {
    id: "n16",
    slug: "central-sc-schemes-backlog-drive",
    title: "కేంద్ర ప్రభుత్వ SC స్కాలర్‌షిప్‌లు, స్టాండ్-అప్ ఇండియా & బ్యాక్‌లాగ్ ఉద్యోగ భర్తీపై జాతీయ కార్యాచరణ",
    category: "కేంద్ర & జాతీయం",
    categoryColor: "blue",
    date: "డిసెంబర్ 8, 2026",
    image: SITE_ASSETS.gathering1,
    excerpt:
      "కేంద్ర సామాజిక న్యాయ శాఖ పథకాలు, జాతీయ SC ఫెలోషిప్‌లు మరియు PSU బ్యాక్‌లాగ్ పోస్టుల పర్యవేక్షణపై జాతీయ కమిటీ సమీక్ష.",
    body: [
      "అన్ని రాష్ట్రాలలోని విద్యార్థులు మరియు యువ పారిశ్రామికవేత్తలు కేంద్ర ప్రభుత్వ స్కాలర్‌షిప్‌లు, స్టాండ్-అప్ ఇండియా మరియు హాస్టల్ పథకాలను సద్వినియోగం చేసుకునేలా జాతీయ సహాయ వేదిక పనిచేస్తోంది.",
    ],
    author: "కేంద్ర సమన్వయ కమిటీ",
    featured: true,
    region: "central",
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
      "ఆంధ్రప్రదేశ్ మరియు తెలంగాణ వ్యాప్తంగా మాల సమాజ అభ్యున్నతి, రాజ్యాంగ హక్కుల రక్షణ మరియు అంబేద్కర్ సామాజిక న్యాయం కోసం పోరాడుతున్న జాతీయ నాయకులు.",
    cardSummary:
      "సమాజ అభివృద్ధి కోసం బలమైన దార్శనికతతో జాతీయ సంస్థను ముందుండి నడిపిస్తున్నారు.",
    location: "బంజారా హిల్స్, హైదరాబాద్",
    phone: "+91 63039 77720",
    email: "info@malamahanadu.org",
    modalSections: [
      {
        heading: "నాయకత్వం & బాధ్యత",
        paragraphs: [
          "జి. చెన్నయ్య గారు ఆంధ్రప్రదేశ్ మరియు తెలంగాణ రాష్ట్రాలలోని మాల (ఎస్సీ) సమాజ సంక్షేమం, హక్కులు మరియు అభ్యున్నతి కోసం అంకితమైన ప్రముఖ సంస్థ 'మాల మహానాడు' జాతీయ అధ్యక్షులుగా సేవలందిస్తున్నారు. అంబేద్కరిస్ట్ సామాజిక న్యాయ పట్ల ఆయన నిబద్ధత సర్వత్రా ప్రశంసలు పొందింది.",
        ],
      },
      {
        heading: "ప్రజా సేవ & ఉద్యమ కార్యక్రమాలు",
        intro: "రాష్ట్ర స్థాయి ఉద్యమాలు మరియు ఎస్సీ సమాజ హక్కుల సాధనలో చెన్నయ్య గారి ప్రధాన కృషి:",
        bullets: [
          "ఎస్సీ/ఎస్టీ రిజర్వేషన్లు మరియు రాజ్యాంగ రక్షణల పరిరక్షణ.",
          "ప్రభుత్వ సంక్షేమ పథకాల న్యాయమైన మరియు పారదర్శక అమలు కోసం పోరాటం.",
          "అణగారిన వర్గాల విద్య మరియు ఆర్థిక సాధికారతను ప్రోత్సహించడం.",
          "యువత, సమాజ నాయకులు మరియు జిల్లా కమిటీలను సంఘటితం చేయడం.",
          "రెండు రాష్ట్రాలలో అవగాహన సదస్సులు మరియు ఐక్యతా పాదయాత్రలు నిర్వహించడం.",
        ],
      },
      {
        heading: "ప్రజా వైఖరి & ప్రధాన డిమాండ్లు",
        intro: "ఆయన నిరంతరం వినిపించే ప్రధాన అంశాలు:",
        bullets: [
          "ఎస్సీ హక్కులను నీరుగార్చే ఏ ప్రయత్నాన్నైనా రాజకీయ పార్టీలు విరమించుకోవాలని హెచ్చరిక.",
          "పేద మరియు బడుగు వర్గాల విద్యార్థులకు ఉపయోగపడే విద్యా సంస్కరణలకు మద్దతు.",
          "లబ్ధిదారుల పథకాల అమలులో పూర్తి పారదర్శకత.",
          "రాజకీయ మరియు పరిపాలనా రంగాలలో మాల సమాజానికి తగిన ప్రాతినిధ్యం.",
        ],
        closing:
          "ఆయన ప్రసంగాలన్నీ సమానత్వం, మానవ గౌరవం, రాజ్యాంగ హక్కులు మరియు డా. బి.ఆర్. అంబేద్కర్ ఆశయాలను ప్రతిబింబిస్తాయి.",
      },
      {
        heading: "మీడియా & ప్రజా సంబంధాలు",
        paragraphs: [
          "వార్తా మాధ్యమాలు, విలేకరుల సమావేశాలు, బహిరంగ సభలు మరియు సమాజ కార్యక్రమాలలో చెన్నయ్య గారు చురుకుగా పాల్గొంటూ ప్రజల సమస్యలను ప్రభుత్వం దృష్టికి తీసుకువెళ్తున్నారు.",
        ],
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
    ],
  },
  {
    id: "bhaindla-srinivas",
    name: "భైండ్ల శ్రీనివాస్",
    role: "గ్రేటర్ హైదరాబాద్ అధ్యక్షులు – మాల మహానాడు",
    shortRole: "గ్రేటర్ హైదరాబాద్ అధ్యక్షులు",
    image: SITE_ASSETS.chennaiah,
    snippet:
      "హైదరాబాద్ నగర ప్రాంతీయ సేవా కార్యక్రమాలు, డివిజన్ స్థాయి ప్రజా సమస్యల పరిష్కారం మరియు బంజారా హిల్స్ కేంద్రంగా ఐక్యతను నడిపిస్తున్నారు.",
    cardSummary:
      "హైదరాబాద్ ప్రాంతీయ ప్రజా సేవ మరియు అభివృద్ధి కార్యక్రమాలకు నాయకత్వం.",
    location: "బంజారా హిల్స్, హైదరాబాద్",
    phone: "9876543210",
    email: "hyderabad@malamahanadu.org",
    modalSections: [
      {
        heading: "బాల్యం & విద్యాభ్యాసం",
        paragraphs: [
          "డిసెంబర్ 12, 1981 న హైదరాబాద్‌లో జన్మించిన భైండ్ల శ్రీనివాస్ గారు బి.ఏ. పట్టభద్రులు. కష్టాల నుండి ఎదిగి ఎస్సీ మాల సమాజ ఆత్మగౌరవం మరియు న్యాయం కోసం అంకితమయ్యారు.",
        ],
      },
      {
        heading: "నాయకత్వ ప్రస్థానం",
        paragraphs: [
          "డివిజన్ అధ్యక్షులుగా, గ్రేటర్ హైదరాబాద్ ఉపాధ్యక్షులుగా సేవలందించి ప్రస్తుతం గ్రేటర్ హైదరాబాద్ మాల మహానాడు అధ్యక్షులుగా వేలాది కుటుంబాల హక్కుల కోసం పనిచేస్తున్నారు.",
        ],
      },
      {
        heading: "సమాజ సేవ & ఆశయం",
        paragraphs: [
          "బంజారా హిల్స్ నివాసి అయిన శ్రీనివాస్ గారు (O+Ve బ్లడ్ గ్రూప్) అన్యాయానికి గురైన వారికి భరోసాగా, మాల ఆత్మగౌరవ ప్రతీకగా సేవలందిస్తున్నారు.",
        ],
      },
    ],
  },
  {
    id: "p-koteswara-rao",
    name: "పి. కోటేశ్వర రావు",
    role: "జాతీయ ఉద్యోగుల సంఘం అధ్యక్షులు – మాల మహానాడు",
    shortRole: "ఉద్యోగుల సంఘం అధ్యక్షులు",
    image: SITE_ASSETS.venkateswarlu,
    snippet:
      "జాతీయ స్థాయిలో ప్రభుత్వ మరియు ప్రైవేట్ రంగ ఉద్యోగుల సర్వీసు హక్కులు, పదోన్నతి సమానత్వం మరియు సంక్షేమం కోసం కృషి చేస్తున్నారు.",
    cardSummary:
      "జాతీయ స్థాయిలో ఉద్యోగుల హక్కులు మరియు సంక్షేమం కోసం ప్రాతినిధ్యం.",
    location: "హైదరాబాద్ & న్యూఢిల్లీ సమన్వయం",
    phone: "+91 63039 77720",
    email: "info@malamahanadu.org",
    modalSections: [
      {
        heading: "ఉద్యోగుల హక్కుల పరిరక్షణ",
        paragraphs: [
          "పి. కోటేశ్వర రావు గారు కేంద్ర, రాష్ట్ర ప్రభుత్వ, బ్యాంకింగ్, రైల్వే మరియు ప్రభుత్వ రంగ సంస్థల ఉద్యోగులను మాల మహానాడు జాతీయ ఉద్యోగుల సంఘం వేదికపై సంఘటితం చేస్తున్నారు.",
        ],
      },
      {
        heading: "ప్రధాన కార్యక్రమాలు",
        bullets: [
          "నియామకాలు మరియు పదోన్నతులలో రాజ్యాంగబద్ధమైన రిజర్వేషన్ రోస్టర్ రక్షణ.",
          "ఉద్యోగ సభ్యులకు సర్వీసు నిబంధనలు మరియు న్యాయ సలహాలు.",
          "ఉద్యోగ విభాగాల ద్వారా గ్రామీణ విద్యార్థులకు స్కాలర్‌షిప్ ప్రోత్సాహం.",
        ],
      },
    ],
  },
];

export const DISTRICT_PRESIDENTS: DistrictPresident[] = [
  { id: "dp-1", name: "భైండ్ల శ్రీనివాస్", role: "జిల్లా అధ్యక్షులు", district: "హైదరాబాద్", location: "హైదరాబాద్ జిల్లా, తెలంగాణ", phone: "9876543210", email: "hyderabad@malamahanadu.org", region: "telangana" },
  { id: "dp-2", name: "మోహన్ రెడ్డి", role: "జిల్లా అధ్యక్షులు", district: "రంగారెడ్డి", location: "రంగారెడ్డి జిల్లా, తెలంగాణ", phone: "9876543211", email: "rangareddy@malamahanadu.org", region: "telangana" },
  { id: "dp-3", name: "రాజేష్ కుమార్", role: "జిల్లా అధ్యక్షులు", district: "కరీంనగర్", location: "కరీంనగర్ జిల్లా, తెలంగాణ", phone: "9876543212", email: "karimnagar@malamahanadu.org", region: "telangana" },
  { id: "dp-4", name: "శ్రీధర్ రెడ్డి", role: "జిల్లా అధ్యక్షులు", district: "ఖమ్మం", location: "ఖమ్మం జిల్లా, తెలంగాణ", phone: "9876543213", email: "khammam@malamahanadu.org", region: "telangana" },
  { id: "dp-5", name: "వెంకటయ్య", role: "జిల్లా అధ్యక్షులు", district: "నల్గొండ", location: "నల్గొండ జిల్లా, తెలంగాణ", phone: "9876543214", email: "nalgonda@malamahanadu.org", region: "telangana" },
  { id: "dp-6", name: "మహేష్ కుమార్", role: "జిల్లా అధ్యక్షులు", district: "మెదక్", location: "మెదక్ జిల్లా, తెలంగాణ", phone: "9876543215", email: "medak@malamahanadu.org", region: "telangana" },
  { id: "dp-7", name: "రవీందర్ రెడ్డి", role: "జిల్లా అధ్యక్షులు", district: "నిజామాబాద్", location: "నిజామాబాద్ జిల్లా, తెలంగాణ", phone: "9876543216", email: "nizamabad@malamahanadu.org", region: "telangana" },
  { id: "dp-8", name: "శ్రీనివాసులు", role: "జిల్లా అధ్యక్షులు", district: "ఆదిలాబాద్", location: "ఆదిలాబాద్ జిల్లా, తెలంగాణ", phone: "9876543217", email: "adilabad@malamahanadu.org", region: "telangana" },
  { id: "dp-9", name: "ప్రకాష్ రెడ్డి", role: "జిల్లా అధ్యక్షులు", district: "వరంగల్", location: "వరంగల్ జిల్లా, తెలంగాణ", phone: "9876543218", email: "warangal@malamahanadu.org", region: "telangana" },
  { id: "dp-10", name: "కృష్ణ రెడ్డి", role: "జిల్లా అధ్యక్షులు", district: "మహబూబ్‌నగర్", location: "మహబూబ్‌నగర్ జిల్లా, తెలంగాణ", phone: "9876543219", email: "mahabubnagar@malamahanadu.org", region: "telangana" },
  { id: "dp-11", name: "అంజయ్య", role: "జిల్లా అధ్యక్షులు", district: "సిద్దిపేట", location: "సిద్దిపేట జిల్లా, తెలంగాణ", phone: "9876543220", email: "siddipet@malamahanadu.org", region: "telangana" },
  { id: "dp-12", name: "నరసింహ రెడ్డి", role: "జిల్లా అధ్యక్షులు", district: "జగిత్యాల", location: "జగిత్యాల జిల్లా, తెలంగాణ", phone: "9876543221", email: "jagtial@malamahanadu.org", region: "telangana" },
  { id: "dp-13", name: "మధు కుమార్", role: "జిల్లా అధ్యక్షులు", district: "పెద్దపల్లి", location: "పెద్దపల్లి జిల్లా, తెలంగాణ", phone: "9876543222", email: "peddapalli@malamahanadu.org", region: "telangana" },
  { id: "dp-14", name: "భాస్కర్ రెడ్డి", role: "జిల్లా అధ్యక్షులు", district: "జయశంకర్", location: "జయశంకర్ జిల్లా, తెలంగాణ", phone: "9876543223", email: "jayashankar@malamahanadu.org", region: "telangana" },
  { id: "dp-15", name: "రమేష్ రెడ్డి", role: "జిల్లా అధ్యక్షులు", district: "సూర్యాపేట", location: "సూర్యాపేట జిల్లా, తెలంగాణ", phone: "9876543224", email: "suryapet@malamahanadu.org", region: "telangana" },
  { id: "dp-16", name: "సుదర్శన్ రెడ్డి", role: "జిల్లా అధ్యక్షులు", district: "కామారెడ్డి", location: "కామారెడ్డి జిల్లా, తెలంగాణ", phone: "9876543225", email: "kamareddy@malamahanadu.org", region: "telangana" },
  { id: "dp-17", name: "కొల్లూరు రాంబాబు", role: "జిల్లా అధ్యక్షులు", district: "విశాఖపట్నం", location: "విశాఖపట్నం జిల్లా, ఆంధ్రప్రదేశ్", phone: "9876543231", email: "visakhapatnam@malamahanadu.org", region: "andhra_pradesh" },
  { id: "dp-18", name: "ఎం. నాగరాజు", role: "జిల్లా అధ్యక్షులు", district: "ఎన్టీఆర్ (విజయవాడ)", location: "ఎన్టీఆర్ జిల్లా, ఆంధ్రప్రదేశ్", phone: "9876543232", email: "vijayawada@malamahanadu.org", region: "andhra_pradesh" },
  { id: "dp-19", name: "కె. సురేష్ బాబు", role: "జిల్లా అధ్యక్షులు", district: "గుంటూరు", location: "గుంటూరు జిల్లా, ఆంధ్రప్రదేశ్", phone: "9876543233", email: "guntur@malamahanadu.org", region: "andhra_pradesh" },
  { id: "dp-20", name: "పి. మురళీధర్", role: "జిల్లా అధ్యక్షులు", district: "తిరుపతి", location: "తిరుపతి జిల్లా, ఆంధ్రప్రదేశ్", phone: "9876543234", email: "tirupati@malamahanadu.org", region: "andhra_pradesh" },
  { id: "dp-21", name: "వి. ప్రసాద్", role: "జిల్లా అధ్యక్షులు", district: "కర్నూలు", location: "కర్నూలు జిల్లా, ఆంధ్రప్రదేశ్", phone: "9876543235", email: "kurnool@malamahanadu.org", region: "andhra_pradesh" },
  { id: "dp-22", name: "ఎస్. సత్యనారాయణ", role: "జిల్లా అధ్యక్షులు", district: "తూర్పు గోదావరి", location: "తూర్పు గోదావరి జిల్లా, ఆంధ్రప్రదేశ్", phone: "9876543236", email: "eastgodavari@malamahanadu.org", region: "andhra_pradesh" },
  { id: "dp-23", name: "జి. రవి కుమార్", role: "జిల్లా అధ్యక్షులు", district: "కాకినాడ", location: "కాకినాడ జిల్లా, ఆంధ్రప్రదేశ్", phone: "9876543237", email: "kakinada@malamahanadu.org", region: "andhra_pradesh" },
  { id: "dp-24", name: "టి. నరసింహులు", role: "జిల్లా అధ్యక్షులు", district: "నెల్లూరు", location: "నెల్లూరు జిల్లా, ఆంధ్రప్రదేశ్", phone: "9876543238", email: "nellore@malamahanadu.org", region: "andhra_pradesh" },
];

export const REGIONAL_INITIATIVES: RegionalInitiativeItem[] = [
  {
    id: "ini-c1",
    region: "central",
    category: "program",
    title: "జాతీయ డిజిటల్ సభ్యత్వ & క్యూఆర్ ఐడీ కార్యక్రమం (2026–2028)",
    subtitle: "కేంద్ర సభ్యత్వ నమోదు",
    description: "అన్ని రాష్ట్రాలలోని మాల సమాజ కుటుంబాలను ఒకే డిజిటల్ వేదికపై అనుసంధానించి క్యూఆర్ ధృవీకరణ ఐడీ కార్డులు జారీ చేసే జాతీయ కార్యక్రమం.",
    locationOrScope: "జాతీయం • అన్ని రాష్ట్రాలు",
    scheduleOrBenefit: "నిరంతర నమోదు • చెల్లుబాటు 31-12-2026",
    href: "/membership",
    ctaLabel: "సభ్యత్వంలో చేరండి",
  },
  {
    id: "ini-c2",
    region: "central",
    category: "event",
    title: "జాతీయ రాజ్యాంగ రక్షణ & అంబేద్కర్ ఆశయ మహాసభ",
    subtitle: "జాతీయ సమ్మేళనం",
    description: "ఎస్సీ రిజర్వేషన్ రక్షణ, అట్రాసిటీ చట్టం కఠిన అమలు మరియు బ్యాక్‌లాగ్ ఉద్యోగ భర్తీపై జాతీయ అధ్యక్షులు జి. చెన్నయ్య నేతృత్వంలో మహాసభ.",
    locationOrScope: "న్యూఢిల్లీ & హైదరాబాద్",
    scheduleOrBenefit: "డిసెంబర్ 2026 • జాతీయ వేదిక",
    href: "/key-persons",
    ctaLabel: "జాతీయ నాయకత్వం",
  },
  {
    id: "ini-c3",
    region: "central",
    category: "scheme",
    title: "కేంద్ర ఎస్సీ పోస్ట్-మెట్రిక్ స్కాలర్‌షిప్ & జాతీయ ఫెలోషిప్",
    subtitle: "కేంద్ర సంక్షేమ పథకం",
    description: "ఎన్ఎస్‌పి (NSP) పోర్టల్ ద్వారా కళాశాల, విశ్వవిద్యాలయ ట్యూషన్ ఫీజు మినహాయింపు, M.Phil/Ph.D ఫెలోషిప్ మరియు హాస్టల్ సహాయ పథకాల మార్గదర్శనం.",
    locationOrScope: "కేంద్ర సామాజిక న్యాయ శాఖ",
    scheduleOrBenefit: "100% ట్యూషన్ & ఉపకార వేతన సహాయం",
    href: "/complaints",
    ctaLabel: "సహాయం పొందండి",
  },
  {
    id: "ini-c4",
    region: "central",
    category: "scheme",
    title: "స్టాండ్-అప్ ఇండియా & జాతీయ SC ఎంటర్‌ప్రైజ్ రుణ సహాయం",
    subtitle: "కేంద్ర ఆర్థిక సాధికారత",
    description: "ఎస్సీ యువ పారిశ్రామికవేత్తలు మరియు మహిళలకు ₹10 లక్షల నుండి ₹1 కోటి వరకు గ్రీన్‌ఫీల్డ్ వ్యాపార రుణాలపై ప్రాజెక్ట్ మార్గదర్శకత్వం.",
    locationOrScope: "అన్ని రాష్ట్రాల బ్యాంకు శాఖలు",
    scheduleOrBenefit: "₹10L – ₹1Cr బ్యాంకు రుణ మార్గదర్శనం",
    href: "/about",
    ctaLabel: "వివరాలు తెలుసుకోండి",
  },
  {
    id: "ini-t1",
    region: "telangana",
    category: "program",
    title: "తెలంగాణ 33 జిల్లాల మండల & గ్రామ సేవా కమిటీలు",
    subtitle: "రాష్ట్ర సంస్థాగత కార్యక్రమం",
    description: "రాష్ట్ర అధ్యక్షులు బూరుగుల వెంకటేశ్వర్లు పర్యవేక్షణలో ప్రతి మండలం, గ్రామంలో విద్యార్థి మరియు ప్రజా సహాయ కేంద్రాలు.",
    locationOrScope: "33 జిల్లాలు, తెలంగాణ",
    scheduleOrBenefit: "క్షేత్రస్థాయి నిరంతర సేవ",
    href: "/district-persons",
    ctaLabel: "జిల్లా అధ్యక్షులను కలవండి",
  },
  {
    id: "ini-t2",
    region: "telangana",
    category: "program",
    title: "JNTUH గ్రామీణ ఐటీ, GATE & కెరీర్ మెంటార్‌షిప్ శిబిరాలు",
    subtitle: "తెలంగాణ యువత కార్యక్రమం",
    description: "డా. మంద రంజిత్ కుమార్ మార్గదర్శకత్వంలో తెలంగాణ గ్రామీణ విద్యార్థులకు ఇంజనీరింగ్, GATE మరియు పరిశోధనా రంగాలలో ఉచిత శిక్షణ.",
    locationOrScope: "హైదరాబాద్, ఖమ్మం, వరంగల్",
    scheduleOrBenefit: "ఉచిత స్టడీ మెటీరియల్ & మెంటార్‌షిప్",
    href: "/key-persons",
    ctaLabel: "వివరాలకు చూడండి",
  },
  {
    id: "ini-t3",
    region: "telangana",
    category: "event",
    title: "తెలంగాణ దళిత ఐక్యతా పాదయాత్ర & రవీంద్రభారతి సదస్సు",
    subtitle: "రాష్ట్ర స్థాయి సభ",
    description: "గ్రేటర్ హైదరాబాద్ మరియు తెలంగాణ జిల్లాల సమన్వయకర్తలతో రాజ్యాంగ హక్కులు మరియు ఉపాధి సమస్యలపై రాష్ట్ర ఐక్యతా సదస్సు.",
    locationOrScope: "హైదరాబాద్ & కరీంనగర్",
    scheduleOrBenefit: "డిసెంబర్ 2026 • బహిరంగ సభ",
    href: "/gallery",
    ctaLabel: "సభల ఫోటోలు చూడండి",
  },
  {
    id: "ini-t4",
    region: "telangana",
    category: "scheme",
    title: "తెలంగాణ అంబేద్కర్ విదేశీ విద్యా నిధి, గురుకులం & T-PRIDE పథకాలు",
    subtitle: "తెలంగాణ సంక్షేమ పథకం",
    description: "TS-ePASS స్కాలర్‌షిప్‌లు, ₹20 లక్షల విదేశీ విద్యా నిధి, ఇందిరమ్మ ఇళ్ల పథకం మరియు T-PRIDE SC పారిశ్రామిక రాయితీలపై దరఖాస్తు సహాయం.",
    locationOrScope: "తెలంగాణ రాష్ట్ర పోర్టల్స్",
    scheduleOrBenefit: "విద్య, నివాసం & పరిశ్రమ రాయితీలు",
    href: "/complaints",
    ctaLabel: "ఫిర్యాదు / సహాయ డెస్క్",
  },
  {
    id: "ini-a1",
    region: "andhra_pradesh",
    category: "program",
    title: "ఆంధ్రప్రదేశ్ కోస్తా & రాయలసీమ జిల్లాల ప్రజా సహాయ కేంద్రాలు",
    subtitle: "ఆంధ్రప్రదేశ్ సేవా కార్యక్రమం",
    description: "విశాఖపట్నం, విజయవాడ, గుంటూరు, తిరుపతి మరియు కర్నూలు కేంద్రాలలో స్థానిక కుటుంబాలకు విద్యా, న్యాయ మరియు పౌర సేవా సహాయం.",
    locationOrScope: "కోస్తా & రాయలసీమ జిల్లాలు, AP",
    scheduleOrBenefit: "నిరంతర జిల్లా సహాయ కేంద్రాలు",
    href: "/district-persons",
    ctaLabel: "AP జిల్లా నాయకులు",
  },
  {
    id: "ini-a2",
    region: "andhra_pradesh",
    category: "event",
    title: "విజయవాడ కోస్తా ఆంధ్ర ఐక్యతా సదస్సు & తిరుపతి యువజన సమ్మేళనం",
    subtitle: "ఆంధ్రప్రదేశ్ రాష్ట్ర సభ",
    description: "గురుకుల విద్యా బలోపేతం, విశ్వవిద్యాలయ ఫెలోషిప్‌లు మరియు దళిత ఐక్యతపై ఆంధ్రప్రదేశ్ ప్రతినిధుల ప్రాంతీయ సదస్సులు.",
    locationOrScope: "విజయవాడ, విశాఖపట్నం & తిరుపతి",
    scheduleOrBenefit: "నవంబర్–డిసెంబర్ 2026 • ప్రాంతీయ సదస్సు",
    href: "/gallery",
    ctaLabel: "కార్యక్రమాలు చూడండి",
  },
  {
    id: "ini-a3",
    region: "andhra_pradesh",
    category: "scheme",
    title: "AP అంబేద్కర్ విదేశీ విద్యాధరణ & పూర్తి ఫీజు రీయింబర్స్‌మెంట్ సహాయం",
    subtitle: "ఆంధ్రప్రదేశ్ విద్యా పథకం",
    description: "ఆంధ్రప్రదేశ్ విద్యార్థులకు విదేశీ ఉన్నత విద్య ఆర్థిక సహాయం, విద్యా దీవెన / వసతి దీవెన మరియు అంబేద్కర్ గురుకుల ప్రవేశ మార్గదర్శనం.",
    locationOrScope: "ఆంధ్రప్రదేశ్ సాంఘిక సంక్షేమ శాఖ",
    scheduleOrBenefit: "పూర్తి ఫీజు & విదేశీ స్కాలర్‌షిప్ సహాయం",
    href: "/membership",
    ctaLabel: "విద్యార్థి నమోదు",
  },
  {
    id: "ini-a4",
    region: "andhra_pradesh",
    category: "scheme",
    title: "AP SC కార్పొరేషన్ స్వయం ఉపాధి రాయితీ రుణాలు & గృహ నిర్మాణ సహాయం",
    subtitle: "ఆంధ్రప్రదేశ్ ఆర్థిక పథకం",
    description: "యువత, రైతులు మరియు మహిళా స్వయం సహాయక సంఘాలకు AP SC కార్పొరేషన్ రాయితీ రుణాలు, భూమి మరియు గృహ పథకాలలో పారదర్శక సహాయం.",
    locationOrScope: "ఆంధ్రప్రదేశ్ జిల్లాలన్నింటా",
    scheduleOrBenefit: "50% వరకు సబ్సిడీ రుణ మార్గదర్శనం",
    href: "/complaints",
    ctaLabel: "పథక సహాయం అడగండి",
  },
];

export const VISION_MISSION = {
  aboutHeading: "మాల సమాజ పరిచయం",
  aboutDescription:
    "మాల సమాజం ఆంధ్రప్రదేశ్ మరియు తెలంగాణ రాష్ట్రాలలో ప్రధానంగా నివసించే షెడ్యూల్డ్ కులాల (SC) వర్గాలలో ఒకటి. చారిత్రకంగా సామాజిక అసమానతలు మరియు ఆర్థిక వెనుకబాటుతనాన్ని ఎదుర్కొన్నప్పటికీ, కాలక్రమేణా విద్య, ప్రభుత్వ ఉద్యోగాలు, రాజకీయాలు మరియు వివిధ వృత్తిపరమైన రంగాలలో మాల సమాజం గణనీయమైన పురోగతి సాధించింది.",
  orgHeading: "మాల మహానాడు గురించి",
  orgDescription:
    "మాల మహానాడు మాల సమాజ సంక్షేమం మరియు సాధికారత కోసం అంకితమైన ప్రముఖ సామాజిక సంస్థ. సామాజిక న్యాయం, విద్య మరియు ఆర్థికాభివృద్ధిని ప్రోత్సహించే దార్శనికతతో స్థాపించబడిన మా సంస్థ, తెలంగాణ మరియు ఆంధ్రప్రదేశ్ వ్యాప్తంగా సమాజ సభ్యుల హక్కుల సాధనలో ముందుంది.",
  vision: {
    title: "లక్ష్యం (Vision)",
    description:
      "వివక్ష మరియు సామాజిక అడ్డంకులు లేకుండా మాల సమాజ సభ్యులందరూ తమ రాజ్యాంగ హక్కులను పూర్తిగా పొందుతూ ఆత్మగౌరవంతో జీవించే న్యాయమైన, సమానత్వ సమాజాన్ని నిర్మించడం.",
  },
  mission: {
    title: "ఆశయం (Mission)",
    description:
      "సమిష్టి కార్యాచరణ, ప్రజా చైతన్యం ద్వారా మాల సమాజాన్ని సంఘటితం చేస్తూ, ప్రతి సభ్యునికీ నాణ్యమైన విద్య, ఆర్థిక సాధికారత మరియు సామాజిక న్యాయం అందించడం.",
  },
};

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
    subtitle: "రాజ్యాంగ చైతన్యం నుండి మాల మహానాడు (రిజి. 2377/1997) స్థాపన వరకు",
    content: [
      "ఉమ్మడి ఆంధ్రప్రదేశ్ కాలంలో దళిత సమాజ హక్కుల సాధన కోసం 1997లో పి.వి. రావు గారి మార్గదర్శకత్వంలో మాల మహానాడు (రిజి. 2377/1997) ఆవిర్భవించింది.",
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

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "test-1",
    initial: "చె",
    name: "జి. చెన్నయ్య",
    role: "జాతీయ అధ్యక్షులు",
    rating: 5,
    quote:
      "మా బలం ఐక్యత మరియు సమిష్టి కార్యాచరణలోనే ఉంది. మాల సమాజంలోని ప్రతి ఒక్కరూ తమ పూర్తి సామర్థ్యాన్ని సాధించి దేశ ప్రగతిలో భాగస్వాములయ్యే భవిష్యత్తును నిర్మిస్తున్నాము.",
  },
  {
    id: "test-2",
    initial: "న",
    name: "నరేంద్ర",
    role: "సమాజ నాయకులు",
    rating: 5,
    quote:
      "విద్యయే సాధికారతకు నిజమైన తాళం చెవి. మన పిల్లలకు నాణ్యమైన విద్య మరియు ఉన్నత అవకాశాలు అందేలా మనం నిరంతరం కృషి చేయాలి.",
  },
  {
    id: "test-3",
    initial: "గో",
    name: "గోపాల్",
    role: "సామాజిక కార్యకర్త",
    rating: 5,
    quote:
      "సామాజిక న్యాయం మరియు సమానత్వం కేవలం ఆదర్శాలు మాత్రమే కాదు, అవి మనం ప్రతిరోజూ కాపాడుకోవాల్సిన రాజ్యాంగ హక్కులు.",
  },
];

export const INITIAL_POLL = {
  question: "2026–27 లో మాల మహానాడు ఏ కార్యక్రమానికి అత్యధిక ప్రాధాన్యత ఇవ్వాలి?",
  questionTe: "మీ అభిప్రాయం చెప్పండి — సమాజ భవిష్యత్తు కోసం ఓటు వేయండి",
  options: [
    { id: "edu", label: "గ్రామీణ విద్యార్థులకు స్కాలర్‌షిప్‌లు & కెరీర్ మార్గదర్శకత్వం", votes: 428 },
    { id: "rights", label: "ఎస్సీ రిజర్వేషన్ & న్యాయ సహాయ పరిరక్షణ శిబిరాలు", votes: 365 },
    { id: "jobs", label: "యువత నైపుణ్యాభివృద్ధి & ఉపాధి కల్పన కార్యక్రమాలు", votes: 294 },
  ] satisfies PollOption[],
};

export const INITIAL_GALLERY_ITEMS: GalleryMediaItem[] = [
  {
    id: "gal-1",
    title: "రాష్ట్రవ్యాప్త ఐక్యతా పాదయాత్ర — హైదరాబాద్",
    category: "సభలు",
    type: "image",
    src: SITE_ASSETS.gathering1,
    thumbnail: SITE_ASSETS.gathering1,
    date: "డిసెంబర్ 2026",
    description:
      "జై భీమ్ మరియు మాల మహానాడు జెండాలతో వేలాది మందితో కలిసి నడుస్తున్న జాతీయ మరియు రాష్ట్ర నాయకులు.",
  },
  {
    id: "gal-2",
    title: "డా. బి.ఆర్. అంబేద్కర్ విగ్రహానికి పూలమాలల నివాళి",
    category: "కార్యక్రమాలు",
    type: "image",
    src: SITE_ASSETS.gathering2,
    thumbnail: SITE_ASSETS.gathering2,
    date: "నవంబర్ 2026",
    description:
      "రాష్ట్ర ప్రధాన కార్యదర్శి డా. మంద రంజిత్ కుమార్ మరియు నాయకులు బాబాసాహెబ్ విగ్రహానికి పూలమాల వేస్తున్న దృశ్యం.",
  },
  {
    id: "gal-3",
    title: "జాతీయ అధ్యక్షులు జి. చెన్నయ్య",
    category: "నాయకత్వం",
    type: "image",
    src: SITE_ASSETS.chennaiah,
    thumbnail: SITE_ASSETS.chennaiah,
    date: "నవంబర్ 2026",
    description: "మాల మహానాడు జాతీయ అధ్యక్షులు జి. చెన్నయ్య అధికారిక చిత్రం.",
  },
  {
    id: "gal-4",
    title: "రాష్ట్ర ప్రధాన కార్యదర్శి డా. మంద రంజిత్ కుమార్",
    category: "నాయకత్వం",
    type: "image",
    src: SITE_ASSETS.ranjithKumar,
    thumbnail: SITE_ASSETS.ranjithKumar,
    date: "నవంబర్ 2026",
    description: "విద్యార్థి మరియు యువజన సదస్సులో ప్రసంగిస్తున్న డా. మంద రంజిత్ కుమార్.",
  },
  {
    id: "gal-5",
    title: "రాష్ట్ర అధ్యక్షులు బూరుగుల వెంకటేశ్వర్లు",
    category: "నాయకత్వం",
    type: "image",
    src: SITE_ASSETS.venkateswarlu,
    thumbnail: SITE_ASSETS.venkateswarlu,
    date: "అక్టోబర్ 2026",
    description: "తెలంగాణ జిల్లాల కమిటీల సమన్వయ సారథి బూరుగుల వెంకటేశ్వర్లు.",
  },
  {
    id: "gal-6",
    title: "వ్యవస్థాపకులు స్వర్గీయ పి.వి. రావు గారు",
    category: "నాయకత్వం",
    type: "image",
    src: SITE_ASSETS.pvRao,
    thumbnail: SITE_ASSETS.pvRao,
    date: "చారిత్రక చిత్రం",
    description: "మాల మహానాడు (రిజి. 2377/1997) వ్యవస్థాపక స్ఫూర్తిదాత పి.వి. రావు.",
  },
  {
    id: "gal-7",
    title: "అంబేద్కర్ రాజ్యాంగ దార్శనిక ప్రసారం",
    category: "వీడియోలు",
    type: "video",
    src: "https://www.youtube.com/embed/5qap5aO4i9A",
    thumbnail: SITE_ASSETS.gathering2,
    date: "డిసెంబర్ 2026",
    description:
      "యువత స్కాలర్‌షిప్‌లు, రాజ్యాంగ హక్కులు మరియు జిల్లాల ప్రజా సేవలపై ప్రత్యేక వీడియో ప్రసారం.",
  },
  {
    id: "gal-8",
    title: "జిల్లాల అధ్యక్షుల సమన్వయ సదస్సు విశేషాలు",
    category: "వీడియోలు",
    type: "video",
    src: "https://www.youtube.com/embed/jfKfPfyJRdk",
    thumbnail: SITE_ASSETS.gathering1,
    date: "నవంబర్ 2026",
    description:
      "బంజారా హిల్స్ కేంద్ర కార్యాలయంలో జరిగిన జిల్లాల అధ్యక్షుల సమీక్షా సమావేశ దృశ్యాలు.",
  },
];

export const BANK_DETAILS = {
  bankName: "స్టేట్ బ్యాంక్ ఆఫ్ ఇండియా (SBI)",
  accountName: "Mala Mahanadu",
  accountNumber: "12345678901234567",
  ifscCode: "SBIN0001234",
  branch: "హైదరాబాద్ మెయిన్ బ్రాంచ్",
  upiId: "malamahandu@upi",
  upiQrAsset: SITE_ASSETS.qr,
  chequePayableTo: "Mala Mahanadu",
  chequeMailTo: "మాల మహానాడు కార్యాలయం, హైదరాబాద్, తెలంగాణ - 500001",
  paymentInstructions: [
    "విరాళం రసీదు మరియు ధృవీకరణ కోసం దయచేసి చెల్లింపు రిఫరెన్స్‌లో మీ పేరు మరియు మొబైల్ నంబరును పేర్కొనండి.",
    "చెల్లింపు చేసిన తర్వాత, మీ విరాళాన్ని నమోదు చేసేందుకు క్రింది ధృవీకరణ ఫారమ్‌ను పూర్తి చేయండి.",
  ],
} as const;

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

export const DESIGNATIONS: string[] = [
  "సభ్యుడు (Member)",
  "జాతీయ అధ్యక్షులు",
  "జాతీయ వర్కింగ్ ప్రెసిడెంట్",
  "జాతీయ చైర్మన్",
  "జాతీయ ఎగ్జిక్యూటివ్ ప్రెసిడెంట్",
  "జాతీయ చీఫ్ పాట్రన్",
  "జాతీయ సలహా మండలి చైర్మన్",
  "జాతీయ ప్రధాన కార్యదర్శి",
  "జాతీయ వర్కింగ్ జనరల్ సెక్రటరీ",
  "జాతీయ ఆర్గనైజింగ్ సెక్రటరీ",
  "జాతీయ జాయింట్ సెక్రటరీ",
  "జాతీయ కోశాధికారి",
  "జాతీయ చీఫ్ కోఆర్డినేటర్",
  "రాష్ట్ర అధ్యక్షులు",
  "రాష్ట్ర వర్కింగ్ ప్రెసిడెంట్",
  "రాష్ట్ర చైర్మన్",
  "రాష్ట్ర ఎగ్జిక్యూటివ్ ప్రెసిడెంట్",
  "రాష్ట్ర ఉపాధ్యక్షులు",
  "రాష్ట్ర ప్రధాన కార్యదర్శి",
  "రాష్ట్ర వర్కింగ్ జనరల్ సెక్రటరీ",
  "రాష్ట్ర ఆర్గనైజింగ్ సెక్రటరీ",
  "రాష్ట్ర జాయింట్ సెక్రటరీ",
  "రాష్ట్ర కోశాధికారి",
  "రాష్ట్ర న్యాయ సలహాదారు",
  "రాష్ట్ర అధికార ప్రతినిధి",
  "రాష్ట్ర మీడియా & ఐటీ ఇన్‌చార్జ్",
  "రాష్ట్ర మహిళా విభాగం అధ్యక్షురాలు",
  "రాష్ట్ర యువజన విభాగం అధ్యక్షులు",
  "రాష్ట్ర విద్యార్థి విభాగం అధ్యక్షులు",
  "రాష్ట్ర సాంస్కృతిక విభాగం అధిపతి",
  "రాష్ట్ర కార్యవర్గ సభ్యుడు",
  "జిల్లా అధ్యక్షులు",
  "జిల్లా వర్కింగ్ ప్రెసిడెంట్",
  "జిల్లా ఉపాధ్యక్షులు",
  "జిల్లా ప్రధాన కార్యదర్శి",
  "జిల్లా జాయింట్ సెక్రటరీ",
  "జిల్లా ఆర్గనైజింగ్ సెక్రటరీ",
  "జిల్లా కోశాధికారి",
  "జిల్లా లీగల్ సెల్ కన్వీనర్",
  "జిల్లా మీడియా కోఆర్డినేటర్",
  "జిల్లా మహిళా విభాగం అధ్యక్షురాలు",
  "జిల్లా యువజన విభాగం అధ్యక్షులు",
  "జిల్లా విద్యార్థి విభాగం అధ్యక్షులు",
  "జిల్లా కార్యవర్గ సభ్యుడు",
  "జిల్లా సలహా కమిటీ సభ్యుడు",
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
  "మండల కార్యవర్గ సభ్యుడు",
  "గ్రామ బూత్ కోఆర్డినేటర్",
  "గ్రామ అధ్యక్షులు",
  "గ్రామ కార్యదర్శి",
  "గ్రామ కోశాధికారి",
  "గ్రామ కమిటీ సభ్యుడు",
  "గ్రేటర్ హైదరాబాద్ అధ్యక్షులు",
  "గ్రేటర్ హైదరాబాద్ వర్కింగ్ ప్రెసిడెంట్",
  "గ్రేటర్ హైదరాబాద్ చైర్మన్",
  "గ్రేటర్ హైదరాబాద్ ఎగ్జిక్యూటివ్ ప్రెసిడెంట్",
  "గ్రేటర్ హైదరాబాద్ చీఫ్ పాట్రన్",
  "గ్రేటర్ హైదరాబాద్ ప్రధాన కార్యదర్శి",
  "గ్రేటర్ హైదరాబాద్ వర్కింగ్ జనరల్ సెక్రటరీ",
  "గ్రేటర్ హైదరాబాద్ ఆర్గనైజింగ్ సెక్రటరీ",
  "గ్రేటర్ హైదరాబాద్ జాయింట్ సెక్రటరీ",
  "గ్రేటర్ హైదరాబాద్ కోశాధికారి",
  "గ్రేటర్ హైదరాబాద్ కార్యాలయ కార్యదర్శి",
];

export const TELANGANA_DISTRICTS: string[] = [
  "ఆదిలాబాద్",
  "భద్రాద్రి కొత్తగూడెం",
  "హైదరాబాద్",
  "జగిత్యాల",
  "జనగాం",
  "జయశంకర్ భూపాలపల్లి",
  "జోగులాంబ గద్వాల",
  "కామారెడ్డి",
  "కరీంనగర్",
  "ఖమ్మం",
  "కొమురం భీమ్ ఆసిఫాబాద్",
  "మహబూబాబాద్",
  "మహబూబ్‌నగర్",
  "మంచిర్యాల",
  "మెదక్",
  "మేడ్చల్-మల్కాజిగిరి",
  "ములుగు",
  "నాగర్‌కర్నూల్",
  "నల్గొండ",
  "నారాయణపేట",
  "నిర్మల్",
  "నిజామాబాద్",
  "పెద్దపల్లి",
  "రాజన్న సిరిసిల్ల",
  "రంగారెడ్డి",
  "సంగారెడ్డి",
  "సిద్దిపేట",
  "సూర్యాపేట",
  "వికారాబాద్",
  "వనపర్తి",
  "వరంగల్ గ్రామీణ",
  "వరంగల్ పట్టణ",
  "యాదాద్రి భువనగిరి",
];

export const TELANGANA_MANDALS_BY_DISTRICT: Record<string, string[]> = {
  "ఆదిలాబాద్": ["ఆదిలాబాద్ గ్రామీణ", "ఆదిలాబాద్ పట్టణ", "బేల", "బజార్‌హత్నూర్", "బోథ్", "గుడిహత్నూర్", "ఇచ్చోడ", "ఇంద్రవెల్లి", "జైనథ్", "నార్నూర్", "తాంసి", "ఉట్నూర్"],
  "భద్రాద్రి కొత్తగూడెం": ["కొత్తగూడెం", "పాల్వంచ", "ఇల్లెందు", "భద్రాచలం", "మణుగూరు", "అశ్వాపురం", "చండ్రుగొండ", "దుమ్ముగూడెం", "గుండాల", "జులూరుపాడు", "లక్ష్మీదేవిపల్లి", "ములకలపల్లి", "టేకులపల్లి"],
  "హైదరాబాద్": ["అమీర్‌పేట", "అంబర్‌పేట", "ఆసిఫ్‌నగర్", "బహదూర్‌పురా", "బండ్లగూడ", "చార్మినార్", "గోల్కొండ", "హిమాయత్‌నగర్", "ఖైరతాబాద్", "ముషీరాబాద్", "నాంపల్లి", "సికింద్రాబాద్", "షేక్‌పేట", "తిరుమలగిరి"],
  "జగిత్యాల": ["జగిత్యాల", "కోరుట్ల", "మెట్‌పల్లి", "ధర్మపురి", "పెగడపల్లి", "గొల్లపల్లి", "మల్యాల", "ఇబ్రహీంపట్నం"],
  "జనగాం": ["జనగాం", "బచ్చన్నపేట", "దేవరుప్పుల", "గుండాల", "కొడకండ్ల", "లింగాలఘణపురం", "నర్మట్ట", "రఘునాథపల్లి"],
  "జయశంకర్ భూపాలపల్లి": ["భూపాలపల్లి", "చిట్యాల", "ఘన్‌పూర్", "కాటారం", "మహదేవ్‌పూర్", "మల్హర్‌రావు", "మొగుళ్ళపల్లి", "రేగొండ", "టేకుమట్ల"],
  "జోగులాంబ గద్వాల": ["గద్వాల", "అలంపూర్", "ధరూర్", "ఘట్టు", "అయిజ", "కలూర్ తిమ్మనదొడ్డి", "మల్దకల్", "మానోపాడ్", "వడ్డేపల్లి"],
  "కామారెడ్డి": ["కామారెడ్డి", "బాన్సువాడ", "భిక్కనూరు", "దోమకొండ", "గాంధారి", "జుక్కల్", "లింగంపేట", "మాచారెడ్డి", "మద్నూర్", "నాగిరెడ్డిపేట", "నిజాంసాగర్", "పిట్లం", "సదాశివనగర్", "ఎల్లారెడ్డి"],
  "కరీంనగర్": ["కరీంనగర్", "చొప్పదండి", "ఎల్లందకుంట", "గంగాధర", "గన్నేరువరం", "హుజూరాబాద్", "జమ్మికుంట", "కొత్తపల్లి", "మానకొండూర్", "రామడుగు", "శంకరపట్నం", "తిమ్మాపూర్"],
  "ఖమ్మం": ["ఖమ్మం పట్టణ", "ఖమ్మం గ్రామీణ", "బోనకల్", "చింతకాని", "ఏన్కూరు", "కల్లూరు", "కామేపల్లి", "కొణిజర్ల", "కూసుమంచి", "మధిర", "ముదిగొండ", "నేలకొండపల్లి", "పెనుబల్లి", "సత్తుపల్లి", "తల్లాడ", "వేంసూరు", "వైరా"],
  "కొమురం భీమ్ ఆసిఫాబాద్": ["ఆసిఫాబాద్", "బెజ్జూర్", "చింతలమానేపల్లి", "దహెగాం", "జైనూర్", "కాగజ్‌నగర్", "కెరమెరి", "కౌటాల", "లింగాపూర్", "పెంచికల్‌పేట", "రెబ్బెన", "సిర్పూర్ (టి)", "సిర్పూర్ (యు)", "తిర్యాని", "వాంకిడి"],
  "మహబూబాబాద్": ["మహబూబాబాద్", "బయ్యారం", "చిన్నగూడూరు", "దంతాలపల్లి", "డోర్నకల్", "గంగారం", "గూడూరు", "కేసముద్రం", "కురవి", "మరిపెడ", "నరసింహులపేట", "నెల్లికుదురు", "తొర్రూరు"],
  "మహబూబ్‌నగర్": ["మహబూబ్‌నగర్", "అడ్డాకల్", "బాలానగర్", "భూత్పూర్", "చిన్నచింతకుంట", "దేవరకద్ర", "గండేడ్", "హన్వాడ", "జడ్చర్ల", "కోయిల్‌కొండ", "మిడ్జిల్", "మూసాపేట", "నవాబ్‌పేట", "రాజాపూర్"],
  "మంచిర్యాల": ["మంచిర్యాల", "బెల్లంపల్లి", "చెన్నూరు", "హాజీపూర్", "జైపూర్", "కాసిపేట", "కోటపల్లి", "మందమర్రి", "నెన్నెల్", "తాండూరు", "వేమనపల్లి"],
  "మెదక్": ["మెదక్", "అల్లాదుర్గ్", "చేగుంట", "చిల్ప్‌చేడ్", "హవేలీ ఘనపూర్", "కౌడిపల్లి", "కులచారం", "మనోహరాబాద్", "నర్సాపూర్", "పాపన్నపేట", "రామాయంపేట", "శంకరంపేట"],
  "మేడ్చల్-మల్కాజిగిరి": ["మేడ్చల్", "మల్కాజిగిరి", "అల్వాల్", "కుత్బుల్లాపూర్", "ఘట్‌కేసర్", "కీసర", "శామీర్‌పేట", "ఉప్పల్", "బాచుపల్లి"],
  "ములుగు": ["ములుగు", "ఏటూరునాగారం", "గోవిందరావుపేట", "కన్నాయిగూడెం", "మంగపేట", "తాడ్వాయి", "వెంకటాపురం", "వాజేడు"],
  "నాగర్‌కర్నూల్": ["నాగర్‌కర్నూల్", "అచ్చంపేట", "అమ్రాబాద్", "బిజినేపల్లి", "చారకొండ", "కల్వకుర్తి", "లింగాల", "పదర", "తెల్కపల్లి", "ఉప్పునుంతల", "వంగూరు"],
  "నల్గొండ": ["నల్గొండ", "చండూరు", "చిట్యాల", "దామరచర్ల", "గుర్రంపోడు", "కంగల్", "కట్టంగూర్", "మిర్యాలగూడ", "మునుగోడు", "నకిరేకల్", "పెద్ద అడిశర్లపల్లి", "తిరుమలగిరి", "త్రిపురారం"],
  "నారాయణపేట": ["నారాయణపేట", "దామరగిద్ద", "కోస్గి", "కృష్ణ", "మక్తల్", "నర్వ", "ఉట్కూరు"],
  "నిర్మల్": ["నిర్మల్", "బాసర", "దిలావర్‌పూర్", "కడెం", "ఖానాపూర్", "ముధోల్", "సారంగాపూర్", "సోన్"],
  "నిజామాబాద్": ["నిజామాబాద్ పట్టణ", "నిజామాబాద్ గ్రామీణ", "ఆర్మూర్", "బాల్కొండ", "భీంగల్", "బోధన్", "డిచ్‌పల్లి", "జక్రాన్‌పల్లి", "మోర్తాడ్", "నవీపేట", "రెంజల్", "వర్ని", "ఎడపల్లి"],
  "పెద్దపల్లి": ["పెద్దపల్లి", "మంథని", "రామగుండం", "సుల్తానాబాద్", "ఓదెల", "పాలకుర్తి"],
  "రాజన్న సిరిసిల్ల": ["సిరిసిల్ల", "గంభీరావుపేట", "తంగళ్ళపల్లి", "వేములవాడ", "ఎల్లారెడ్డిపేట"],
  "రంగారెడ్డి": ["శంషాబాద్", "చేవెళ్ళ", "ఇబ్రహీంపట్నం", "కందుకూరు", "మహేశ్వరం", "రాజేంద్రనగర్", "శేరిలింగంపల్లి", "షాబాద్", "యాచారం"],
  "సంగారెడ్డి": ["సంగారెడ్డి", "అమీన్‌పూర్", "ఆందోల్", "గుమ్మడిదల", "హత్నూర", "ఝరాసంగం", "కంది", "కొండాపూర్", "మునిపల్లి", "న్యాల్‌కల్", "పటాన్‌చెరు", "పుల్కల్", "రాయికోడ్", "సదాశివపేట", "వట్పల్లి", "జహీరాబాద్"],
  "సిద్దిపేట": ["సిద్దిపేట", "అక్బర్‌పేట-భూంపల్లి", "చేర్యాల", "దౌల్తాబాద్", "గజ్వేల్", "హుస్నాబాద్", "జగదేవ్‌పూర్", "కోహెడ", "మద్దూరు", "మర్కూక్", "ములుగు", "నంగనూరు", "తొగుట"],
  "సూర్యాపేట": ["సూర్యాపేట", "ఆత్మకూరు", "చివ్వెంల", "హుజూర్‌నగర్", "జాజిరెడ్డిగూడెం", "కోదాడ", "మద్దిరాల", "మట్టంపల్లి", "మునగాల", "నేరేడుచర్ల", "పెన్‌పహాడ్", "తిరుమలగిరి"],
  "వికారాబాద్": ["వికారాబాద్", "బషీరాబాద్", "బొంరాస్‌పేట", "చేవెళ్ళ", "ధరూర్", "దోమ", "కోట్‌పల్లి", "మర్పల్లి", "మోమిన్‌పేట", "నవాబ్‌పేట", "పరిగి", "పూడూరు", "తాండూరు"],
  "వనపర్తి": ["వనపర్తి", "అమరచింత", "ఆత్మకూరు", "గోపాల్‌పేట", "కొత్తకోట", "మదనాపురం", "పెబ్బేరు", "రేవల్లి", "శ్రీరంగాపూర్"],
  "వరంగల్ గ్రామీణ": ["వరంగల్", "ఆత్మకూరు", "దుగ్గొండి", "గీసుగొండ", "ఖానాపూర్", "నల్లబెల్లి", "నర్సంపేట", "పర్వతగిరి", "రాయపర్తి", "సంగెం", "శాయంపేట"],
  "వరంగల్ పట్టణ": ["హన్మకొండ", "కాజీపేట", "సుబేదారి"],
  "యాదాద్రి భువనగిరి": ["భువనగిరి", "ఆలేరు", "ఆత్మకూరు", "బీబీనగర్", "బొమ్మలరామారం", "మోత్కూరు", "రాజాపేట", "వలిగొండ", "యాదగిరిగుట్ట"],
};

export const ADMIN_STATES = [
  "తెలంగాణ",
  "ఆంధ్రప్రదేశ్",
  "కర్ణాటక",
  "తమిళనాడు",
  "మహారాష్ట్ర",
  "ఢిల్లీ",
];

export const SEED_MEMBERS: MemberRecord[] = [
  {
    id: "seed-m1",
    memberId: "MM-TS-STATE-0001",
    fullName: "జి. చెన్నయ్య",
    fatherHusbandName: "జి. నారాయణ",
    gender: "Male",
    dateOfBirth: "15/06/1970",
    caste: "మాల",
    bloodGroup: "O+",
    aadhaarNumber: "123456789001",
    designation: "జాతీయ అధ్యక్షులు",
    phoneNumber: "6303977720",
    emailAddress: "info@malamahanadu.org",
    state: "తెలంగాణ",
    district: "హైదరాబాద్",
    mandal: "ఖైరతాబాద్",
    village: "బంజారా హిల్స్",
    fullAddress: "8-2-682-32/125, రోడ్ నం. 13, బంజారా హిల్స్, హైదరాబాద్ - 500034",
    photoDataUrl: SITE_ASSETS.chennaiah,
    status: "approved",
    createdAt: "2026-01-10T09:30:00Z",
  },
  {
    id: "seed-m2",
    memberId: "MM-TS-STATE-0002",
    fullName: "డా. మంద రంజిత్ కుమార్",
    fatherHusbandName: "మంద వెంకటయ్య",
    gender: "Male",
    dateOfBirth: "14/04/1988",
    caste: "మాల",
    bloodGroup: "B+",
    aadhaarNumber: "123456789002",
    designation: "రాష్ట్ర ప్రధాన కార్యదర్శి",
    phoneNumber: "9848011223",
    emailAddress: "ranjith@malamahanadu.org",
    state: "తెలంగాణ",
    district: "భద్రాద్రి కొత్తగూడెం",
    mandal: "జులూరుపాడు",
    village: "జులూరుపాడు",
    fullAddress: "JNTUH క్యాంపస్ క్వార్టర్స్, కూకట్‌పల్లి, హైదరాబాద్",
    photoDataUrl: SITE_ASSETS.ranjithKumar,
    status: "approved",
    createdAt: "2026-02-14T11:15:00Z",
  },
  {
    id: "seed-m3",
    memberId: "MM-TS-STATE-0003",
    fullName: "భైండ్ల శ్రీనివాస్",
    fatherHusbandName: "భైండ్ల మల్లేష్",
    gender: "Male",
    dateOfBirth: "12/12/1981",
    caste: "మాల",
    bloodGroup: "O+",
    aadhaarNumber: "123456789003",
    designation: "గ్రేటర్ హైదరాబాద్ అధ్యక్షులు",
    phoneNumber: "9876543210",
    emailAddress: "hyderabad@malamahanadu.org",
    state: "తెలంగాణ",
    district: "హైదరాబాద్",
    mandal: "ఖైరతాబాద్",
    village: "బంజారా హిల్స్",
    fullAddress: "రోడ్ నం. 13, బంజారా హిల్స్, హైదరాబాద్ - 500034",
    photoDataUrl: SITE_ASSETS.chennaiah,
    status: "approved",
    createdAt: "2026-03-05T14:20:00Z",
  },
  {
    id: "seed-m4",
    memberId: "MM-TS-STATE-0004",
    fullName: "బూరుగుల వెంకటేశ్వర్లు",
    fatherHusbandName: "బూరుగుల రాములు",
    gender: "Male",
    dateOfBirth: "22/08/1976",
    caste: "మాల",
    bloodGroup: "A+",
    aadhaarNumber: "123456789004",
    designation: "రాష్ట్ర అధ్యక్షులు",
    phoneNumber: "9849022334",
    emailAddress: "statepresident@malamahanadu.org",
    state: "తెలంగాణ",
    district: "నల్గొండ",
    mandal: "మిర్యాలగూడ",
    village: "మిర్యాలగూడ",
    fullAddress: "నల్గొండ జిల్లా కార్యాలయం, తెలంగాణ",
    photoDataUrl: SITE_ASSETS.venkateswarlu,
    status: "pending",
    createdAt: "2026-11-28T16:00:00Z",
  },
];

export const SEED_DONATIONS: DonationRecord[] = [
  {
    id: "seed-d1",
    referenceId: "MM-DON-2026-101",
    fullName: "కె. ప్రభాకర్ రావు",
    emailAddress: "prabhakar@example.com",
    phoneNumber: "9848123456",
    paymentMethod: "upi",
    amount: 5000,
    notes: "UPI Ref 63489012345 - విద్యార్థుల స్కాలర్‌షిప్ నిధి",
    status: "acknowledged",
    createdAt: "2026-11-18T10:20:00Z",
  },
  {
    id: "seed-d2",
    referenceId: "MM-DON-2026-102",
    fullName: "ఎస్. రాజేశ్వరి",
    emailAddress: "rajeswari@example.com",
    phoneNumber: "9701234567",
    paymentMethod: "bank_transfer",
    amount: 10000,
    notes: "IMPS Ref 8823194012 - ఉచిత వైద్య శిబిరం సహాయం",
    status: "verified",
    createdAt: "2026-11-25T15:40:00Z",
  },
  {
    id: "seed-d3",
    referenceId: "MM-DON-2026-103",
    fullName: "ఎం. సత్యనారాయణ",
    emailAddress: "satya@example.com",
    phoneNumber: "9989011223",
    paymentMethod: "upi",
    amount: 2500,
    notes: "UPI Ref 91028374651 - యువత నైపుణ్యాభివృద్ధి",
    status: "pending",
    createdAt: "2026-12-06T12:05:00Z",
  },
];

export const SEED_COMPLAINTS: ComplaintRecord[] = [
  {
    id: "seed-c1",
    referenceId: "MM-CMP-2026-401",
    fullName: "ఆర్. వెంకటేష్",
    emailAddress: "venkatesh.r@example.com",
    phoneNumber: "9440123456",
    address: "హుజూరాబాద్ మండలం, కరీంనగర్ జిల్లా",
    complaintType: "Education",
    subject: "పోస్ట్-మెట్రిక్ స్కాలర్‌షిప్ మంజూరు ఆలస్యం",
    detailedDescription:
      "14 మంది ఇంజనీరింగ్ విద్యార్థులకు పెండింగ్‌లో ఉన్న హాస్టల్ మరియు ట్యూషన్ ఫీజు రీయింబర్స్‌మెంట్ విడుదలపై జిల్లా కమిటీ సహాయం కోరుతున్నాము.",
    attachmentName: "scholarship_memorandum.pdf",
    status: "in_progress",
    createdAt: "2026-11-20T09:15:00Z",
  },
  {
    id: "seed-c2",
    referenceId: "MM-CMP-2026-402",
    fullName: "బి. లక్ష్మి",
    emailAddress: "lakshmi.b@example.com",
    phoneNumber: "9618234567",
    address: "ఖమ్మం పట్టణం, ఖమ్మం జిల్లా",
    complaintType: "Healthcare",
    subject: "బస్తీలో ఉచిత వైద్య శిబిరం ఏర్పాటు వినతి",
    detailedDescription:
      "వార్డు 18లోని వృద్ధులకు ఉచిత వైద్య పరీక్షలు మరియు ఆరోగ్య కార్డుల నమోదు కోసం మొబైల్ క్లినిక్ ఏర్పాటు చేయాలని కోరుతున్నాము.",
    status: "resolved",
    createdAt: "2026-11-12T14:50:00Z",
  },
  {
    id: "seed-c3",
    referenceId: "MM-CMP-2026-403",
    fullName: "టి. నరేష్",
    emailAddress: "naresh.t@example.com",
    phoneNumber: "9121345678",
    address: "ఆసిఫాబాద్, కొమురం భీమ్ ఆసిఫాబాద్",
    complaintType: "Employment",
    subject: "కాంట్రాక్ట్ కార్మికుల వేతన సమానత్వ వినతి",
    detailedDescription:
      "బ్యాక్‌లాగ్ నియామకాల ధృవీకరణ మరియు సకాలంలో వేతన చెల్లింపుపై న్యాయ సహాయ విభాగం మార్గదర్శకత్వం కోరుతున్నాము.",
    status: "pending",
    createdAt: "2026-12-05T17:10:00Z",
  },
];

export { ADMIN_STATES as REGIONAL_ADMIN_STATES };

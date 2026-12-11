import type {
  ComplaintRecord,
  DigitalMovementCharter,
  DistrictPresident,
  DonationRecord,
  GalleryMediaItem,
  GovernmentSchemeItem,
  HeroSlideItem,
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
import { SITE_ASSETS } from "@/lib/malamahanadu-data";

export const SITE_BRAND_EN = {
  name: "Mala Mahanadu",
  shortName: "Mala Mahanadu",
  regNumber: "",
  tagline: "Empowering Communities",
  slogan: "Rising With Dignity, Leading With Strength",
  sloganSub: "Educate! Agitate! Organise! — Jai Bhim",
  description:
    "Dedicated to the welfare and empowerment of the Mala community through education, social justice, and economic development initiatives.",
  copyright: "© 2026 Mala Mahanadu. All rights reserved.",
  credits: "Developed by NavaVeera Technologies",
} as const;

export const CONTACT_INFO_EN = {
  phone: "+91 63039 77720",
  phoneHref: "tel:+916303977720",
  generalEmail: "info@malamahanadu.org",
  membershipEmail: "membership@malamahanadu.org",
  address:
    "8-2-682-32/125, Road No. 13, Opp: Ministers Quarters, Banjara Hills, Hyderabad – 500034",
  membershipAddress:
    "8-2-682-32/125, Road No. 13, Opp: Ministers Quarters, Banjara Hills, Hyderabad – 500 034",
} as const;

export const SOCIAL_CHANNELS_EN = [
  {
    id: "facebook",
    label: "Facebook",
    handle: "@MalaMahanaduOfficial",
    href: "https://www.facebook.com/",
    color: "#1877F2",
    summary:
      "Daily community bulletins, Dr. Ambedkar Jayanti observances, district rallies, and Hyderabad headquarters updates.",
  },
  {
    id: "twitter",
    label: "X (Twitter)",
    handle: "@MalaMahanadu",
    href: "https://x.com/",
    color: "#111827",
    summary:
      "Immediate responses on SC constitutional safeguards, reservation justice, student scholarships, and JAC programs.",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@malamahanadu_org",
    href: "https://www.instagram.com/",
    color: "#E4405F",
    summary:
      "Visual dispatches from Telangana & Andhra Pradesh district meetings, youth leadership camps, and welfare drives.",
  },
  {
    id: "youtube",
    label: "YouTube",
    handle: "Mala Mahanadu TV",
    href: "https://www.youtube.com/",
    color: "#FF0000",
    summary:
      "Addresses by National President Chennaiah, Dr. Manda Ranjith Kumar, and public awareness broadcasts.",
  },
] as const;

export const PRIMARY_NAV_EN: NavMenuItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About Mala Mahanadu", href: "/about" },
      { label: "Digital Data & Dev Platform", href: "/#digital-movement" },
      { label: "Vision & Mission", href: "/about#vision-mission" },
      { label: "Key Elements", href: "/about#key-elements" },
      { label: "Historical Background", href: "/about#historical-background" },
    ],
  },
  {
    label: "Leadership",
    href: "/key-persons",
    children: [
      { label: "Key Persons", href: "/key-persons" },
      { label: "District Presidents", href: "/district-persons" },
      { label: "73 Designations", href: "/membership#designations" },
    ],
  },
  {
    label: "Media",
    href: "/gallery",
    children: [
      { label: "Photo & Video Gallery", href: "/gallery" },
      { label: "Community News", href: "/#news-bulletins" },
      { label: "People's Voices", href: "/#testimonials" },
    ],
  },
  {
    label: "Membership",
    href: "/membership",
    badge: "2026",
    children: [
      { label: "Become a Member", href: "/membership" },
      { label: "Digital ID Card", href: "/membership#id-card-preview" },
      { label: "Verify Member ID", href: "/verify" },
      { label: "Cancellation Rules", href: "/membership#cancellation-rules" },
    ],
  },
  {
    label: "Services",
    href: "/complaints",
    children: [
      { label: "Government Welfare Schemes", href: "/#government-schemes" },
      { label: "File a Complaint", href: "/complaints" },
      { label: "Support & Donations", href: "/donations" },
      { label: "District Helpdesk", href: "/district-persons" },
    ],
  },
  { label: "Donations", href: "/donations" },
  { label: "Admin", href: "/admin-login" },
];

export const TICKER_HEADLINES_EN: { id: string; label: string; href: string }[] = [
  {
    id: "ddp-t1",
    label:
      "Mala Community Data & Development Digital Platform — 3-Month Aadhaar-Verified Registration Drive Across TG & AP",
    href: "/#digital-movement",
  },
  {
    id: "ddp-t2",
    label:
      "24/7 Monitoring & Support Team — Village Problem Intake, Direct Document Collection & End-to-End Case Closure",
    href: "/complaints",
  },
  {
    id: "ddp-t3",
    label:
      "Free Family Insurance Policy Goal & Dedicated Education Cell for First-Generation Students",
    href: "/membership",
  },
];

export const HERO_SLIDES_EN: HeroSlideItem[] = [
  {
    id: "banner-1",
    title: "Mala Mahanadu — Digital ID Membership Drive (2026–2028)",
    image: "/sites/malamahanadu/hero-banner-en-1.png",
    href: "/membership",
    region: "central",
  },
  {
    id: "banner-ts",
    title: "Telangana Mala Mahanadu — 33 Districts Unity & Welfare Drive",
    image: "/sites/malamahanadu/hero-banner-en-ts.png",
    href: "/district-persons",
    region: "telangana",
  },
  {
    id: "banner-ap",
    title: "Andhra Pradesh Mala Mahanadu — Coastal & Rayalaseema Conclave",
    image: "/sites/malamahanadu/hero-banner-en-ap.png",
    href: "/district-persons",
    region: "andhra_pradesh",
  },
  {
    id: "banner-2",
    title: "Dalit Unity, Equal Rights & Constitutional Safeguards",
    image: "/sites/malamahanadu/hero-banner-en-2.png",
    href: "/key-persons",
    region: "central",
  },
  {
    id: "banner-3",
    title: "Education, Agriculture, Women's Dignity & Youth Jobs",
    image: "/sites/malamahanadu/hero-banner-en-3.png",
    href: "/about",
    region: "central",
  },
  {
    id: "banner-4",
    title: "Founder Legacy P.V. Rao — Donations, Grievances & QR Verification",
    image: "/sites/malamahanadu/hero-banner-en-4.png",
    href: "/donations",
    region: "central",
  },
];

export const NEWS_ARTICLES_EN: NewsArticle[] = [
  {
    id: "ddp-launch",
    slug: "mala-community-digital-data-development-platform",
    title: "Mala Community Data & Development Digital Platform Launch — Every Village, Every Family",
    category: "Digital Movement",
    categoryColor: "blue",
    date: "Dec 11, 2026",
    image: SITE_ASSETS.ranjithKumar,
    excerpt:
      "Rather than waiting for external agencies to supply community statistics, a standardized, honest, Aadhaar-verified digital platform connecting every village directly.",
    body: [
      "Rather than waiting for others to hand us statistics about our community, we have taken a firm resolve to gather our own data reliably, honestly, and systematically. For families across rural villages who cannot travel to Hyderabad to voice their grievances, this portal serves as a direct village-to-headquarters bridge.",
      "Even as sub-classification is being implemented without any committee disclosing exact population numbers, voices from villages fail to reach decision centers. This digital platform closes that gap through duplicate-free Aadhaar-verified registration.",
      "Our vision is to turn Data into Strength, Problems into Solutions, Registration into Empowerment, and build a permanent platform for community advancement. This is not merely a website—it is a historic step toward community self-reliance.",
    ],
    author: "Dr. Ranjith Kumar Manda (State General Secretary)",
    featured: true,
    region: "central",
  },
  {
    id: "ddp-3month-drive",
    slug: "tg-ap-3month-aadhaar-data-registration",
    title: "TG & AP 3-Month Mission: Complete Aadhaar-Based Family Data Registration",
    category: "3-Month Target",
    categoryColor: "gold",
    date: "Dec 11, 2026",
    image: SITE_ASSETS.gathering1,
    excerpt:
      "Village-wise planning, local representative coordination, and central digital monitoring to complete our community's first historic household directory within 3 months.",
    body: [
      "Targeting every Mala family across Telangana and Andhra Pradesh within a focused 3-month timeline through village-by-village enrollment plans and central digital tracking.",
      "Aadhaar-only verification eliminates duplication and gives legal validity to collected community data. Registration is not where the work ends—that is where our support begins.",
    ],
    author: "Central Digital Monitoring Cell",
    featured: false,
    region: "central",
  },
  {
    id: "ddp-24x7-support",
    slug: "monitoring-support-team-24x7-grievance-resolution",
    title: "24/7 Monitoring & Support Team: Grievance Recording, Document Collection & Case Closure",
    category: "24/7 Support",
    categoryColor: "red",
    date: "Dec 11, 2026",
    image: SITE_ASSETS.gathering2,
    excerpt:
      "A dedicated round-the-clock support team logging member issues, providing clear guidance, collecting documents directly when required, and following through to closure.",
    body: [
      "A specially constituted monitoring and support team operates 24/7 to log grievances from every village and town across both Telugu states.",
      "Members receive structured guidance and, where required, direct assistance in collecting supporting documents with end-to-end case follow-up until resolution.",
    ],
    author: "24/7 Monitoring & Support Desk",
    featured: false,
    region: "central",
  },
  {
    id: "ddp-welfare-edu",
    slug: "free-family-insurance-and-first-gen-education-cell",
    title: "Free Insurance Policy Goal for Registered Families & Education Cell for First-Gen Students",
    category: "Welfare & Education",
    categoryColor: "green",
    date: "Dec 11, 2026",
    image: SITE_ASSETS.pillarEducation,
    excerpt:
      "Aiming for financial protection through free family insurance coverage upon registration alongside dedicated higher-education mentorship and scholarship guidance.",
    body: [
      "Through this digital platform, we aim to extend free insurance protection to every registered Mala family for financial security and emergency resilience.",
      "Our dedicated Education Cell offers higher-education mentorship, scholarship information, and career planning with special emphasis on first-generation students.",
    ],
    author: "Education & Welfare Cell",
    featured: false,
    region: "central",
  },
];

export const KEY_LEADERS_EN: KeyLeader[] = [
  {
    id: "chennaiah",
    name: "G. Chennaiah",
    role: "National President – Mala Mahanadu",
    shortRole: "National President",
    image: SITE_ASSETS.chennaiah,
    snippet:
      "G. Chennaiah serves as the National President of Mala Mahanadu, an organisation committed to the social, educational, economic and political empowerment of the Mala community across Telangana and Andhra Pradesh.",
    cardSummary:
      "Guided by social justice, equality, self-respect and the constitutional ideals of Dr. B. R. Ambedkar.",
    location: "Banjara Hills, Hyderabad",
    phone: "+91 63039 77720",
    email: "info@malamahanadu.org",
    region: "central",
    modalSections: [
      {
        heading: "Leadership and Vision",
        paragraphs: [
          "G. Chennaiah serves as the National President of Mala Mahanadu, an organisation committed to the social, educational, economic and political empowerment of the Mala community across Telangana and Andhra Pradesh. His leadership is guided by the principles of social justice, equality, self-respect and the constitutional ideals of Dr. B. R. Ambedkar.",
        ],
      },
      {
        heading: "Advocacy and Social Commitment",
        intro:
          "As a community leader, G. Chennaiah is associated with initiatives and advocacy concerning the rights, representation and welfare of Scheduled Caste communities. His areas of focus include:",
        bullets: [
          "Safeguarding constitutional rights and SC/ST reservation provisions.",
          "Advocating the effective implementation of welfare and development programmes.",
          "Promoting access to quality education and employment opportunities.",
          "Encouraging youth participation, leadership development and community involvement.",
          "Strengthening organisational networks at state, district and grassroots levels.",
          "Creating awareness about social equality, dignity and constitutional protections.",
        ],
      },
      {
        heading: "Public Initiatives and Key Priorities",
        paragraphs: [
          "His organisational priorities include strengthening the voice of the Mala community in public and policy discussions, seeking equitable access to education and employment, promoting transparency in welfare programmes, and encouraging greater participation in political, administrative and social institutions.",
          "He emphasises the importance of unity, collective responsibility and constructive engagement to address the challenges faced by marginalised communities.",
        ],
      },
      {
        heading: "Ambedkarite Ideology and Social Vision",
        paragraphs: [
          "Inspired by the ideals of Dr. B. R. Ambedkar, his public outlook centres on education, organisation and collective progress. He advocates a society in which every individual has equal opportunities, dignity, representation and access to justice.",
        ],
      },
      {
        heading: "Organisational Role and Community Engagement",
        paragraphs: [
          "As National President, G. Chennaiah's role is focused on strengthening Mala Mahanadu's organisational presence, encouraging coordination among community representatives, and advancing initiatives that contribute to the welfare and empowerment of the community.",
          "Through organisational engagement, public meetings and community-oriented initiatives, Mala Mahanadu seeks to build a more informed, united and empowered society.",
        ],
        closing:
          "Our Vision: An educated, united, economically empowered and socially respected Mala community, guided by constitutional values and committed to equality and justice.",
      },
    ],
  },
  {
    id: "burugula-venkateswarlu",
    name: "Burugula Venkateswarlu",
    role: "State President – Mala Mahanadu",
    shortRole: "State President",
    image: SITE_ASSETS.venkateswarlu,
    snippet:
      "Leading state-level initiatives and coordinating all 33 district committees across Telangana for welfare and community unity.",
    cardSummary:
      "Leading state-level initiatives and coordinating district activities.",
    location: "Hyderabad, Telangana",
    phone: "+91 63039 77720",
    email: "info@malamahanadu.org",
    region: "telangana",
    modalSections: [
      {
        heading: "Statewide Organizational Leadership",
        paragraphs: [
          "Burugula Venkateswarlu leads Mala Mahanadu's state unit across Telangana's 33 districts, overseeing mandal and village-booth committee coordination and grassroots public outreach.",
        ],
      },
      {
        heading: "Core State Priorities",
        bullets: [
          "Strengthening district president networks and monthly community reviews.",
          "Operating rapid legal, educational, and grievance facilitation centers.",
          "Monitoring SC welfare, housing, and scholarship disbursement parity.",
          "Fostering collective harmony across Dalit civil society forums.",
        ],
      },
    ],
  },
  {
    id: "dr-ranjith-kumar-manda",
    name: "Dr. Ranjith Kumar Manda",
    role: "B.Tech., M.Tech., Ph.D. (JNTUH) Chairman – JNTUH JAC, State General Secretary – Mala Mahanadu",
    shortRole: "State General Secretary",
    image: SITE_ASSETS.ranjithKumar,
    snippet:
      "Educational leader, JNTUH JAC Chairman, and clean-energy Ph.D. researcher coordinating organizational operations and youth upliftment.",
    cardSummary:
      "Educational leader and organizational coordinator with extensive academic credentials.",
    location: "Hyderabad, Telangana",
    phone: "+91 63039 77720",
    email: "info@malamahanadu.org",
    region: "telangana",
    modalSections: [
      {
        heading: "Primary & Secondary Education",
        paragraphs: [
          "He completed his schooling at ZPHS Julurupadu, where he consistently excelled in his studies. His hard work earned him 2nd rank in the Mandal in his 10th Standard, making him one of the top-performing students in the region.",
        ],
      },
      {
        heading: "Intermediate Education",
        paragraphs: [
          "Ranjith Kumar pursued his Intermediate at Nalanda Junior College, Kothagudem, scoring an impressive 920 out of 1000 marks. This achievement strengthened his academic reputation and opened the path for his engineering journey.",
        ],
      },
      {
        heading: "Engineering Journey (B.Tech – EEE)",
        paragraphs: [
          "With a strong EAMCET rank, he secured admission into Adams Engineering College, Palvoncha, specializing in Electrical and Electronics Engineering (EEE). Even during his B.Tech, he attempted the All India GATE Examination and secured a commendable rank.",
        ],
      },
      {
        heading: "M.Tech Excellence & Ph.D (JNTUH)",
        paragraphs: [
          "After completing M.Tech at Jawaharlal Nehru Technological University Hyderabad (JNTUH) and qualifying GATE again, Dr. Ranjith Kumar earned merit admission into the Ph.D programme at JNTUH under Prof. Dr. K. Vijaya Kumar Reddy on 'Design and Analysis of SPV Systems for Higher Electrical Output with Different MPPT Techniques'.",
        ],
      },
      {
        heading: "Service in JNTUH JAC & Community Leadership",
        paragraphs: [
          "Elected State President and later Chairman of JNTUH JAC, he champions student welfare, university reforms, rural education, and constitutional equality as State General Secretary of Mala Mahanadu.",
        ],
      },
      {
        heading: "Mala Community Data & Development Digital Platform",
        intro:
          "Led by State General Secretary Dr. Ranjith Kumar Manda, the 3-month TG & AP Digital Data & Empowerment Charter delivers:",
        bullets: [
          "Aadhaar-verified, duplicate-free household and village-level community data across Telangana and Andhra Pradesh.",
          "Dedicated 24/7 Monitoring & Support Team for grievance registration, direct document collection, and follow-up to closure.",
          "Free Insurance Policy objective for every registered family ensuring financial safety and emergency protection.",
          "Education Cell focusing on higher education guidance, scholarships, and career planning for First-Generation Students.",
        ],
        closing:
          "This is not merely a website—it is our self-reliant community data movement, the foundation for future advocacy, and a historic step forward for the Mala community.",
      },
    ],
  },
  {
    id: "bhaindla-srinivas",
    name: "Bhaindla Srinivas",
    role: "Greater Hyderabad President",
    shortRole: "Greater Hyderabad President",
    image: SITE_ASSETS.chennaiah,
    snippet:
      "Leading Hyderabad region initiatives, division-level grievance outreach, and community welfare from Banjara Hills.",
    cardSummary:
      "Leading Hyderabad region initiatives and community development programs.",
    location: "Banjara Hills, Hyderabad",
    email: "hyderabad@malamahanadu.org",
    region: "telangana",
    modalSections: [
      {
        heading: "Early Life & Education",
        paragraphs: [
          "Born on 12 December 1981 in Hyderabad, Bhaindla Srinivas holds a B.A. degree and carries the strength and dignity of the SC Mala community with pride.",
        ],
      },
      {
        heading: "Leadership Journey",
        paragraphs: [
          "Rising from Division President to Greater Hyderabad Vice President and now President of Greater Hyderabad Mala Mahanadu, he actively advocates for thousands of families across the capital region.",
        ],
      },
      {
        heading: "Community Impact & Vision",
        paragraphs: [
          "A proud son of Banjara Hills (O+Ve blood group), he serves as a voice for the voiceless and fights tirelessly for dignity, equality, and opportunity.",
        ],
      },
    ],
  },
  {
    id: "p-koteswara-rao",
    name: "P. Koteswara Rao",
    role: "National Employees Association President",
    shortRole: "Employees Assoc. President",
    image: SITE_ASSETS.venkateswarlu,
    snippet:
      "Representing and advocating for public and private sector employee rights, roster safeguards, and welfare at the national level.",
    cardSummary:
      "Representing and advocating for employee rights and welfare at national level.",
    location: "Hyderabad & New Delhi Coordination",
    phone: "+91 63039 77720",
    email: "info@malamahanadu.org",
    region: "central",
    modalSections: [
      {
        heading: "Employee Rights & Representation",
        paragraphs: [
          "P. Koteswara Rao unites national and state government, PSU, banking, and railway employees under the Mala Mahanadu National Employees Association banner.",
        ],
      },
      {
        heading: "Key Priorities",
        bullets: [
          "Safeguarding constitutional reservation rosters in recruitment and promotions.",
          "Providing service-rule advisory and legal assistance for employee members.",
          "Supporting rural student scholarships and hostel welfare through employee chapters.",
        ],
      },
    ],
  },
];

export const DISTRICT_PRESIDENTS_EN: DistrictPresident[] = [];

export const REGIONAL_INITIATIVES_EN: RegionalInitiativeItem[] = [
  {
    id: "prog-data-drive",
    region: "central",
    category: "program",
    title: "Mala Community Data & Development Digital Platform — 3-Month TG & AP Registration Drive",
    subtitle: "Led by Dr. Ranjith Kumar Manda (Chairman, JNTUH-JAC & State General Secretary)",
    description:
      "Aadhaar-based duplicate-free registration across every village and family in Telangana & Andhra Pradesh within 3 months through local coordination and central digital monitoring.",
    locationOrScope: "Every Village Across Telangana & Andhra Pradesh",
    scheduleOrBenefit: "3-Month Target • Aadhaar-Verified Drive",
    href: "/membership",
    ctaLabel: "Register Family Now",
  },
  {
    id: "prog-24x7-support",
    region: "central",
    category: "program",
    title: "24/7 Monitoring & Support Team — Problem Intake, Document Collection & Case Closure",
    subtitle: "Round-the-Clock Grievance Resolution Cell",
    description:
      "A dedicated 24/7 team recording rural and urban grievances, providing clear step-by-step guidance, collecting physical documents when necessary, and tracking cases to closure.",
    locationOrScope: "24/7 Digital Monitoring Desk",
    scheduleOrBenefit: "Intake to Final Resolution Follow-Up",
    href: "/complaints",
    ctaLabel: "Report an Issue",
  },
  {
    id: "scheme-free-insurance",
    region: "central",
    category: "scheme",
    title: "Free Family Insurance Policy Goal — Financial Security & Emergency Protection",
    subtitle: "Community Welfare Protection Initiative",
    description:
      "Providing registered Mala households with a free insurance protection goal designed for family financial resilience and emergency security.",
    locationOrScope: "Registered Families Across TG & AP",
    scheduleOrBenefit: "Financial Security & Emergency Protection",
    href: "/membership",
    ctaLabel: "Enroll Household",
  },
  {
    id: "prog-education-cell",
    region: "central",
    category: "program",
    title: "Education Cell — Higher Education, Scholarships & Career Mentorship for First-Gen Students",
    subtitle: "Student Empowerment & Career Cell",
    description:
      "Guiding university and school students on higher education admissions, scholarships, and structured career planning with special focus on First-Generation Students.",
    locationOrScope: "TG & AP Students (First-Generation Focus)",
    scheduleOrBenefit: "Academic & Career Counseling",
    href: "/about#digital-movement",
    ctaLabel: "Read Full Charter",
  },
];

export const DIGITAL_MOVEMENT_CHARTER_EN: DigitalMovementCharter = {
  badge: "Message from State General Secretary • Chairman, JNTUH-JAC",
  heading: "Mala Community Data & Development Digital Platform",
  leadQuotes: [
    "Instead of waiting for someone else to give us our community's data, we have taken a resolute decision to collect our own data—reliably, honestly, and systematically.",
    "For families in rural villages who cannot travel to Hyderabad to raise their concerns, we are launching a new digital portal that serves every village directly.",
  ],
  cards: [
    {
      id: "why-website",
      badge: "01 • Why This Portal?",
      title: "Why This Website?",
      subtitle: "How does this platform directly serve us? The facts:",
      points: [
        "Across sub-classification efforts so far, no committee has disclosed our community's actual population—yet classification is being implemented. That is the hard reality we all know.",
        "Voices from rural villages are not reaching decision centers—this digital platform is built to bridge that exact gap.",
      ],
      tone: "red",
    },
    {
      id: "core-objectives",
      badge: "02 • Objectives",
      title: "Core Platform Objectives",
      points: [
        "Aadhaar-based, duplicate-free community data collection",
        "Registration of every family and every village",
        "One unified platform for grievance recording & resolution",
        "A strong data foundation for future constitutional advocacy",
        "Moral & factual strength when speaking before government",
      ],
      tone: "blue",
    },
    {
      id: "registration-method",
      badge: "03 • Aadhaar Only",
      title: "Registration Process",
      subtitle: "Why registration requires an Aadhaar card:",
      points: [
        "Government-recognized official identity",
        "Eliminates duplicate or fake entries",
        "Gives legal credibility to collected community data",
      ],
      highlightNote:
        "Note: Our work does not end at registration—that is precisely where it begins.",
      tone: "gold",
    },
    {
      id: "support-24x7",
      badge: "04 • Round-the-Clock",
      title: "24/7 Monitoring & Support Team",
      subtitle: "A dedicated support team operates 24 hours a day:",
      points: [
        "Recording issues faced by community members",
        "Providing clear step-by-step guidance toward resolution",
        "Collecting supporting documents directly whenever needed",
        "Maintaining case follow-up right through to closure",
      ],
      tone: "green",
    },
    {
      id: "tg-ap-target",
      badge: "05 • 3-Month Mission",
      title: "TG & AP Registration Target",
      subtitle: "Every Mala household in Telangana & Andhra Pradesh — Timeline: 3 Months",
      points: [
        "Village-by-village enrollment planning",
        "Coordination through local representatives",
        "Centralized digital monitoring",
      ],
      highlightNote:
        "First complete, systematic community data registration in our history.",
      tone: "blue",
    },
    {
      id: "free-insurance",
      badge: "06 • Family Shield",
      title: "Free Insurance Policy",
      subtitle: "For every registered household:",
      points: [
        "Aiming for a free insurance policy for each registered family",
        "Financial safety & emergency crisis protection",
      ],
      tone: "green",
    },
    {
      id: "education-cell",
      badge: "07 • Education Cell",
      title: "Education Cell for Students",
      points: [
        "Higher education counseling & admissions guidance",
        "Comprehensive scholarship updates",
        "Structured career planning",
      ],
      highlightNote: "Special dedicated focus on First-Generation Students",
      tone: "gold",
    },
    {
      id: "modern-tech",
      badge: "08 • Technology",
      title: "Modern, Secure Web Platform",
      points: [
        "Engineered with modern web architecture",
        "Strong data security & member privacy safeguards",
        "Easy usability for rural citizens",
        "Fully mobile-friendly experience",
      ],
      tone: "blue",
    },
  ],
  visionHeading: "Our Vision",
  visionItems: [
    "Turning Data into Collective Strength",
    "Turning Grievances into Solutions",
    "Turning Registration into Empowerment",
    "Building a Permanent Platform for Community Development",
  ],
  closingStatements: [
    "This is not merely a website.",
    "This is our community's self-reliant data movement.",
    "This is the foundation for our future struggles and progress.",
    "This is a historic step forward for Mala community development.",
  ],
  signedByLabel: "Your Brother",
  signedName: "Dr. Ranjith Kumar Manda",
  signedRoles: [
    "Chairman, JNTUH-JAC",
    "State General Secretary, Mala Mahanadu",
  ],
};

export const VISION_MISSION_EN = {
  aboutHeading: "About the Mala Community",
  aboutDescription:
    "The Mala community is one of the major Scheduled Caste (SC) groups predominantly found in Andhra Pradesh and Telangana. Historically, the community faced social discrimination and economic marginalisation due to the traditional caste structure. Over time, Malas have made significant advancements in education, government jobs, politics, and various professional fields, becoming one of the more upwardly mobile Dalit sub-castes in the region.",
  orgHeading: "About Mala Mahanadu",
  orgDescription:
    "Mala Mahanadu is a prominent social organization dedicated to the welfare and empowerment of the Mala community. Founded with the vision of promoting social justice, education, and economic development, our organization has been at the forefront of advocating for the rights and interests of our community members across Telangana and beyond.",
  vision: {
    title: "Vision",
    description:
      "Mala Mahanadu envisions a socially just and equitable society where members of the Mala community can fully realise their constitutional rights and live with dignity, free from discrimination and social barriers.",
  },
  mission: {
    title: "Mission",
    description:
      "The mission of Mala Mahanadu is to mobilise and represent the Mala community through collective action, advocacy, and public engagement, while promoting education, economic empowerment, and social justice for all members.",
  },
};

export const KEY_ELEMENTS_EN = [
  {
    title: "Unity of Dalit Communities",
    description:
      "Fostering unity rather than internal fragmentation, especially between Malas and Madigas, for collective progress.",
  },
  {
    title: "Fair Distribution",
    description:
      "Ensuring reservation benefits are not monopolized by one sub-group but distributed fairly to uplift the entire disadvantaged community.",
  },
  {
    title: "Community Empowerment",
    description:
      "Encouraging education, employment, and greater socio-economic mobility through collective effort.",
  },
];

export const PILLAR_SHOWCASE_EN: PillarCardItem[] = [
  {
    id: "education",
    title: "Education & IT Empowerment",
    subtitle: "Higher Education & Careers",
    description: "Rural student scholarships, IT skilling programs, and guided career mentorship.",
    href: "/key-persons",
    ctaLabel: "Education Sector",
    image: SITE_ASSETS.pillarEducation,
    overlayClass: "bg-[#0747a6]",
  },
  {
    id: "farmer",
    title: "Farmer & Rural Welfare",
    subtitle: "Supporting Labour Families",
    description: "Welfare scheme access, land rights protection, and livelihood support for rural families.",
    href: "/about#key-elements",
    ctaLabel: "Farmer Welfare",
    image: SITE_ASSETS.pillarFarmer,
    overlayClass: "bg-[#d71920]",
  },
  {
    id: "women",
    title: "Women Empowerment & Dignity",
    subtitle: "Self-Help Development",
    description: "Economic self-reliance, community health camps, and legal protection helplines.",
    href: "/complaints",
    ctaLabel: "Women Welfare",
    image: SITE_ASSETS.pillarWomen,
    overlayClass: "bg-[#018141]",
  },
  {
    id: "youth",
    title: "Youth Development & Leadership",
    subtitle: "Public Service & Awareness",
    description: "Leadership workshops and civil/engineering job guidance for university youth.",
    href: "/membership",
    ctaLabel: "Youth Development",
    image: SITE_ASSETS.pillarYouth,
    overlayClass: "bg-[#1a1f37]",
  },
];

export const HISTORICAL_ACCORDIONS_EN: HistoricalAccordionItem[] = [
  {
    id: "our-mala-community",
    title: "Our Mala Community",
    subtitle: "Origins, labour heritage, and social resilience across the Telugu states",
    content: [
      "The Mala community is one of the largest Scheduled Caste groups in Andhra Pradesh and Telangana. Historically engaged in agriculture, village services, weaving, and civic trades, the community preserved deep solidarity despite systemic discrimination.",
      "Guided by social reformers and Dr. B.R. Ambedkar's constitutional vision, Mala families prioritized education, producing distinguished administrators, academicians, legal scholars, and community organizers.",
    ],
  },
  {
    id: "political-participation-and-activism",
    title: "Political Participation and Activism",
    subtitle: "From grassroots constitutional awakening to Mala Mahanadu",
    content: [
      "During the combined Andhra Pradesh era, Mala Mahanadu was established under Sri P.V. Rao Garu's visionary stewardship to defend equitable SC constitutional safeguards.",
      "Through peaceful demonstrations, legal petitions, student activism, and active district units, Mala Mahanadu continues championing social justice across political boundaries.",
    ],
  },
  {
    id: "social-and-economic-status-today",
    title: "Social and Economic Status Today",
    subtitle: "Educational mobility alongside ongoing rural livelihood challenges",
    content: [
      "While community youth have made strong strides in engineering, healthcare, law, and civil services, many rural households remain reliant on seasonal agricultural wage labour.",
      "Mala Mahanadu bridges this urban-rural gap through district welfare desks, scholarship awareness, and youth skill incubators.",
    ],
  },
  {
    id: "reservation-and-discrimination",
    title: "Reservation and Discrimination",
    subtitle: "Upholding constitutional articles 15, 16, and 17 and SC solidarity",
    content: [
      "Reservation is a constitutional safeguard of representation and self-respect—not merely an economic subsidy. Mala Mahanadu demands strict enforcement of SC/ST PoA safeguards, timely backlog recruitment, and fair distribution without fracturing Dalit unity.",
    ],
  },
  {
    id: "religious-and-cultural-practices",
    title: "Religious and Cultural Practices",
    subtitle: "Folk traditions integrated with Ambedkarite constitutional ethics",
    content: [
      "Regional folk art and festive traditions sit alongside Ambedkarite equality values across community life.",
      "Ambedkar Jayanti, Constitution Day, and annual Mahanadu conventions serve as key forums inspiring youth civic engagement.",
    ],
  },
];

export const TESTIMONIALS_EN: TestimonialItem[] = [];

export const INITIAL_POLL_EN = {
  question: "",
  questionTe: "",
  options: [] as PollOption[],
};

export const INITIAL_GALLERY_ITEMS_EN: GalleryMediaItem[] = [];

export const BANK_DETAILS_EN = {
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

export const DONATION_IMPACT_CARDS_EN = [
  {
    title: "Education",
    description: "Support scholarships and educational programs for deserving students",
  },
  {
    title: "Healthcare",
    description: "Fund medical camps and healthcare initiatives for community members",
  },
  {
    title: "Empowerment",
    description: "Enable skill development and economic independence programs",
  },
];

export const MEMBERSHIP_WHY_JOIN_EN = [
  {
    title: "Community Support",
    description: "Get support from a strong community network and access to resources",
  },
  {
    title: "Leadership Opportunities",
    description: "Develop leadership skills and contribute to community development",
  },
  {
    title: "Social Impact",
    description: "Be part of meaningful social change and empowerment initiatives",
  },
];

export const ORGANIZATION_OBJECTIVE_EN = {
  heading: "Organization's Objective",
  text: "Mala Mahanadu is a voluntary, non-profit organization working for the social, educational, economic, and political development of the Mala community.",
} as const;

export const CANCELLATION_RULES_EN = [
  "If a member engages in activities against the organization",
  "If a member causes disciplinary misconduct",
  "If a member undertakes actions that harm the reputation of the organization",
  "If a member fails to actively participate for a specified period (with prior notice)",
];

export const COMPLAINT_INFO_BULLETS_EN = [
  "All complaints are treated with strict confidentiality",
  "False or malicious complaints may lead to legal action",
  "We will contact you within 3-5 working days regarding your complaint",
  "Provide accurate contact information for follow-up",
  "Include all relevant details and supporting documents",
];

export const DESIGNATION_GROUPS_EN = [
  {
    label: "General Membership",
    items: ["Member"],
  },
  {
    label: "1. STATE-LEVEL ORGANISATIONAL POSITIONS",
    items: [
      "State President",
      "Working President",
      "State Chairman",
      "State Executive President",
      "State Vice Presidents (2–6)",
      "State General Secretary",
      "State Working General Secretaries",
      "State Organising Secretary",
      "State Joint Secretaries",
      "State Treasurer",
      "State Legal Advisor",
      "State Spokesperson",
      "State Media & IT In-Charge",
      "State Women Wing President",
      "State Youth Wing President",
      "State Student Wing President",
      "State Cultural / Intellectual Wing Head",
      "State Executive Committee Members",
    ],
  },
  {
    label: "2. DISTRICT-LEVEL ORGANISATIONAL POSITIONS",
    items: [
      "District President",
      "District Working President",
      "District Vice Presidents",
      "District General Secretary",
      "District Joint Secretaries",
      "District Organising Secretary",
      "District Treasurer",
      "District Legal Cell Convener",
      "District Media Coordinator",
      "District Women Wing President",
      "District Youth Wing President",
      "District Student Wing President",
      "District Executive Committee Members",
      "District Advisory Committee",
    ],
  },
  {
    label: "3. MANDAL / BLOCK-LEVEL ORGANISATIONAL POSITIONS",
    items: [
      "Mandal President",
      "Mandal Vice President",
      "Mandal General Secretary",
      "Mandal Joint Secretary",
      "Mandal Organising Secretary",
      "Mandal Treasurer",
      "Mandal Legal Cell Representative",
      "Mandal Media & IT Coordinator",
      "Mandal Women Wing President",
      "Mandal Youth Wing President",
      "Mandal Student Wing President",
      "Mandal Executive Members",
      "Village / Booth Coordinators (under Mandal)",
    ],
  },
  {
    label: "4. OPTIONAL GRASSROOT LEVEL (Village / Ward Level)",
    items: [
      "Village President",
      "Village Secretary",
      "Village Treasurer",
      "Village Committee Members",
    ],
  },
  {
    label: "5. TOP LEADERSHIP",
    items: [
      "National President",
      "National Working President",
      "National Chairman",
      "National Executive President",
      "National Chief Patron / Patron",
      "National Advisory Council Chairman",
    ],
  },
  {
    label: "6. CORE ADMINISTRATION (National)",
    items: [
      "National General Secretary",
      "National Working General Secretaries",
      "National Organising Secretary",
      "National Joint Secretaries",
      "National Treasurer",
      "National Chief Coordinator",
    ],
  },
  {
    label: "7. TOP CITY LEADERSHIP (Greater Hyderabad)",
    items: [
      "Greater Hyderabad President",
      "Greater Hyderabad Working President",
      "Greater Hyderabad Chairman",
      "Greater Hyderabad Executive President",
      "Greater Hyderabad Chief Patron / Advisor",
    ],
  },
  {
    label: "8. CORE ADMINISTRATION (Greater Hyderabad)",
    items: [
      "Greater Hyderabad General Secretary",
      "Greater Hyderabad Working General Secretaries",
      "Greater Hyderabad Organising Secretary",
      "Greater Hyderabad Joint Secretaries",
      "Greater Hyderabad Treasurer",
      "Greater Hyderabad Office Secretary",
    ],
  },
];

export const DESIGNATIONS_EN: string[] = DESIGNATION_GROUPS_EN.flatMap(
  (group) => group.items,
);

export const TELANGANA_DISTRICTS_EN: string[] = [
  "Adilabad",
  "Bhadradri Kothagudem",
  "Hyderabad",
  "Jagtial",
  "Jangaon",
  "Jayashankar Bhupalpally",
  "Jogulamba Gadwal",
  "Kamareddy",
  "Karimnagar",
  "Khammam",
  "Komaram Bheem Asifabad",
  "Mahabubabad",
  "Mahabubnagar",
  "Mancherial",
  "Medak",
  "Medchal-Malkajgiri",
  "Mulugu",
  "Nagarkurnool",
  "Nalgonda",
  "Narayanpet",
  "Nirmal",
  "Nizamabad",
  "Peddapalli",
  "Rajanna Sircilla",
  "Rangareddy",
  "Sangareddy",
  "Siddipet",
  "Suryapet",
  "Vikarabad",
  "Wanaparthy",
  "Warangal Rural",
  "Warangal Urban",
  "Yadadri Bhuvanagiri",
];

export const TELANGANA_MANDALS_BY_DISTRICT_EN: Record<string, string[]> = {
  Adilabad: ["Adilabad Rural", "Adilabad Urban", "Bela", "Bazarhathnoor", "Boath", "Gudihatnoor", "Ichoda", "Inderavelly", "Jainad", "Narnoor", "Tamsi", "Utnoor"],
  "Bhadradri Kothagudem": ["Kothagudem", "Palvancha", "Yellandu", "Bhadrachalam", "Manuguru", "Aswapuram", "Chandrugonda", "Dummugudem", "Gundala", "Julurupadu", "Laxmidevipalli", "Mulkalapalli", "Tekulapalli"],
  Hyderabad: ["Ameerpet", "Amberpet", "Asifnagar", "Bahadurpura", "Bandlaguda", "Charminar", "Golconda", "Himayatnagar", "Khairatabad", "Musheerabad", "Nampally", "Secunderabad", "Shaikpet", "Tirumalagiri"],
  Jagtial: ["Jagtial", "Korutla", "Metpally", "Dharmapuri", "Pegadapalli", "Gollapalli", "Mallial", "Ibrahimpatnam"],
  Jangaon: ["Jangaon", "Bachannapet", "Devaruppula", "Gundala", "Kodakandla", "Lingalaghanpur", "Narmetta", "Raghunathpalle"],
  "Jayashankar Bhupalpally": ["Bhupalpally", "Chityala", "Ghanpur", "Kataram", "Mahadevpur", "Malharrao", "Mogullapalle", "Regonda", "Tekumatla"],
  "Jogulamba Gadwal": ["Gadwal", "Alampur", "Dharur", "Ghattu", "Ieeja", "Kaloor Thimmandoddi", "Maldakal", "Manopad", "Waddepally"],
  Kamareddy: ["Kamareddy", "Banswada", "Bhiknoor", "Domakonda", "Gandhari", "Jukkal", "Lingampet", "Machareddy", "Madnoor", "Nagireddypet", "Nizamsagar", "Pitlam", "Sadashivanagar", "Yellareddy"],
  Karimnagar: ["Karimnagar", "Choppadandi", "Ellandakunta", "Gangadhara", "Ganneruvaram", "Huzurabad", "Jammikunta", "Kothapalli", "Manakondur", "Ramadugu", "Shankarapatnam", "Thimmapur"],
  Khammam: ["Khammam Urban", "Khammam Rural", "Bonakal", "Chinthakani", "Enkoor", "Kallur", "Kamepalli", "Konijerla", "Kusumanchi", "Madhira", "Mudigonda", "Nelakondapalli", "Penuballi", "Sathupalli", "Tallada", "Vemsoor", "Wyra"],
  "Komaram Bheem Asifabad": ["Asifabad", "Bejjur", "Chintalamanepally", "Dahegaon", "Jainoor", "Kagaznagar", "Kerameri", "Koutala", "Lingapur", "Penchikalpet", "Rebbena", "Sirpur (T)", "Sirpur (U)", "Tiryani", "Wankidi"],
  Mahabubabad: ["Mahabubabad", "Bayyaram", "Chinnagudur", "Danthalapalli", "Dornakal", "Gangaram", "Gudur", "Kesamudram", "Kuravi", "Maripeda", "Narsimhulapet", "Nellikudur", "Thorrur"],
  Mahabubnagar: ["Mahabubnagar", "Addakal", "Balanagar", "Bhoothpur", "Chinnachintakunta", "Devarakadra", "Gandeed", "Hanwada", "Jadcherla", "Koilkonda", "Midjil", "Moosapet", "Nawabpet", "Rajapur"],
  Mancherial: ["Mancherial", "Bellampalli", "Chennur", "Hajipur", "Jaipur", "Kasipet", "Kotapalli", "Mandamarri", "Nennal", "Tandur", "Vemanpalli"],
  Medak: ["Medak", "Alladurg", "Chegunta", "Chilpched", "Havelighanapur", "Kowdipalli", "Kulcharam", "Manoharabad", "Narsapur", "Papannapet", "Ramayampet", "Shankarampet"],
  "Medchal-Malkajgiri": ["Medchal", "Malkajgiri", "Alwal", "Quthbullapur", "Ghatkesar", "Keesara", "Shamirpet", "Uppal", "Bachupally"],
  Mulugu: ["Mulugu", "Eturnagaram", "Govindaraopet", "Kannaigudem", "Mangapet", "Tadvai", "Venkatapuram", "Wazeed"],
  Nagarkurnool: ["Nagarkurnool", "Achampet", "Amrabad", "Bijinapalle", "Charakonda", "Kalwakurthy", "Lingal", "Padara", "Telkapally", "Uppununthala", "Vangoor"],
  Nalgonda: ["Nalgonda", "Chandur", "Chityala", "Dameracherla", "Gurrampode", "Kangal", "Kattangur", "Miryalaguda", "Munugode", "Nakrekal", "Pedda Adiserla Pally", "Tirumalagiri", "Tripuraram"],
  Narayanpet: ["Narayanpet", "Damaragidda", "Kosgi", "Krishna", "Makthal", "Narva", "Utkoor"],
  Nirmal: ["Nirmal", "Basar", "Dilawarpur", "Kaddam", "Khanapur", "Mudhole", "Sarangapur", "Soan"],
  Nizamabad: ["Nizamabad Urban", "Nizamabad Rural", "Armoor", "Balkonda", "Bheemgal", "Bodhan", "Dichpalli", "Jakranpalli", "Morthad", "Navipet", "Renjal", "Varni", "Yedpalle"],
  Peddapalli: ["Peddapalli", "Manthani", "Ramagundam", "Sultanabad", "Odela", "Palakurthy"],
  "Rajanna Sircilla": ["Sircilla", "Gambhiraopet", "Thangallapalli", "Vemulawada", "Yellareddipet"],
  Rangareddy: ["Shamshabad", "Chevella", "Ibrahimpatnam", "Kandukur", "Maheshwaram", "Rajendranagar", "Serilingampally", "Shabad", "Yacharam"],
  Sangareddy: ["Sangareddy", "Ameenpur", "Andole", "Gummadidala", "Hathnoora", "Jharasangam", "Kandi", "Kondapur", "Munipally", "Nyalkal", "Patancheru", "Pulkal", "Raikode", "Sadashivpet", "Vatpally", "Zahirabad"],
  Siddipet: ["Siddipet", "Akbarpet-Bhoompally", "Cherial", "Doultabad", "Gajwel", "Husnabad", "Jagdevpur", "Koheda", "Maddur", "Markook", "Mulug", "Nangnoor", "Thoguta"],
  Suryapet: ["Suryapet", "Atmakur", "Chivvemla", "Huzurnagar", "Jajireddygudem", "Kodad", "Maddirala", "Mattampally", "Munagala", "Nereducherla", "Penpahad", "Thirumalagiri"],
  Vikarabad: ["Vikarabad", "Basheerabad", "Bomraspet", "Chevella", "Dharur", "Doma", "Kotepally", "Marpalle", "Mominpet", "Nawabpet", "Pargi", "Pudur", "Tandur"],
  Wanaparthy: ["Wanaparthy", "Amarchinta", "Atmakur", "Gopalpet", "Kothakota", "Madanapur", "Pebbair", "Revally", "Srirangapur"],
  "Warangal Rural": ["Warangal", "Atmakur", "Duggondi", "Geesugonda", "Khanapur", "Nallabelly", "Narsampet", "Parvathagiri", "Rayaparthy", "Sangem", "Shayampet"],
  "Warangal Urban": ["Hanamkonda", "Kazipet", "Subedari"],
  "Yadadri Bhuvanagiri": ["Bhongir", "Alair", "Athmakur", "Bibinagar", "Bommalaramaram", "Mothkur", "Rajapet", "Valigonda", "Yadagirigutta"],
};

export const MEMBERSHIP_STATES_EN: string[] = [
  "Telangana",
  "Andhra Pradesh",
];

export const ANDHRA_PRADESH_DISTRICTS_EN: string[] = [
  "Alluri Sitharama Raju",
  "Anakapalli",
  "Anantapur",
  "Annamayya",
  "Bapatla",
  "Chittoor",
  "Dr. B.R. Ambedkar Konaseema",
  "East Godavari",
  "Eluru",
  "Guntur",
  "Kakinada",
  "Krishna",
  "Kurnool",
  "Nandyal",
  "NTR (Vijayawada)",
  "Palnadu",
  "Parvathipuram Manyam",
  "Prakasam",
  "SPSR Nellore",
  "Srikakulam",
  "Sri Sathya Sai",
  "Tirupati",
  "Visakhapatnam",
  "Vizianagaram",
  "West Godavari",
  "YSR Kadapa",
];

export const ANDHRA_PRADESH_MANDALS_BY_DISTRICT_EN: Record<string, string[]> = {
  "Alluri Sitharama Raju": ["Paderu", "Araku Valley", "Chintapalli", "Rampachodavaram", "Addateegala", "Maredumilli", "G. Madugula", "Hukumpeta"],
  Anakapalli: ["Anakapalli", "Nakkapalli", "Narsipatnam", "Chodavaram", "Yelamanchili", "Parawada", "Payakaraopeta", "Sabbavaram"],
  Anantapur: ["Anantapur Urban", "Anantapur Rural", "Guntakal", "Tadipatri", "Rayadurgam", "Kalyandurg", "Gooty", "Uravakonda", "Singanamala"],
  Annamayya: ["Rayachoti", "Madanapalle", "Rajampet", "Pileru", "Thamballapalle", "Kodur", "Lakkireddypalle", "Valmikipuram"],
  Bapatla: ["Bapatla", "Chirala", "Repalle", "Addanki", "Parchur", "Vetapalem", "Karamchedu", "Martur"],
  Chittoor: ["Chittoor", "Kuppam", "Palamaner", "Punganur", "Nagari", "Gangadhara Nellore", "Puthalapattu", "Bangarupalyam"],
  "Dr. B.R. Ambedkar Konaseema": ["Amalapuram", "Ramachandrapuram", "Kothapeta", "Razole", "Mummidivaram", "P. Gannavaram", "Mandapeta", "Rayavaram"],
  "East Godavari": ["Rajahmundry Urban", "Rajahmundry Rural", "Kovvur", "Nidadavole", "Gopalapuram", "Kadiam", "Rajanagaram", "Devarapalli"],
  Eluru: ["Eluru", "Jangareddygudem", "Nuzvid", "Kaikaluru", "Chintalapudi", "Polavaram", "Kalidindi", "Denduluru"],
  Guntur: ["Guntur East", "Guntur West", "Mangalagiri", "Tenali", "Ponnur", "Tadepalli", "Prathipadu", "Pedakakani"],
  Kakinada: ["Kakinada Urban", "Kakinada Rural", "Peddapuram", "Pithapuram", "Tuni", "Samalkota", "Prathipadu", "Jaggampeta"],
  Krishna: ["Machilipatnam", "Gudivada", "Penamaluru", "Gannavaram", "Avanigadda", "Pamarru", "Pedana", "Vuyyuru"],
  Kurnool: ["Kurnool Urban", "Kurnool Rural", "Adoni", "Yemmiganur", "Alur", "Mantralayam", "Pattikonda", "Kodumur"],
  Nandyal: ["Nandyal", "Allagadda", "Banaganapalle", "Dhone", "Nandikotkur", "Srisailam", "Panyam", "Koilkuntla"],
  "NTR (Vijayawada)": ["Vijayawada City", "Vijayawada East", "Vijayawada West", "Nandigama", "Jaggayyapeta", "Tiruvuru", "Mylavaram", "Ibrahimpatnam"],
  Palnadu: ["Narasaraopet", "Chilakaluripet", "Piduguralla", "Sattenapalle", "Macherla", "Vinukonda", "Gurazala", "Krosuru"],
  "Parvathipuram Manyam": ["Parvathipuram", "Palakonda", "Salur", "Kurupam", "Balijipeta", "Seethampeta", "Veeraghattam"],
  Prakasam: ["Ongole", "Markapur", "Kanigiri", "Darsi", "Giddalur", "Kondapi", "Santhanuthalapadu", "Yerragondapalem"],
  "SPSR Nellore": ["Nellore Urban", "Nellore Rural", "Kavali", "Atmakur", "Kandukur", "Kovur", "Udayagiri", "Buchireddypalem"],
  Srikakulam: ["Srikakulam", "Amadalavalasa", "Ichchapuram", "Narasannapeta", "Palasa", "Pathapatnam", "Rajam", "Tekkali"],
  "Sri Sathya Sai": ["Puttaparthi", "Hindupur", "Dharmavaram", "Kadiri", "Penukonda", "Madakasira", "Bukkapatnam"],
  Tirupati: ["Tirupati Urban", "Tirupati Rural", "Chandragiri", "Srikalahasti", "Gudur", "Sullurpeta", "Venkatagiri", "Renigunta"],
  Visakhapatnam: ["Visakha East", "Visakha West", "Visakha South", "Visakha North", "Gajuwaka", "Bheemunipatnam", "Pendurthi", "Seethammadhara"],
  Vizianagaram: ["Vizianagaram", "Bobbili", "Cheepurupalli", "Gajapathinagaram", "Nellimarla", "Rajam", "Srungavarapukota"],
  "West Godavari": ["Bhimavaram", "Tanuku", "Tadepalligudem", "Narasapuram", "Palakollu", "Achanta", "Penugonda", "Undi"],
  "YSR Kadapa": ["Kadapa", "Proddatur", "Pulivendula", "Jammalamadugu", "Badvel", "Mydukur", "Kamalapuram", "Sidhout"],
};

export const ADMIN_STATES_EN = [
  "Telangana",
  "Andhra Pradesh",
  "Karnataka",
  "Tamil Nadu",
  "Maharashtra",
  "Delhi",
];

export const SEED_MEMBERS_EN: MemberRecord[] = [];

export const SEED_DONATIONS_EN: DonationRecord[] = [];

export const SEED_COMPLAINTS_EN: ComplaintRecord[] = [];

export const GOVERNMENT_SCHEMES_EN: GovernmentSchemeItem[] = [
  {
    id: "gs-ts-1",
    region: "telangana",
    category: "education",
    prefix: "ATTENTION:",
    headline:
      "TS-ePASS Post-Matric Scholarships & Full Tuition Fee Reimbursement Applications for Academic Year 2026–27",
    notificationNo: "Notification No. 01/TS-ePASS/2026",
    publishedDate: "10/12/2026",
    department: "Telangana Scheduled Castes Development Department",
    eligibility: "SC students domiciled in Telangana from Intermediate up to Ph.D; family annual income below ₹2 Lakh.",
    benefitSummary: "100% tuition fee reimbursement plus monthly mess and maintenance allowance via DBT.",
    requiredDocs: [
      "Aadhaar Card & TS-ePASS Application ID",
      "MeeSeva Caste & Income Certificates",
      "College Bonafide & Fee Receipt",
      "Aadhaar-linked Bank Passbook",
    ],
    officialUrl: "https://telanganaepass.cgg.gov.in/",
    officialPortalLabel: "Open TS-ePASS Portal",
  },
  {
    id: "gs-ts-2",
    region: "telangana",
    category: "education",
    prefix: "ATTENTION:",
    headline:
      "Ambedkar Overseas Vidya Nidhi — Up to ₹20 Lakh Scholarship Grant for Foreign Master's & Ph.D Studies",
    notificationNo: "Notification No. 14/SC-OVN/2026",
    publishedDate: "09/12/2026",
    department: "Telangana SC Overseas Education Cell",
    eligibility: "60%+ marks in degree/PG; valid GRE/IELTS/TOEFL score; annual family income under ₹5 Lakh.",
    benefitSummary: "Tuition grant up to ₹20 Lakh + one-way economy airfare + visa fee reimbursement.",
    requiredDocs: [
      "Foreign University Admission Offer Letter",
      "GRE / IELTS / TOEFL Scorecard",
      "Passport, Caste & Income Certificates",
    ],
    officialUrl: "https://telanganaepass.cgg.gov.in/",
    officialPortalLabel: "Apply via Vidya Nidhi Portal",
  },
  {
    id: "gs-ts-3",
    region: "telangana",
    category: "employment",
    prefix: "ATTENTION:",
    headline:
      "T-PRIDE & Telangana SC Corporation Self-Employment, Transport & MSME Subsidy Loan Applications",
    notificationNo: "Notification No. 22/TS-SCCFC/2026",
    publishedDate: "08/12/2026",
    department: "Telangana SC Cooperative Development Corporation",
    eligibility: "Unemployed SC youth and women aged 21–55 residing in Telangana.",
    benefitSummary: "60%–80% government subsidy support on approved self-employment and MSME unit cost.",
    requiredDocs: [
      "Project Report & Equipment Quotation",
      "Aadhaar, Caste, Income & Residence Proof",
      "Active Bank Account Details",
    ],
    officialUrl: "https://tsobmms.cgg.gov.in/",
    officialPortalLabel: "Open TSOBMMS Loan Portal",
  },
  {
    id: "gs-ts-4",
    region: "telangana",
    category: "education",
    prefix: "ATTENTION:",
    headline:
      "TS SC Study Circle — Free Residential Coaching for UPSC Civils, TGPSC Group-I, Group-II & Banking Exams",
    notificationNo: "Notification No. 09/TS-SC-Circle/2026",
    publishedDate: "07/12/2026",
    department: "Telangana SC Study Circle (Hyderabad & Regional Centres)",
    eligibility: "SC graduates with family annual income under ₹3 Lakh; selection through entrance screening.",
    benefitSummary: "Free classroom coaching, accommodation, meals, study material, and mock test series.",
    requiredDocs: [
      "Degree Marks Memo & Provisional Certificate",
      "Caste & Income Certificate",
      "Passport-size Photographs",
    ],
    officialUrl: "https://studycircle.cgg.gov.in/",
    officialPortalLabel: "Open SC Study Circle Portal",
  },
  {
    id: "gs-ts-5",
    region: "telangana",
    category: "housing",
    prefix: "SCHEME:",
    headline:
      "Indiramma Housing Scheme — ₹5 Lakh Financial Assistance for SC Families Without Permanent Houses",
    notificationNo: "G.O. No. 33/Housing/2026",
    publishedDate: "06/12/2026",
    department: "Telangana State Housing Corporation (Praja Palana)",
    eligibility: "Houseless SC families holding a white ration card; beneficiary verification via Gram Sabha.",
    benefitSummary: "₹5 Lakh stage-wise direct financial assistance credited straight into beneficiary bank account.",
    requiredDocs: [
      "White Ration Card & Aadhaar Card",
      "House-site Patta / Plot Document (if owned)",
      "Praja Palana Acknowledgement Number",
    ],
    officialUrl: "https://housing.telangana.gov.in/",
    officialPortalLabel: "Open Telangana Housing Portal",
  },
  {
    id: "gs-ts-6",
    region: "telangana",
    category: "education",
    prefix: "ATTENTION:",
    headline:
      "TSWREIS Telangana Social Welfare Residential Schools & Jr. Colleges Admissions (Class V to Intermediate)",
    notificationNo: "Notification TGCET-2026",
    publishedDate: "04/12/2026",
    department: "Telangana Social Welfare Residential Educational Institutions Society",
    eligibility: "Eligible SC students completing Class 4, 7, or 10 in Telangana.",
    benefitSummary: "100% free English-medium residential education, IIT-JEE/NEET coaching, books, uniform, and meals.",
    requiredDocs: [
      "Previous Class Study & Marks Certificate",
      "Caste & Income Certificates",
      "Date of Birth Certificate",
    ],
    officialUrl: "https://tswreis.ac.in/",
    officialPortalLabel: "Open TSWREIS Portal",
  },
  {
    id: "gs-ap-1",
    region: "andhra_pradesh",
    category: "education",
    prefix: "ATTENTION:",
    headline:
      "AP Jnanabhumi Post-Matric Scholarship, Full Fee Reimbursement & Hostel Allowance Registrations (2026–27)",
    notificationNo: "Notification No. 12/Jnanabhumi/2026",
    publishedDate: "10/12/2026",
    department: "Andhra Pradesh Social Welfare Department",
    eligibility: "SC students domiciled in Andhra Pradesh pursuing Polytechnic, Degree, Engineering, Medical, or PG courses.",
    benefitSummary: "Full college tuition reimbursement plus annual hostel and mess support up to ₹20,000.",
    requiredDocs: [
      "Aadhaar Card & AP Rice Card",
      "Secretariat Caste & Income Certificate",
      "CET Allotment Order & 75% Attendance",
    ],
    officialUrl: "https://jnanabhumi.ap.gov.in/",
    officialPortalLabel: "Open AP Jnanabhumi Portal",
  },
  {
    id: "gs-ap-2",
    region: "andhra_pradesh",
    category: "education",
    prefix: "ATTENTION:",
    headline:
      "AP Ambedkar Overseas Vidyadharana Scheme — ₹15–₹20 Lakh Foreign University Scholarship Applications",
    notificationNo: "Notification No. 18/AP-OVD/2026",
    publishedDate: "09/12/2026",
    department: "Andhra Pradesh Social Welfare Department",
    eligibility: "AP SC students admitted to QS-ranked international universities with GRE/IELTS/GMAT qualification.",
    benefitSummary: "₹15–₹20 Lakh tuition assistance based on QS ranking tier plus one-way airfare.",
    requiredDocs: [
      "Foreign University Admission Offer Letter",
      "Valid Passport & Visa Copy",
      "Degree Certificate, Caste & Income Proof",
    ],
    officialUrl: "https://jnanabhumi.ap.gov.in/",
    officialPortalLabel: "Open Vidyadharana Portal",
  },
  {
    id: "gs-ap-3",
    region: "andhra_pradesh",
    category: "employment",
    prefix: "ATTENTION:",
    headline:
      "AP SC Corporation (APSCFC / OBMMS) — Subsidized Loans for Youth Self-Employment, Vehicles & Agribusiness Units",
    notificationNo: "Notification No. 27/APSCFC/2026",
    publishedDate: "08/12/2026",
    department: "AP Scheduled Castes Cooperative Finance Corporation",
    eligibility: "Unemployed SC youth and self-employed applicants aged 21–50 in Andhra Pradesh.",
    benefitSummary: "Unit financing from ₹2 Lakh to ₹10 Lakh backed by 50%–60% government subsidy.",
    requiredDocs: [
      "Aadhaar, Caste & Income Certificates",
      "Driving License (for Transport Units)",
      "Bank Consent & Vendor Quotation",
    ],
    officialUrl: "https://apobmms.apcfss.in/",
    officialPortalLabel: "Open APSCFC OBMMS Portal",
  },
  {
    id: "gs-ap-4",
    region: "andhra_pradesh",
    category: "education",
    prefix: "ATTENTION:",
    headline:
      "APSC Study Circle — Free Coaching & Stipend for APPSC Group-I, Group-II, DSC & UPSC Civil Services",
    notificationNo: "Notification No. 06/AP-Circle/2026",
    publishedDate: "06/12/2026",
    department: "AP Scheduled Castes Welfare Department",
    eligibility: "SC graduates across Visakhapatnam, Vijayawada, Guntur, Tirupati & Kurnool centres.",
    benefitSummary: "Free expert classroom training, printed study material, and monthly study stipend.",
    requiredDocs: [
      "Graduation Marks & Provisional Certificate",
      "Caste & Income Certificate",
      "Aadhaar Card",
    ],
    officialUrl: "https://socialwelfare.ap.gov.in/",
    officialPortalLabel: "Open AP Welfare Portal",
  },
  {
    id: "gs-ap-5",
    region: "andhra_pradesh",
    category: "housing",
    prefix: "SCHEME:",
    headline:
      "AP Thalliki Vandanam Education Aid & Dr. B.R. Ambedkar Gurukulams (APSWREIS) Free Residential Admissions",
    notificationNo: "Notification No. 19/APSWREIS/2026",
    publishedDate: "05/12/2026",
    department: "AP Social Welfare Residential Educational Institutions & School Education Dept",
    eligibility: "SC students enrolled in Classes 1–12 across Andhra Pradesh schools and residential gurukulams.",
    benefitSummary: "Annual direct school support credited to mother's bank account + free boarding education in Gurukulams.",
    requiredDocs: [
      "Student Aadhaar & Mother Bank Passbook",
      "Study / Bonafide & Caste Certificate",
    ],
    officialUrl: "https://apswreis.apcfss.in/",
    officialPortalLabel: "Open AP Gurukulams Portal",
  },
  {
    id: "gs-nat-1",
    region: "central",
    category: "education",
    prefix: "ATTENTION:",
    headline:
      "National Scholarship Portal (NSP) — SC Post-Matric & Top Class Education Grants (IIT, IIM, AIIMS, NIT)",
    notificationNo: "Notification No. NSP-SC/2026–27",
    publishedDate: "10/12/2026",
    department: "Ministry of Social Justice & Empowerment, Government of India",
    eligibility: "SC students admitted to notified IIT/IIM/AIIMS/NIT institutions nationwide; family income under ₹8 Lakh.",
    benefitSummary: "Full non-refundable tuition fee + ₹45,000 annual book, laptop, and living allowance.",
    requiredDocs: [
      "NSP One-Time Registration (OTR) ID",
      "Institution Admission & Fee Verification",
      "Caste & Income Certificate",
    ],
    officialUrl: "https://scholarships.gov.in/",
    officialPortalLabel: "Open National Scholarship Portal",
  },
  {
    id: "gs-nat-2",
    region: "central",
    category: "education",
    prefix: "ATTENTION:",
    headline:
      "National Overseas Scholarship (NOS) for SC Students — Full Tuition & Airfare for Foreign Master's / Ph.D",
    notificationNo: "Notification No. NOS-MSJE/2026",
    publishedDate: "08/12/2026",
    department: "Ministry of Social Justice & Empowerment",
    eligibility: "Admitted to QS Top 500 foreign university; 60%+ prior academic score; age below 35 years.",
    benefitSummary: "100% tuition fee + $15,400/year living allowance + visa charges & round-trip airfare.",
    requiredDocs: [
      "Unconditional Offer from QS Top 500 University",
      "Degree / PG Mark Sheets",
      "Caste, Income & Valid Passport",
    ],
    officialUrl: "https://nosmsje.gov.in/",
    officialPortalLabel: "Open NOS Official Portal",
  },
  {
    id: "gs-nat-3",
    region: "central",
    category: "employment",
    prefix: "SCHEME:",
    headline:
      "Stand-Up India & NSFDC Concessional Bank Loans (₹10 Lakh to ₹1 Crore) for SC Entrepreneurs & Women Enterprises",
    notificationNo: "Circular No. SU-IND/SC/2026",
    publishedDate: "07/12/2026",
    department: "Department of Financial Services & NSFDC",
    eligibility: "SC individuals and women entrepreneurs aged 18+ starting greenfield manufacturing, trading, or services.",
    benefitSummary: "Concessional term & working-capital bank credit from ₹10 Lakh to ₹1 Crore with handholding support.",
    requiredDocs: [
      "Business Project Report & Udyam Registration",
      "Aadhaar, PAN & SC Caste Certificate",
    ],
    officialUrl: "https://www.standupmitra.in/",
    officialPortalLabel: "Open Stand-Up Mitra Portal",
  },
  {
    id: "gs-nat-4",
    region: "central",
    category: "welfare",
    prefix: "SCHEME:",
    headline:
      "PM-AJAY & SHRESHTA Program — SC Income-Generation Village Grants, Hostels & Free Class 9–12 CBSE Education",
    notificationNo: "Notification No. PMAJAY-2026",
    publishedDate: "05/12/2026",
    department: "Ministry of Social Justice & Empowerment",
    eligibility: "BPL SC families for livelihood grants and SHRESHTA-qualified SC students entering Class 9 or 11.",
    benefitSummary: "Up to ₹50,000 livelihood subsidy + full CBSE residential schooling fees for Classes 9–12.",
    requiredDocs: [
      "Aadhaar & BPL / Ration Card",
      "SC Caste Certificate",
      "SHRESHTA Admit Card (for students)",
    ],
    officialUrl: "https://pmajay.dosje.gov.in/",
    officialPortalLabel: "Open PM-AJAY Portal",
  },
];

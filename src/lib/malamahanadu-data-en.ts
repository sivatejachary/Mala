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
    handle: "@malamahanadu.org",
    href: "https://www.facebook.com/malamahanadu.org",
    color: "#1877F2",
    previewImage: SITE_ASSETS.bannerCampaign1,
    summary:
      "Daily community bulletins, Dr. Ambedkar Jayanti observances, district rallies, and Hyderabad headquarters updates.",
  },
  {
    id: "twitter",
    label: "X (Twitter)",
    handle: "@malamahanadu5",
    href: "https://x.com/malamahanadu5",
    color: "#111827",
    previewImage: SITE_ASSETS.heroBannerMahaDharna,
    summary:
      "Immediate responses on SC constitutional safeguards, reservation justice, student scholarships, and JAC programs.",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@malamahanadu_org",
    href: "https://www.instagram.com/malamahanadu_org/",
    color: "#E4405F",
    previewImage: SITE_ASSETS.posterMahaDharnaEn,
    summary:
      "Visual dispatches from Telangana & Andhra Pradesh district meetings, youth leadership camps, and welfare drives.",
  },
  {
    id: "youtube",
    label: "YouTube",
    handle: "@Malamahanadu-l5d",
    href: "https://www.youtube.com/@Malamahanadu-l5d",
    color: "#FF0000",
    previewImage: SITE_ASSETS.chennaiahRanjithRoster,
    summary:
      "Addresses by National President G. Chennaiah, Dr. Manda Ranjith Kumar, and official Mala Mahanadu video broadcasts.",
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
      { label: "Vision, Mission & Summary", href: "/about#vision-mission" },
      { label: "Core Activities", href: "/about#core-activities" },
      { label: "Historical Background", href: "/about#historical-background" },
    ],
  },
  {
    label: "Leadership",
    href: "/key-persons",
    children: [
      { label: "Key Persons", href: "/key-persons" },
      { label: "Important Persons", href: "/important-persons" },
      { label: "District Presidents", href: "/district-persons" },
      { label: "73 Designations", href: "/membership#designations" },
    ],
  },
  {
    label: "Media",
    href: "/gallery",
    children: [
      { label: "Social Media Updates", href: "/social-media" },
      { label: "Photo & Video Gallery", href: "/gallery" },
      { label: "Community News", href: "/#news-bulletins" },
      { label: "Mala Awareness & Knowledge Centre", href: "/knowledge-centre" },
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
      { label: "Track Application & Case", href: "/track" },
      { label: "File Complaint / Seek Help", href: "/complaints" },
      { label: "Mala Awareness & Knowledge Centre", href: "/knowledge-centre" },
      { label: "Support & Donations", href: "/donations" },
    ],
  },
  { label: "Track", href: "/track" },
  { label: "Admin", href: "/admin-login" },
];

export const TICKER_HEADLINES_EN: {
  id: string;
  label: string;
  href: string;
  region: "central" | "telangana" | "andhra_pradesh";
}[] = [
  {
    id: "maha-dharna-ticker",
    label:
      "SEVERE INJUSTICE IN MALA ROSTER ALLOCATION! Where Are Job Opportunities? Where Is Equal Share in Education? Allocate 2 Points to Malas in First 20 Roster Points! — Mala Maha Dharna (Dec 27, 2026 | Indira Park, Hyderabad)",
    href: "/#news-bulletins",
    region: "telangana",
  },
  {
    id: "maha-dharna-roster-ticker-2",
    label:
      "ROSTER TRUTH: Point 7 Gr-I | Pts 2 & 16 Gr-II | Point 22 Gr-III — ZERO Opportunities in First 20! We Want Our Share – Justice for Our Rights!",
    href: "/#social-campaign-kit",
    region: "telangana",
  },
  {
    id: "ap-mobilization-ticker",
    label:
      "Andhra Pradesh Coastal & Rayalaseema Conclave: Digital Membership Enrollment, Overseas Scholarship Support & Village Committee Strengthening",
    href: "/#news-bulletins",
    region: "andhra_pradesh",
  },
  {
    id: "simha-garjana-ticker",
    label:
      "\"Malala Simha Garjana\" Poster Unveiled at Tank Bund Ambedkar Statue by National President G. Chennaiah Ahead of Secunderabad Parade Ground Sabha",
    href: "/#news-bulletins",
    region: "telangana",
  },
  {
    id: "adilabad-ticker",
    label:
      "\"Mala Community Must Prepare for Another Movement\" — MLA Dr. Vivek Venkataswamy & G. Chennaiah Address Joint Adilabad District Conclave",
    href: "/#news-bulletins",
    region: "telangana",
  },
  {
    id: "jntuh-ticker",
    label:
      "JNTUH Non-Teaching SC Mala Employees Felicitated G. Chennaiah & State General Secretary Manda Ranjith Kumar After Grievance Assurance",
    href: "/#news-bulletins",
    region: "telangana",
  },
  {
    id: "ddp-t1",
    label:
      "Mala Community Data & Development Digital Platform — 3-Month Aadhaar-Verified Drive Across TG & AP & 24/7 Support Desk",
    href: "/#digital-movement",
    region: "central",
  },
];

export const HERO_SLIDES_EN: HeroSlideItem[] = [
  {
    id: "banner-maha-dharna-roster",
    title:
      "Severe Injustice to Malas in Roster Allocation! Allocate 2 Points in First 20 Roster Points! — Mala Maha Dharna (Dec 27, 2026)",
    image: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162588/malamahanadu/site-assets/hero-banner-en-roster-campaign.png",
    href: "/#news-bulletins",
    region: "telangana",
  },
  {
    id: "banner-maha-dharna",
    title:
      "Maha Dharna (Dec 27, 2026 | Indira Park, Hyderabad) — Correct the Injustice Done to Malas in Roster Point Allocation! Allocate 2 Points in First 20 Roster Points!",
    image: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162586/malamahanadu/site-assets/hero-banner-en-maha-dharna.png",
    href: "/#news-bulletins",
    region: "telangana",
  },
  {
    id: "banner-maha-dharna-demands",
    title:
      "We Demand Our Rights… We Reject Injustice! — 5 Key Demands & Dec 27 Indira Park Maha Dharna Call",
    image: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162584/malamahanadu/site-assets/hero-banner-en-demands-campaign.png",
    href: "/#social-campaign-kit",
    region: "telangana",
  },
  {
    id: "banner-1",
    title: "Mala Mahanadu — Digital ID Membership Drive (2026–2028)",
    image: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162562/malamahanadu/site-assets/hero-banner-en-1.png",
    href: "/membership",
    region: "central",
  },
  {
    id: "banner-ts",
    title: "Telangana Mala Mahanadu — 33 Districts Unity & Welfare Drive",
    image: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162589/malamahanadu/site-assets/hero-banner-en-ts.png",
    href: "/district-persons",
    region: "telangana",
  },
  {
    id: "banner-ap",
    title: "Andhra Pradesh Mala Mahanadu — Coastal & Rayalaseema Conclave",
    image: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162568/malamahanadu/site-assets/hero-banner-en-ap.png",
    href: "/district-persons",
    region: "andhra_pradesh",
  },
  {
    id: "banner-2",
    title: "Dalit Unity, Equal Rights & Constitutional Safeguards",
    image: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162565/malamahanadu/site-assets/hero-banner-en-2.png",
    href: "/key-persons",
    region: "central",
  },
  {
    id: "banner-3",
    title: "Education, Agriculture, Women's Dignity & Youth Jobs",
    image: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162566/malamahanadu/site-assets/hero-banner-en-3.png",
    href: "/about",
    region: "central",
  },
  {
    id: "banner-4",
    title: "Founder Legacy P.V. Rao — Donations, Grievances & QR Verification",
    image: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162567/malamahanadu/site-assets/hero-banner-en-4.png",
    href: "/donations",
    region: "central",
  },
];

export const NEWS_ARTICLES_EN: NewsArticle[] = [
  {
    id: "maha-dharna-roster-points-2026",
    slug: "maha-dharna-dec-27-2026-indira-park-roster-points-justice",
    title:
      "Severe Injustice to Malas in Roster Point Allocation! Where Are Job Opportunities? Where Is Equal Share in Education? — Allocate 2 Points in First 20!",
    category: "Maha Dharna • Main Headline",
    categoryColor: "red",
    date: "Dec 27, 2026 | Sunday",
    image: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162588/malamahanadu/site-assets/hero-banner-en-roster-campaign.png",
    posterImage: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162701/malamahanadu/site-assets/maha-dharna-roster-facts-en.png",
    excerpt:
      "Point 7 Gr-I, Points 2 & 16 Gr-II, Point 22 Gr-III — ZERO roster points for Group-III in the first 20 despite 5% reservation! Join Mala Maha Dharna on Dec 27, 2026 at Indira Park, Hyderabad.",
    body: [
      "Under Telangana State's SC sub-classification implementation, the notified roster point system inflicts severe injustice on the Mala community and its sub-sects.",
      "According to the government roster notification: • 7th Point – Group–I | • 2nd & 16th Points – Group–II | • 22nd Point – Group–III. That means ZERO representation for Group–III within the first 20 roster points!",
      "Although Malas and Mala sub-sects were allotted 5% reservation under Group–III, having no opportunity in the initial 20 recruitment roster points is causing deep alarm across students and job aspirants.",
      "Problems Caused by This Roster System: (1) Loss of initial roster opportunities in government recruitment. (2) Severe inequality in employment opportunities for unemployed Mala youth. (3) Serious uncertainty over whether the rightful 5% quota is being implemented effectively in higher and professional college admissions. (4) The government must publish transparent group-wise statistics detailing exact seats and jobs allotted to Mala students and youth.",
      "Our 5 Key Demands: (1) Allocate 2 roster points to Malas within the first 20 roster points. (2) Review the roster system and deliver justice to Malas. (3) Effectively enforce the 5% reservation in educational admissions. (4) Publicly disclose group-wise filled posts and admission numbers. (5) Conduct a comprehensive review of losses incurred by Mala students and unemployed youth.",
      "We demand our rights… we reject injustice! For Mala self-respect… for students' future… for unemployed youth jobs… Mala Maha Dharna on Dec 27, 2026 (Sunday) at Indira Park, Hyderabad. We Want Our Share – Justice for Our Rights!",
    ],
    author: "G. Chennaiah & Dr. Ranjith Kumar Manda • Mala Mahanadu",
    featured: true,
    region: "telangana",
  },
  {
    id: "maha-dharna-demands-charter-2026",
    slug: "maha-dharna-5-demands-charter-indira-park-dec-27",
    title:
      "We Demand Our Rights… We Reject Injustice! — 5 Key Demands & Impact Report for Dec 27 Mala Maha Dharna at Indira Park",
    category: "5 Key Demands",
    categoryColor: "gold",
    date: "Dec 27, 2026 | Sunday",
    image: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162584/malamahanadu/site-assets/hero-banner-en-demands-campaign.png",
    posterImage: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162691/malamahanadu/site-assets/maha-dharna-demands-en.png",
    excerpt:
      "For Mala self-respect, students' future, and unemployed youth jobs — charter of 4 problems & 5 core demands for Dec 27 Maha Dharna.",
    body: [
      "Mala Mahanadu is organizing a massive Mala Maha Dharna on Sunday, December 27, 2026 at Indira Park, Hyderabad for Mala self-respect, students' educational future, and youth employment.",
      "Key Demands: (1) Allocate 2 roster points to Malas within the first 20 roster points. (2) Review the roster policy and render justice to Malas. (3) Effectively implement 5% educational reservation.",
      "(4) Release complete group-wise data of jobs and admissions filled. (5) Conduct an immediate impact audit on losses faced by Mala youth and students.",
      "Come… Step forward together! Let us fight unitedly for Mala rights! We Want Our Share – Justice for Our Rights!",
    ],
    author: "Mala Mahanadu • National & State Leadership",
    featured: true,
    region: "telangana",
  },
  {
    id: "simha-garjana-poster-release",
    slug: "malala-simha-garjana-poster-release-tankbund",
    title: "\"Malala Simha Garjana\" Poster Unveiled at Tank Bund Ambedkar Statue Ahead of Secunderabad Parade Ground Sabha",
    category: "Public Sabha",
    categoryColor: "red",
    date: "Dec 1, 2024",
    image: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162728/malamahanadu/site-assets/media/simha-garjana-poster-tankbund.jpg",
    excerpt:
      "SC Vargeekarana Vyatireka Porata Samithi Chairman G. Chennaiah unveiled the Simha Garjana poster at Tank Bund Dr. Ambedkar Statue calling every village and district unit to assemble.",
    body: [
      "The poster for \"Malala Simha Garjana\" was officially unveiled at the Dr. B.R. Ambedkar Statue on Tank Bund, Hyderabad ahead of the December 1, 2024 grand public meeting at Secunderabad Parade Grounds by G. Chennaiah, Chairman of the SC Classification Anti-Struggle Committee.",
      "Speaking on the occasion, G. Chennaiah stated that the gathering reflects the self-respect, dignity, and constitutional equality of the Mala community and called upon families from every village, mandal, town, and district to attend in full strength.",
      "Co-Chairman Dr. Ranjith Kumar Manda, Cheruku Ramchander, Pavan, Mahesh, and Raju Ravi participated in the poster release as part of the ongoing democratic movement opposing unilateral SC sub-classification.",
    ],
    author: "Mala Mahanadu Media Cell",
    featured: true,
    region: "telangana",
  },
  {
    id: "jntuh-non-teaching-meeting",
    slug: "jntuh-non-teaching-sc-mala-employees-meeting",
    title: "G. Chennaiah Meets JNTUH Non-Teaching SC Mala Employees, Assures Grievance Resolution & Receives Felicitation",
    category: "Employee Solidarity",
    categoryColor: "blue",
    date: "Dec 2024",
    image: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162713/malamahanadu/site-assets/media/jntuh-staff-felicitation.jpg",
    excerpt:
      "SC Division Struggle Committee Chairman & National President G. Chennaiah and State General Secretary Dr. Manda Ranjith Kumar engaged JNTUH non-teaching employees and pledged action on service issues.",
    body: [
      "SC Division Struggle Committee Chairman and Mala Mahanadu National President G. Chennaiah held an interactive meeting with JNTUH non-teaching employees, carefully reviewing grievances faced by SC Mala staff members and assuring concrete follow-up.",
      "He urged all JNTUH non-teaching employees to attend the December 1 Malala Simha Garjana public sabha, drawing unanimous support from the university employee representatives.",
      "Concluding the meeting, staff representatives honoured G. Chennaiah with a shawl and bouquet and expressed confidence in Mala Mahanadu's expanding service mission alongside Co-Chairman and State General Secretary Dr. Manda Ranjith Kumar.",
    ],
    author: "JNTUH - JAC & Mala Mahanadu",
    featured: true,
    region: "telangana",
  },
  {
    id: "adilabad-vivek-venkataswamy-meeting",
    slug: "adilabad-district-mala-associations-meeting-vivek-venkataswamy",
    title: "\"Mala Community Must Prepare for Another Movement\" — MLA Dr. Gaddam Vivek Venkataswamy & G. Chennaiah in Adilabad",
    category: "Constitutional Rights",
    categoryColor: "red",
    date: "Dec 2024",
    image: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162724/malamahanadu/site-assets/media/ranabheri-stage-turban.jpg",
    excerpt:
      "At the Joint Adilabad District Mala Associations conclave chaired by Koppula Ramesh, Chief Guest MLA Dr. Vivek Venkataswamy and JAC Chairman G. Chennaiah sounded a united call to defend the Constitution.",
    body: [
      "Chennur MLA Dr. Gaddam Vivek Venkataswamy declared that Ambedkarite Malas will never tolerate any attempt against the Indian Constitution. Addressing the expanded Joint Adilabad District Mala Associations conclave at Mala Sankshama Bhavan, Adilabad as Chief Guest, he urged everyone to unite against plots aimed at dividing Dalits and weakening constitutional safeguards.",
      "Mala Mahanadu National President and JAC Chairman G. Chennaiah recalled conducting the Simha Garjana rally for Mala unity under Dr. Vivek's leadership, criticizing double standards in political commentary and calling for accountability on constitutional promises and Ambedkar's dignity.",
      "Chaired by Koppula Ramesh, the conclave featured speeches by Convener Sarvaiah, Working Chairmen Burugula Venkateswarlu, Pilli Balaraju, Gopozu Ramesh, M. Laxminarayana, M. Bhaskar, Ravi, Mekala Mallanna, and Dr. Ranjith Kumar.",
    ],
    author: "Joint Adilabad District Mala Associations",
    featured: true,
    region: "telangana",
  },
  {
    id: "ddp-launch",
    slug: "mala-community-digital-data-development-platform",
    title: "Mala Community Data & Development Digital Platform Launch — Every Village, Every Family",
    category: "Digital Movement",
    categoryColor: "blue",
    date: "Dec 11, 2026",
    image: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162719/malamahanadu/site-assets/media/press-media-ranjith.jpg",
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
    image: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162730/malamahanadu/site-assets/media/telangana-executive-meet.jpg",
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
    image: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162709/malamahanadu/site-assets/media/community-roundtable.jpg",
    excerpt:
      "A dedicated round-the-clock support team logging member issues, providing clear guidance, collecting documents directly when required, and following through to closure.",
    body: [
      "A specially constituted monitoring and support team operates 24/7 to log grievances from every village and town across both Telugu states.",
      "Applicants can track exactly where their application stands, who is reviewing it, and what action has been taken—while personal and medical records remain strictly private.",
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
    image: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162708/malamahanadu/site-assets/media/community-certificate-honour.jpg",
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
  {
    id: "ap-mobilization-drive",
    slug: "andhra-pradesh-coastal-rayalaseema-unity-drive",
    title: "Andhra Pradesh Coastal & Rayalaseema Conclave: Membership, Jnanabhumi Scholarship Aid & Village Units",
    category: "Andhra Pradesh",
    categoryColor: "green",
    date: "Dec 2026",
    image: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162711/malamahanadu/site-assets/media/crane-garland-welcome.jpg",
    excerpt:
      "Expanding grassroots village and mandal units across Andhra Pradesh while guiding students on overseas scholarships, SC Corporation credit, and grievance tracking.",
    body: [
      "Mala Mahanadu district committees across Coastal Andhra and Rayalaseema are actively coordinating household data enrollment, student scholarship support, and farmer grievance redressal.",
      "Families across Andhra Pradesh can submit education, employment, agriculture, or medical requests online and track real-time action privately.",
    ],
    author: "Andhra Pradesh Mala Mahanadu Unit",
    featured: true,
    region: "andhra_pradesh",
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
    id: "p-koteswara-rao",
    name: "P. Koteswara Rao",
    role: "President – Govt. Employees Association, Mala Mahanadu",
    shortRole: "Govt. Employees Assoc. President",
    image: SITE_ASSETS.koteswaraRao,
    snippet:
      "Representing and advocating for government and public-sector employee rights, roster safeguards, promotion parity, and welfare.",
    cardSummary:
      "Representing and advocating for government employee rights, roster safeguards, and welfare.",
    location: "Hyderabad, Telangana",
    phone: "+91 63039 77720",
    email: "info@malamahanadu.org",
    region: "central",
    modalSections: [
      {
        heading: "Government Employee Rights & Representation",
        paragraphs: [
          "P. Koteswara Rao unites central and state government, PSU, banking, and railway employees under the Mala Mahanadu Govt. Employees Association banner.",
        ],
      },
      {
        heading: "Key Priorities",
        bullets: [
          "Safeguarding constitutional reservation rosters in recruitment and promotions.",
          "Providing service-rule advisory and legal assistance for government employee members.",
          "Supporting rural student scholarships and hostel welfare through employee chapters.",
        ],
      },
    ],
  },
  {
    id: "bhaindla-srinivas",
    name: "Bhaindla Srinivas",
    role: "President – Greater Hyderabad, Mala Mahanadu",
    shortRole: "Greater Hyderabad President",
    image: SITE_ASSETS.bhaindlaSrinivas,
    snippet:
      "Born on 12 December 1981 in the heart of Hyderabad, Bhaindla Srinivas (B.A.) is a leader shaped by struggle, compassion, and an unshakable commitment to the SC Mala community.",
    cardSummary:
      "From Division President and Greater Hyderabad Vice President to President – Greater Hyderabad, protecting the rights, voices, and dreams of thousands.",
    location: "Banjara Hills, Hyderabad",
    email: "hyderabad@malamahanadu.org",
    region: "telangana",
    modalSections: [
      {
        heading: "Early Life & Roots",
        paragraphs: [
          "Bhaindla Srinivas, born on 12 December 1981 in the heart of Hyderabad, is a leader shaped by struggle, compassion, and an unshakable commitment to his community. Rising from humble beginnings, he carries the strength and dignity of the SC Mala community with pride, transforming every challenge into a stepping stone for collective upliftment.",
          "With a B.A. qualification and a life rooted in the values of justice and self-respect, he has dedicated himself to the service of people.",
        ],
      },
      {
        heading: "Leadership Journey",
        paragraphs: [
          "His journey through roles such as Division President, Greater Hyderabad Vice President, and now President of Greater Hyderabad Mala Mahanadu, reflects not just leadership — but a heartfelt mission to protect the rights, voices, and dreams of thousands.",
        ],
        bullets: [
          "Date of Birth: 12 December 1981 • Birthplace: Hyderabad (Banjara Hills)",
          "Qualification: B.A.",
          "Height: 5.6 ft • Blood Group: O+Ve",
          "Leadership Path: Division President → Greater Hyderabad Vice President → President – Greater Hyderabad, Mala Mahanadu",
        ],
      },
      {
        heading: "Banjara Hills Pride & Community Spirit",
        paragraphs: [
          "A proud son of Banjara Hills, standing 5.6 ft tall with an unwavering spirit, Srinivas believes in lifting others as he climbs. His O+Ve blood group mirrors the positivity he carries into every struggle, every movement, and every community cause.",
        ],
      },
      {
        heading: "Torchbearer of Mala Self-Respect & Unity",
        intro: "To many, he is not just a leader —",
        bullets: [
          "He is a symbol of hope.",
          "He is a voice for the voiceless.",
          "A strength for the oppressed.",
          "A torchbearer of Mala self-respect and unity.",
        ],
        closing:
          "With courage in his heart and service in his soul, Bhaindla Srinivas continues to fight for dignity, equality, and a brighter future for every Mala family.",
      },
    ],
  },
];

export const IMPORTANT_PERSONS_EN: KeyLeader[] = [
  {
    id: "v-sudhakar",
    name: "V. Sudhakar",
    role: "President – Youth Wing, Mala Mahanadu",
    shortRole: "Youth Wing President",
    image: SITE_ASSETS.vSudhakar,
    snippet:
      "Leading Mala Mahanadu's Youth Wing to mobilize students and young leaders for education access, employment justice, and community upliftment.",
    cardSummary:
      "Leading youth mobilization, career awareness, and constitutional rights advocacy.",
    location: "Hyderabad, Telangana",
    email: "info@malamahanadu.org",
    region: "central",
    modalSections: [
      {
        heading: "Youth Wing Leadership",
        paragraphs: [
          "V. Sudhakar serves as President of the Mala Mahanadu Youth Wing, inspiring students, young professionals, and grassroots youth activists under Dr. B. R. Ambedkar's ideals.",
        ],
      },
      {
        heading: "Key Initiatives",
        bullets: [
          "Organizing youth awareness drives on employment, competitive exams, and skill development.",
          "Mobilizing youth solidarity for constitutional safeguards and reservation roster parity.",
          "Strengthening Youth Wing coordination across mandals, districts, and campuses.",
        ],
      },
    ],
  },
  {
    id: "m-sarla",
    name: "M. Sarla",
    role: "President – Women's Wing, Mala Mahanadu",
    shortRole: "Women's Wing President",
    image: SITE_ASSETS.mSarla,
    snippet:
      "Leading Mala Mahanadu's Women's Wing with commitment to women's dignity, education, self-reliance, and social justice across communities.",
    cardSummary:
      "Championing women's empowerment, safety, education, and welfare outreach.",
    location: "Hyderabad, Telangana",
    email: "info@malamahanadu.org",
    region: "central",
    modalSections: [
      {
        heading: "Women's Wing Leadership",
        paragraphs: [
          "M. Sarla serves as President of the Mala Mahanadu Women's Wing, advancing women's leadership participation, legal awareness, education, and family welfare across the community.",
        ],
      },
      {
        heading: "Key Initiatives",
        bullets: [
          "Conducting awareness programs on women's rights, safety, and self-respect.",
          "Connecting families with self-help groups, livelihood support, and SC welfare schemes.",
          "Promoting girls' education, community health camps, and women's leadership solidarity.",
        ],
      },
    ],
  },
];

export const DISTRICT_PRESIDENTS_EN: DistrictPresident[] = [];

export const REGIONAL_INITIATIVES_EN: RegionalInitiativeItem[] = [
  {
    id: "event-maha-dharna-dec27",
    region: "telangana",
    category: "event",
    title:
      "Maha Dharna: Correct the Injustice in Mala Roster Point Allocation! Allocate 2 Points in First 20 Roster Points!",
    subtitle: "Our Rights – Our Share – Our Self-Respect! | Fight Unitedly",
    description:
      "Grand protest at Indira Park, Hyderabad demanding immediate rectification of roster point injustice under Telangana SC classification and allocation of 2 rightful roster points to Malas within the first 20 roster points.",
    locationOrScope: "Indira Park, Hyderabad",
    scheduleOrBenefit: "Date: 27 December 2026 | Sunday",
    href: "/#news-bulletins",
    ctaLabel: "View Main Headline & Poster",
  },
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
  faqHeading: "Frequently Asked Questions & Answers (8 Key Questions)",
  faqHint: "Click any question below to view the answer",
  cards: [
    {
      id: "why-website",
      badge: "Q01 • Need",
      title: "1. Why This Website? How Does It Directly Benefit Our Community?",
      subtitle: "The facts:",
      points: [
        "Across sub-classification efforts so far, no committee has disclosed our community's actual population—yet classification is being implemented. That is the hard reality we all know.",
        "Voices from rural villages are not reaching decision centers—this digital platform is built to bridge that exact gap.",
      ],
      tone: "red",
    },
    {
      id: "core-objectives",
      badge: "Q02 • Objectives",
      title: "2. What Are the Core Objectives of This Website?",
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
      badge: "Q03 • Aadhaar Only",
      title: "3. How Does Registration Work and Why Is Aadhaar Required?",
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
      badge: "Q04 • 24/7 Support",
      title: "4. How Does the 24/7 Monitoring & Support Team Help Families?",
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
      badge: "Q05 • 3-Month Mission",
      title: "5. What Is the TG & AP Registration Target and Timeline?",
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
      badge: "Q06 • Family Shield",
      title: "6. How Will the Free Insurance Policy Protect Registered Families?",
      subtitle: "For every registered household:",
      points: [
        "Aiming for a free insurance policy for each registered family",
        "Financial safety & emergency crisis protection",
      ],
      tone: "green",
    },
    {
      id: "education-cell",
      badge: "Q07 • Education Cell",
      title: "7. What Support Does the Education Cell Offer to Students?",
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
      badge: "Q08 • Technology",
      title: "8. How Secure and Accessible Is This Modern Platform?",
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
  aboutHeading: "About Mala Community",
  aboutDescription:
    "The Mala community constitutes one of the largest Scheduled Caste populations across Telangana and Andhra Pradesh, united in defending constitutional safeguards, educational mobility, and social dignity.",
  orgHeading: "Mala Mahanadu",
  orgDescription:
    "Mala Mahanadu — A powerful public movement dedicated to fighting tirelessly for the dignity, constitutional rights, and overall advancement of the Mala community. Equality, Education, Justice, and Political Strength are our guiding values — organized struggle shapes the future of our community.",
  vision: {
    title: "Vision",
    description:
      "Building an India rooted in equality, social justice, and constitutional values — where every individual of the Mala community can develop their talent with equal opportunities in education, employment, political strength, and social dignity.",
  },
  mission: {
    title: "Mission",
    description:
      "Sustained struggle for the constitutional rights, reservations, and equal opportunities of the Mala community while empowering youth through education, employment, and Bahujan solidarity.",
  },
  missionPoints: [
    "Sustained struggle for the constitutional rights, reservations, and equal opportunities of the Mala community.",
    "Empowering youth through quality education, employment, and skill development.",
    "Raising a strong collective public voice against injustice, inequality, and deprivation.",
    "Organizing the community politically, economically, and socially toward holistic progress.",
    "Presenting concrete policy proposals to governments on SC affairs and Mala community issues to secure timely solutions.",
    "Strengthening Bahujan movements and safeguarding democratic and constitutional values.",
  ],
  summaryTitle: "Summary",
  summaryDescription:
    "Mala Mahanadu — A powerful people's movement fighting continuously for the dignity, rights, and advancement of the Mala community. Equality, education, justice, and political strength are our core values — united struggle shapes our community's future.",
};

export const CORE_ACTIVITIES_EN: CoreActivityGroup[] = [
  {
    id: "awareness-movements",
    badge: "01",
    title: "Awareness & Movements",
    bullets: [
      "Awareness programs on constitutional rights, reservations, and social justice",
      "Dharnas, massive public meetings, rallies, and civic demand campaigns",
      "Immediate response against caste discrimination, injustice, and atrocities",
    ],
  },
  {
    id: "education-youth",
    badge: "02",
    title: "Education & Youth Empowerment",
    bullets: [
      "Academic guidance and mentorship through the Student Wing",
      "Scholarship, competitive coaching, and career guidance programs",
      "Youth Federation leadership and campus outreach activities",
    ],
  },
  {
    id: "social-service",
    badge: "03",
    title: "Social Service Programs",
    bullets: [
      "Healthcare, employment, and skill-development camps",
      "Direct welfare support for poor and marginalized families",
      "Women empowerment and self-reliance initiatives",
    ],
  },
  {
    id: "legal-battles",
    badge: "04",
    title: "Legal & Constitutional Advocacy",
    bullets: [
      "Court petitions, legal representations, and formal memorandums to governments",
      "Legal action safeguarding SC reservations, education-employment justice, and land rights",
    ],
  },
  {
    id: "organizational-building",
    badge: "05",
    title: "Organizational Building",
    bullets: [
      "Mobilization across state, district, mandal, and village committees",
      "Aadhaar-verified community membership and data drives",
      "Structured coordination across elders, youth, and women's wings",
    ],
  },
];

export const KNOWLEDGE_CENTRE_ARTICLES_EN: KnowledgeCentreArticle[] = [
  {
    id: "kc-constitutional-rights",
    category: "rights",
    badge: "Constitutional Rights",
    title: "SC Constitutional Safeguards: Articles 15, 16, 17, 338 & Classification Awareness",
    summary:
      "Essential reference covering constitutional reservation provisions, abolition of untouchability, National Commission for SCs, and SC/ST Atrocities Prevention remedies.",
    keyPoints: [
      "Articles 15(4) & 16(4): Equitable representation in higher education and public employment.",
      "SC/ST (PoA) Act 1989: Immediate FIR protection and legal redressal against discrimination.",
      "United advocacy demanding transparent population metrics before any sub-classification.",
    ],
    actionLabel: "Seek Legal / Rights Support",
    actionHref: "/complaints",
  },
  {
    id: "kc-education-cell",
    category: "education",
    badge: "Education Cell",
    title: "Student Scholarships (ePASS, Jnanabhumi, Overseas Aid) & First-Gen Career Roadmap",
    summary:
      "Step-by-step guidance from Intermediate through PhD and international admissions, fee reimbursement, and UPSC/group exam coaching schemes.",
    keyPoints: [
      "Telangana ePASS & Dr. B.R. Ambedkar Overseas Vidya Nidhi grants up to ₹20 Lakh.",
      "Andhra Pradesh Post-Matric Jnanabhumi Vidya & Vasathi Deevena application helpdesk.",
      "Central PM-AJAY, SHRESHTA, and NSFDC coaching mentorship for first-generation students.",
    ],
    actionLabel: "Request Education Aid",
    actionHref: "/complaints",
  },
  {
    id: "kc-application-tracking",
    category: "legal",
    badge: "Privacy & Tracking",
    title: "Privacy-First Case & Application Tracking: Transparent Action Without Exposing PII",
    summary:
      "Whether a student seeks a scholarship, youth seeks job assistance, farmers flag land/crop grievances, or families seek medical support—track exact committee stage privately.",
    keyPoints: [
      "Every submission issues a unique Reference ID (e.g., MM-CMP-2026-...) for secure lookup.",
      "Displays current review stage, assigned committee/unit, and latest official action taken.",
      "Personal identity details, phone numbers, and medical notes are strictly redacted from public search.",
    ],
    actionLabel: "Track an Application Now",
    actionHref: "/track",
  },
  {
    id: "kc-digital-data-charter",
    category: "data",
    badge: "Digital Movement",
    title: "Mala Community Digital Data Platform: 3-Month TG & AP Registration & Family Protection",
    summary:
      "Duplicate-free Aadhaar-verified household enumeration backed by a 24/7 monitoring desk and our free family insurance goal.",
    keyPoints: [
      "Legally valid Aadhaar-based census building moral and factual strength in policy dialogues.",
      "24/7 support team helping rural households collect documents and follow through to closure.",
      "Committed toward free emergency insurance security for every registered household.",
    ],
    actionLabel: "Complete Family Enrollment",
    actionHref: "/membership",
  },
];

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
  question:
    "Will you attend the December 27, 2026 Mala Maha Dharna meeting at Indira Park, Hyderabad to make it a grand success?",
  questionTe:
    "డిసెంబర్ 27, 2026న హైదరాబాద్ ఇందిరా పార్క్‌లో జరిగే మాలల మహా ధర్నా సభను విజయవంతం చేయడానికి మీరు హాజరవుతున్నారా?",
  options: [
    {
      id: "dec27-attend-yes",
      label: "Yes — I Will Attend",
      labelEn: "Yes — I Will Attend",
      votes: 0,
    },
    {
      id: "dec27-attend-no",
      label: "No — Not Attending",
      labelEn: "No — Not Attending",
      votes: 0,
    },
  ] as PollOption[],
};

export const GOOGLE_FORMS_EN: GoogleFormItem[] = [];

export const AD_BANNERS_EN: AdBannerItem[] = [];

export const INITIAL_GALLERY_ITEMS_EN: GalleryMediaItem[] = [
  {
    id: "gal-roster-facts-poster-2026",
    type: "image",
    title:
      "Roster Point Injustice Campaign Poster (G. Chennaiah & Dr. Ranjith Kumar) — Zero Group-III Points in First 20!",
    category: "Rallies",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162588/malamahanadu/site-assets/hero-banner-en-roster-campaign.png",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162701/malamahanadu/site-assets/maha-dharna-roster-facts-en.png",
    date: "Dec 27, 2026 | Sunday",
    description:
      "Point 7 Gr-I, Points 2 & 16 Gr-II, Point 22 Gr-III — official social campaign poster demanding 2 roster points for Malas in first 20.",
    region: "central",
  },
  {
    id: "gal-roster-demands-poster-2026",
    type: "image",
    title:
      "Mala Maha Dharna 4 Problems & 5 Key Demands Poster — Dec 27, 2026 | Indira Park, Hyderabad",
    category: "Rallies",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162584/malamahanadu/site-assets/hero-banner-en-demands-campaign.png",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162691/malamahanadu/site-assets/maha-dharna-demands-en.png",
    date: "Dec 27, 2026 | Sunday",
    description:
      "We Demand Our Rights… We Reject Injustice! Charter of 5 key demands for students, unemployed youth, and Mala self-respect.",
    region: "central",
  },
  {
    id: "gal-chennaiah-ranjith-roster-call",
    type: "image",
    title:
      "Mala Maha Dharna Campaign Call — National President G. Chennaiah & State General Secretary Dr. Ranjith Kumar Manda",
    category: "Leadership",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162707/malamahanadu/site-assets/media/chennaiah-ranjith-roster-call.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162707/malamahanadu/site-assets/media/chennaiah-ranjith-roster-call.jpg",
    date: "Dec 2026",
    description:
      "Calling Mala families, students, and unemployed youth across Telangana to assemble on Dec 27 at Indira Park demanding 2 roster points in the first 20.",
    region: "central",
  },
  {
    id: "gal-maha-dharna-poster-2026",
    type: "image",
    title:
      "Maha Dharna Official Poster (27 Dec 2026 • Indira Park, Hyderabad) — Allocate 2 Roster Points to Malas in First 20!",
    category: "Rallies",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162586/malamahanadu/site-assets/hero-banner-en-maha-dharna.png",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162695/malamahanadu/site-assets/maha-dharna-poster-en.png",
    date: "27 Dec 2026 | Sunday",
    description:
      "Correct the injustice in roster point allocation! Our Rights – Our Share – Our Self-Respect!",
    region: "central",
  },
  {
    id: "gal-simha-garjana-rally-video",
    type: "video",
    title: "Mala Mahanadu Mass Rally & Simha Garjana Live Coverage (HD Video)",
    category: "Videos",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162724/malamahanadu/site-assets/media/ranabheri-stage-turban.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/video/upload/f_auto,q_auto/v1797162768/malamahanadu/site-assets/videos/mala-mahanadu-rally.mp4",
    date: "Dec 2024",
    description:
      "Stage address by National President G. Chennaiah and surging community solidarity rally footage.",
    region: "telangana",
  },
  {
    id: "gal-tankbund-poster",
    type: "image",
    title: "Malala Simha Garjana Poster Unveiling at Tank Bund Ambedkar Statue",
    category: "Rallies",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162728/malamahanadu/site-assets/media/simha-garjana-poster-tankbund.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162728/malamahanadu/site-assets/media/simha-garjana-poster-tankbund.jpg",
    date: "Dec 1, 2024",
    description:
      "Unveiled by G. Chennaiah alongside Dr. Ranjith Kumar Manda, Cheruku Ramchander, Pavan, Mahesh, and Raju Ravi.",
    region: "telangana",
  },
  {
    id: "gal-jntuh-staff",
    type: "image",
    title: "JNTUH Auditorium Felicitation of G. Chennaiah, Burugula Venkateswarlu & Dr. Ranjith Kumar Manda",
    category: "Events",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162713/malamahanadu/site-assets/media/jntuh-staff-felicitation.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162713/malamahanadu/site-assets/media/jntuh-staff-felicitation.jpg",
    date: "Dec 2024",
    description:
      "University staff and community elders felicitating National President G. Chennaiah, State President Burugula Venkateswarlu, and State General Secretary Dr. Ranjith Kumar Manda at JNTUH.",
    region: "telangana",
  },
  {
    id: "gal-vivek-felicitation",
    type: "image",
    title: "G. Chennaiah & Burugula Venkateswarlu Honoring MLA Dr. G. Vivek Venkataswamy",
    category: "Leadership",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162732/malamahanadu/site-assets/media/vivek-venkataswamy-felicitation.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162732/malamahanadu/site-assets/media/vivek-venkataswamy-felicitation.jpg",
    date: "Dec 2024",
    description:
      "National President G. Chennaiah and State President Burugula Venkateswarlu presenting a shawl and bouquet to Chennur MLA Dr. Gaddam Vivek Venkataswamy.",
    region: "telangana",
  },
  {
    id: "gal-ranabheri-turban",
    type: "image",
    title: "National President G. Chennaiah Keynote Address on Public Stage",
    category: "Leadership",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162724/malamahanadu/site-assets/media/ranabheri-stage-turban.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162724/malamahanadu/site-assets/media/ranabheri-stage-turban.jpg",
    date: "Dec 2024",
    description:
      "Clarion call for Mala unity, constitutional rights, and organizational strength.",
    region: "central",
  },
  {
    id: "gal-ambedkar-garland",
    type: "image",
    title: "Floral Tribute at Babasaheb Dr. B.R. Ambedkar Statue",
    category: "Leadership",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162706/malamahanadu/site-assets/media/ambedkar-garland-tribute.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162706/malamahanadu/site-assets/media/ambedkar-garland-tribute.jpg",
    date: "Dec 2024",
    description:
      "Mala Mahanadu leadership paying respects at Tank Bund Ambedkar Statue.",
    region: "central",
  },
  {
    id: "gal-press-club-poster",
    type: "image",
    title: "Hyderabad Press Club Media Briefing & Poster Launch",
    category: "Events",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162716/malamahanadu/site-assets/media/press-club-poster-release.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162716/malamahanadu/site-assets/media/press-club-poster-release.jpg",
    date: "Nov 2024",
    description:
      "Press conference detailing constitutional demands and state-wide public conventions.",
    region: "central",
  },
  {
    id: "gal-ranabheri-ranjith",
    type: "image",
    title: "State General Secretary Dr. Manda Ranjith Kumar Addressing Youth & Students",
    category: "Leadership",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162723/malamahanadu/site-assets/media/ranabheri-ranjith-speech.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162723/malamahanadu/site-assets/media/ranabheri-ranjith-speech.jpg",
    date: "Dec 2024",
    description:
      "Mobilizing students and village coordinators around digital census and educational rights.",
    region: "telangana",
  },
  {
    id: "gal-public-stage",
    type: "image",
    title: "Secunderabad Maha Sabha Stage & Huge Public Turnout",
    category: "Rallies",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162721/malamahanadu/site-assets/media/ranabheri-public-stage.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162721/malamahanadu/site-assets/media/ranabheri-public-stage.jpg",
    date: "Dec 2024",
    description:
      "Tens of thousands attending from Telangana and Andhra Pradesh districts.",
    region: "central",
  },
  {
    id: "gal-statue-group",
    type: "image",
    title: "State Committee Group Gathering at Ambedkar Statue",
    category: "Rallies",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162729/malamahanadu/site-assets/media/simha-garjana-statue-group.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162729/malamahanadu/site-assets/media/simha-garjana-statue-group.jpg",
    date: "Dec 1, 2024",
    description:
      "Solidarity pledge at Tank Bund following the Simha Garjana poster release.",
    region: "telangana",
  },
  {
    id: "gal-ts-exec-meet",
    type: "image",
    title: "Telangana Executive Committee & 33-District Planning Session",
    category: "Events",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162730/malamahanadu/site-assets/media/telangana-executive-meet.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162730/malamahanadu/site-assets/media/telangana-executive-meet.jpg",
    date: "Nov 2024",
    description:
      "State office bearers and district representatives reviewing mobilization goals.",
    region: "telangana",
  },
  {
    id: "gal-crane-welcome",
    type: "image",
    title: "Grand Public Welcome & Cadre Rally Across Districts",
    category: "Rallies",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162711/malamahanadu/site-assets/media/crane-garland-welcome.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162711/malamahanadu/site-assets/media/crane-garland-welcome.jpg",
    date: "Dec 2024",
    description:
      "Massive garland reception celebrating community unity across AP & TS.",
    region: "andhra_pradesh",
  },
  {
    id: "gal-youth-bike-rally",
    type: "image",
    title: "Youth Wing Blue-Flag Motorcycle Solidarity Rally",
    category: "Rallies",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162732/malamahanadu/site-assets/media/youth-bike-rally.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162732/malamahanadu/site-assets/media/youth-bike-rally.jpg",
    date: "Dec 2024",
    description:
      "Student & Youth Wing volunteers leading Jai Bhim awareness convoys.",
    region: "central",
  },
  {
    id: "gal-constitution-tribute",
    type: "image",
    title: "Constitution Day Pledge & Babasaheb Floral Homage",
    category: "Events",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162710/malamahanadu/site-assets/media/constitution-book-tribute.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162710/malamahanadu/site-assets/media/constitution-book-tribute.jpg",
    date: "Nov 26, 2024",
    description:
      "Honoring the Indian Constitution and Dr. B.R. Ambedkar's democratic vision.",
    region: "central",
  },
  {
    id: "gal-press-chennaiah",
    type: "image",
    title: "G. Chennaiah Addressing Media Correspondents at Somajiguda Press Club",
    category: "Leadership",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162714/malamahanadu/site-assets/media/press-club-chennaiah-speech.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162714/malamahanadu/site-assets/media/press-club-chennaiah-speech.jpg",
    date: "Nov 2024",
    description:
      "Presenting factual data on SC reservation justice and welfare demands.",
    region: "central",
  },
  {
    id: "gal-press-team",
    type: "image",
    title: "Collective Poster Demonstration by State Leaders",
    category: "Events",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162718/malamahanadu/site-assets/media/press-club-team-posters.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162718/malamahanadu/site-assets/media/press-club-team-posters.jpg",
    date: "Nov 2024",
    description:
      "Unified campaign launch by committee leaders at Hyderabad Press Club.",
    region: "central",
  },
  {
    id: "gal-community-honour",
    type: "image",
    title: "Appointment Order & Service Recognition Presentation",
    category: "Events",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162708/malamahanadu/site-assets/media/community-certificate-honour.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162708/malamahanadu/site-assets/media/community-certificate-honour.jpg",
    date: "Dec 2024",
    description:
      "Conferring organizational credentials to newly appointed office bearers.",
    region: "andhra_pradesh",
  },
  {
    id: "gal-roundtable",
    type: "image",
    title: "24/7 Support Desk & Legal Aid Strategy Roundtable",
    category: "Events",
    thumbnail: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162709/malamahanadu/site-assets/media/community-roundtable.jpg",
    src: "https://res.cloudinary.com/mxfoboyl/image/upload/f_auto,q_auto/v1797162709/malamahanadu/site-assets/media/community-roundtable.jpg",
    date: "Dec 2024",
    description:
      "Planning case review workflows for student, farmer, employment, and welfare petitions.",
    region: "central",
  },
];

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

export {
  TELANGANA_DISTRICTS_EN,
  TELANGANA_MANDALS_BY_DISTRICT_EN,
  ANDHRA_PRADESH_DISTRICTS_EN,
  ANDHRA_PRADESH_MANDALS_BY_DISTRICT_EN,
} from "./locations-en";

export const MEMBERSHIP_STATES_EN: string[] = [
  "Telangana",
  "Andhra Pradesh",
];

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

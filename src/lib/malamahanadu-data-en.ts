import type {
  ComplaintRecord,
  DistrictPresident,
  DonationRecord,
  GalleryMediaItem,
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
  credits: "Designed and developed for community service",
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
      { label: "File a Complaint", href: "/complaints" },
      { label: "Support & Donations", href: "/donations" },
      { label: "District Helpdesk", href: "/district-persons" },
    ],
  },
  { label: "Donations", href: "/donations" },
  { label: "Admin", href: "/admin-login" },
];

export const TICKER_HEADLINES_EN = [
  {
    id: "t1",
    label:
      "2026 Digital Membership & QR ID Card Enrollment Open Across All 33 Telangana Districts",
    href: "/membership",
  },
  {
    id: "t2",
    label:
      "National President G. Chennaiah Urges Uncompromising Protection of SC Constitutional Rights",
    href: "/key-persons",
  },
  {
    id: "t3",
    label:
      "Dr. Manda Ranjith Kumar Announces Scholarship & Career Guidance Camps for Rural Students",
    href: "/key-persons",
  },
  {
    id: "t4",
    label:
      "File Confidential Grievances Online for Education, Healthcare & Employment Support",
    href: "/complaints",
  },
  {
    id: "t5",
    label:
      "Verify Official Mala Mahanadu Member ID Cards Instantly via QR Code or Member ID Lookup",
    href: "/verify/MM-TS-STATE-0001",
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
    id: "n1",
    slug: "sc-constitutional-safeguards-rally",
    title: "National President Chennaiah Reaffirms Commitment to SC Constitutional Safeguards",
    category: "Top News",
    categoryColor: "green",
    date: "Dec 9, 2026",
    image: SITE_ASSETS.gathering1,
    excerpt:
      "Addressing district coordinators and youth leaders across Telangana and Andhra Pradesh, G. Chennaiah called for Dalit unity and full transparency in welfare schemes.",
    body: [
      "Addressing district coordinators and youth wings across Telangana and Andhra Pradesh, National President G. Chennaiah emphasized an uncompromising commitment to protecting constitutional safeguards.",
      "He reiterated Mala Mahanadu's demand for fair distribution of reservation benefits and full transparency in beneficiary welfare schemes.",
    ],
    author: "Mala Mahanadu Media Cell",
    featured: true,
    region: "central",
  },
  {
    id: "n2",
    slug: "dr-ranjith-kumar-rural-education-drive",
    title: "Dr. Manda Ranjith Kumar Launches Rural Student Scholarship & Career Guidance Camps",
    category: "Top News",
    categoryColor: "green",
    date: "Dec 7, 2026",
    image: SITE_ASSETS.ranjithKumar,
    excerpt:
      "JNTUH JAC Chairman and State General Secretary announces district-level guidance camps covering engineering admissions, competitive exams, and clean-energy research.",
    body: [
      "Sharing his academic journey from ZPHS Julurupadu to completing his Ph.D. at JNTUH, Dr. Manda Ranjith Kumar outlined new district mentorship workshops for rural students.",
    ],
    author: "Education Wing",
    featured: true,
    region: "telangana",
  },
  {
    id: "n3",
    slug: "ambedkar-statue-garlanding-solidarity",
    title: "Tribute & Garlanding Ceremony at Dr. B.R. Ambedkar Statue in Hyderabad",
    category: "Top News",
    categoryColor: "green",
    date: "Dec 5, 2026",
    image: SITE_ASSETS.gathering2,
    excerpt:
      "Leaders and community families gathered in large numbers to pay floral tributes and pledge solidarity with Babasaheb's constitutional ideals.",
    body: [
      "Greater Hyderabad unit members alongside women, youth, and student wings echoed 'Educate, Agitate, Organise' at the city solidarity rally.",
    ],
    author: "Greater Hyderabad Unit",
    featured: true,
    region: "telangana",
  },
  {
    id: "n4",
    slug: "digital-membership-qr-card-rollout",
    title: "2026–28 Digital Membership & QR ID Card Portal Now Open",
    category: "Recent Events",
    categoryColor: "red",
    date: "Dec 4, 2026",
    image: SITE_ASSETS.logo,
    excerpt:
      "Members across Telangana & Andhra Pradesh districts and 73 organizational designations can now register online and preview downloadable QR ID cards.",
    body: [
      "The digital portal enables instant photo capture, cascading district/mandal selection, and QR-verified digital ID cards valid through 31-12-2026.",
    ],
    author: "Membership Committee",
    region: "central",
  },
  {
    id: "n5",
    slug: "state-executive-coordination-meeting",
    title: "State President Burugula Venkateswarlu Convenes Telangana District Review Meet",
    category: "Recent Events",
    categoryColor: "red",
    date: "Dec 2, 2026",
    image: SITE_ASSETS.venkateswarlu,
    excerpt:
      "District presidents reviewed membership outreach, student scholarship tracking, and fast-track grievance resolution at Banjara Hills HQ.",
    body: [
      "State President Burugula Venkateswarlu directed every district unit to strengthen mandal and village-booth coordination.",
    ],
    author: "Telangana State Secretariat",
    region: "telangana",
  },
  {
    id: "n6",
    slug: "greater-hyderabad-helpdesk-expansion",
    title: "Greater Hyderabad President Bhaindla Srinivas Opens Division Welfare Helpdesks",
    category: "Recent Events",
    categoryColor: "red",
    date: "Nov 28, 2026",
    image: SITE_ASSETS.chennaiah,
    excerpt:
      "Urban citizen desks operational across Banjara Hills, Khairatabad, Secunderabad, and Musheerabad for civic and student documentation support.",
    body: [
      "Citizens can visit division helpdesks for caste certificate guidance, scholarship applications, and legal assistance referrals.",
    ],
    author: "Hyderabad Bureau",
    region: "telangana",
  },
  {
    id: "n7",
    slug: "employee-association-welfare-charter",
    title: "National Employees Association President P. Koteswara Rao Releases Welfare Charter",
    category: "Most Viewed",
    categoryColor: "green",
    date: "Nov 26, 2026",
    image: SITE_ASSETS.venkateswarlu,
    excerpt:
      "Comprehensive charter safeguarding promotion rosters, backlog recruitment drives, and service parity for SC employees.",
    body: [
      "A formal memorandum detailing roster safeguards and backlog recruitment milestones was presented by the National Employees wing.",
    ],
    author: "Employees Welfare Wing",
    region: "central",
  },
  {
    id: "n8",
    slug: "pv-rao-founder-legacy-remembrance",
    title: "Remembering Founder Late Sri P.V. Rao Garu — Pioneers of Dignity Since 1997",
    category: "Most Viewed",
    categoryColor: "green",
    date: "Nov 22, 2026",
    image: SITE_ASSETS.pvRao,
    excerpt:
      "Honoring the founding vision of Mala Mahanadu that united lakhs of Mala families behind constitutional self-respect.",
    body: [
      "Nearly three decades since 1997, Mala Mahanadu continues Late Sri P.V. Rao Garu's peaceful, constitutional path toward empowerment.",
    ],
    author: "Editorial Desk",
    region: "central",
  },
  {
    id: "n9",
    slug: "telangana-mandal-units-strengthened",
    title: "Telangana Mandal & Village Units Strengthened Across Northern Districts",
    category: "Telangana",
    categoryColor: "green",
    date: "Nov 20, 2026",
    image: SITE_ASSETS.gathering1,
    excerpt:
      "Intensive membership & legal awareness drives completed across Karimnagar, Khammam, Nalgonda, Adilabad, and Komaram Bheem Asifabad.",
    body: [
      "Village booth coordinators and mandal presidents conducted door-to-door student scholarship and civic outreach drives.",
    ],
    author: "Telangana Desk",
    region: "telangana",
  },
  {
    id: "n10",
    slug: "andhra-pradesh-coastal-unity-meet",
    title: "Andhra Pradesh Coastal & Rayalaseema Solidarity Conclave Adopts Unity Charter",
    category: "Andhra Pradesh",
    categoryColor: "red",
    date: "Nov 18, 2026",
    image: SITE_ASSETS.gathering2,
    excerpt:
      "Delegates from Vijayawada, Guntur, Visakhapatnam & Rayalaseema resolved to bolster residential schools, fellowships, and Dalit unity.",
    body: [
      "Delegates unanimously endorsed stronger residential educational institutions and youth skill centers.",
    ],
    author: "Andhra Pradesh Desk",
    featured: true,
    region: "andhra_pradesh",
  },
  {
    id: "n11",
    slug: "student-youth-empowerment-forum",
    title: "Youth & Student Wing Coaches Over 1,200 Aspirants for GATE & Civil Services",
    category: "Youth & Education",
    categoryColor: "blue",
    date: "Nov 15, 2026",
    image: SITE_ASSETS.ranjithKumar,
    excerpt:
      "Free study material and mentorship sessions hosted for engineering entrances, GATE, UPSC Civil Services, and state recruitment.",
    body: [
      "Senior academicians and JNTUH researchers guided rural aspirants through scholarship portals and exam preparation.",
    ],
    author: "Student Wing",
    region: "central",
  },
  {
    id: "n12",
    slug: "healthcare-and-blood-donation-camp",
    title: "Free Medical Screening & Voluntary Blood Donor Camp Serves 400+ Families in Telangana",
    category: "Health & Welfare",
    categoryColor: "gold",
    date: "Nov 10, 2026",
    image: SITE_ASSETS.gathering1,
    excerpt:
      "Mobile check-up clinics, health cards, and verified member blood-group donor registries rolled out across city & district hubs.",
    body: [
      "Emergency blood donor linkages collected via digital membership cards now support urgent hospital referrals.",
    ],
    author: "Health & Welfare Desk",
    region: "telangana",
  },
  {
    id: "n13",
    slug: "andhra-pradesh-vidyadharana-scholarship-drive",
    title: "Andhra Pradesh Overseas Scholarship, Fee Reimbursement & Gurukulam Camps",
    category: "Andhra Pradesh",
    categoryColor: "blue",
    date: "Dec 6, 2026",
    image: SITE_ASSETS.ranjithKumar,
    excerpt:
      "Student support drives in Visakhapatnam, East Godavari & Guntur assisting applicants with overseas scholarships and hostel admissions.",
    body: [
      "Mala Mahanadu Andhra Pradesh education wings hosted district enrollment clinics helping students file SC Post-Matric fee reimbursement and overseas scholarship forms.",
    ],
    author: "AP Education Wing",
    featured: true,
    region: "andhra_pradesh",
  },
  {
    id: "n14",
    slug: "rayalaseema-tirupati-sc-corporation-helpdesk",
    title: "Rayalaseema & Tirupati SC Corporation Subsidy Loans & Legal Aid Desks",
    category: "Andhra Pradesh",
    categoryColor: "green",
    date: "Dec 1, 2026",
    image: SITE_ASSETS.gathering2,
    excerpt:
      "District support desks launched in Tirupati, Kurnool, and Nellore guiding self-employment loans, land rights, and civil grievances.",
    body: [
      "Trained district coordinators assist entrepreneurs with AP SC Corporation subsidy applications and legal grievance follow-up.",
    ],
    author: "Rayalaseema & Tirupati Desk",
    featured: true,
    region: "andhra_pradesh",
  },
  {
    id: "n15",
    slug: "vijayawada-coastal-executive-review",
    title: "Vijayawada Convenes Andhra Pradesh District Coordination & Membership Drive",
    category: "Recent Events",
    categoryColor: "red",
    date: "Nov 27, 2026",
    image: SITE_ASSETS.gathering1,
    excerpt:
      "NTR (Vijayawada), Kakinada, Guntur, and Visakhapatnam unit leaders set 2026–28 digital enrollment and helpdesk milestones.",
    body: [
      "Mandal-level action plans were finalized for expanding women, youth, and student committees across coastal and southern districts of Andhra Pradesh.",
    ],
    author: "Vijayawada Bureau",
    region: "andhra_pradesh",
  },
  {
    id: "n16",
    slug: "central-sc-schemes-backlog-drive",
    title: "Central SC Scholarships, Stand-Up India & Backlog Vacancy Action Plan",
    category: "Central & National",
    categoryColor: "blue",
    date: "Dec 8, 2026",
    image: SITE_ASSETS.gathering1,
    excerpt:
      "National committee monitoring Central Ministry scholarships, national fellowships, Stand-Up India loans, and PSU backlog drives.",
    body: [
      "A centralized national helpdesk helps applicants across both Telugu states access Ministry of Social Justice schemes and central recruitment updates.",
    ],
    author: "Central Coordination Cell",
    featured: true,
    region: "central",
  },
];

export const KEY_LEADERS_EN: KeyLeader[] = [
  {
    id: "chennaiah",
    name: "Chennaiah",
    role: "National President – Mala Mahanadu",
    shortRole: "National President",
    image: SITE_ASSETS.chennaiah,
    snippet:
      "G. Chennaiah serves as the National President of Mala Mahanadu across Andhra Pradesh and Telangana, leading Ambedkarite social justice movements.",
    cardSummary:
      "Leading the national organization with vision and dedication for community development.",
    location: "Banjara Hills, Hyderabad",
    phone: "+91 63039 77720",
    email: "info@malamahanadu.org",
    region: "central",
    modalSections: [
      {
        heading: "Role & Leadership",
        paragraphs: [
          "G. Chennaiah serves as the National President of Mala Mahanadu, a prominent organisation dedicated to the upliftment, rights, and welfare of the Mala (SC) community across Andhra Pradesh and Telangana. He is widely recognised for his strong organisational leadership and commitment to Ambedkarite social justice.",
        ],
      },
      {
        heading: "Advocacy & Public Work",
        intro: "Chennaiah is an active voice in state-level movements and SC community struggles. His work centres on:",
        bullets: [
          "Protecting SC/ST reservations and constitutional safeguards.",
          "Demanding fair implementation of welfare schemes.",
          "Promoting education and empowerment of marginalised communities.",
          "Mobilising youth, community leaders, and district units.",
          "Leading awareness campaigns and solidarity marches across both states.",
        ],
      },
      {
        heading: "Public Positions & Initiatives",
        intro: "He has consistently:",
        bullets: [
          "Warned political parties against any dilution of SC rights.",
          "Supported educational reforms beneficial to the poor and marginalised.",
          "Called for transparency in beneficiary-based schemes.",
          "Insisted on stronger representation of Mala communities in political and administrative spaces.",
        ],
        closing:
          "His speeches highlight equality, human dignity, constitutional rights, and Dr. B.R. Ambedkar's ideals.",
      },
      {
        heading: "Media & Organisational Presence",
        paragraphs: [
          "Chennaiah frequently appears in news media, press conferences, rallies, and community events. Through social media and public engagement, he amplifies community issues and unites diverse groups under the Mala Mahanadu banner.",
        ],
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
    phone: "9876543210",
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
          "P. Koteswara Rao unites central and state government, PSU, banking, and railway employees under the Mala Mahanadu National Employees Association banner.",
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
  {
    id: "kolluru-rambabu-ap",
    name: "Kolluru Rambabu",
    role: "Andhra Pradesh State Coordinator – Mala Mahanadu",
    shortRole: "Andhra Pradesh Coordinator",
    image: SITE_ASSETS.chennaiah,
    snippet:
      "Leading AP Overseas Vidyadharana scholarship drives, fee reimbursement outreach, and SC Corporation aid centers across Coastal Andhra.",
    cardSummary:
      "Coordinating civic support and educational drives across Visakhapatnam, East Godavari & Vijayawada.",
    location: "Visakhapatnam & Vijayawada, Andhra Pradesh",
    phone: "9876543231",
    email: "visakhapatnam@malamahanadu.org",
    region: "andhra_pradesh",
    modalSections: [
      {
        heading: "Andhra Pradesh State Coordination",
        paragraphs: [
          "Operating from Visakhapatnam and Vijayawada, Kolluru Rambabu leads student scholarship facilitation, coastal district committees, and worker welfare drives.",
        ],
      },
    ],
  },
  {
    id: "m-nagaraju-ap",
    name: "M. Nagaraju",
    role: "AP Youth & Legal Aid Wing Coordinator – Mala Mahanadu",
    shortRole: "AP Youth & Legal Wing",
    image: SITE_ASSETS.ranjithKumar,
    snippet:
      "Guiding youth entrepreneurship, residential gurukulam admissions, and legal protection desks across Vijayawada, Guntur, Tirupati & Kurnool.",
    cardSummary:
      "Empowering Rayalaseema and Coastal AP families with SC Corporation loans and Central schemes.",
    location: "NTR (Vijayawada), Andhra Pradesh",
    phone: "9876543232",
    email: "vijayawada@malamahanadu.org",
    region: "andhra_pradesh",
    modalSections: [
      {
        heading: "Youth & Scheme Guidance",
        paragraphs: [
          "Conducts district workshops on AP Ambedkar Overseas Vidyadharana, SC Corporation subsidies, and Central Ministry scholarships across Andhra Pradesh.",
        ],
      },
    ],
  },
];

export const DISTRICT_PRESIDENTS_EN: DistrictPresident[] = [
  { id: "dp-1", name: "Bhaindla Srinivas", role: "District President", district: "Hyderabad", location: "Hyderabad District, Telangana", phone: "9876543210", email: "hyderabad@malamahanadu.org", region: "telangana" },
  { id: "dp-2", name: "Mohan Reddy", role: "District President", district: "Ranga Reddy", location: "Ranga Reddy District, Telangana", phone: "9876543211", email: "rangareddy@malamahanadu.org", region: "telangana" },
  { id: "dp-3", name: "Rajesh Kumar", role: "District President", district: "Karimnagar", location: "Karimnagar District, Telangana", phone: "9876543212", email: "karimnagar@malamahanadu.org", region: "telangana" },
  { id: "dp-4", name: "Sridhar Reddy", role: "District President", district: "Khammam", location: "Khammam District, Telangana", phone: "9876543213", email: "khammam@malamahanadu.org", region: "telangana" },
  { id: "dp-5", name: "Venkataiah", role: "District President", district: "Nalgonda", location: "Nalgonda District, Telangana", phone: "9876543214", email: "nalgonda@malamahanadu.org", region: "telangana" },
  { id: "dp-6", name: "Mahesh Kumar", role: "District President", district: "Medak", location: "Medak District, Telangana", phone: "9876543215", email: "medak@malamahanadu.org", region: "telangana" },
  { id: "dp-7", name: "Ravinder Reddy", role: "District President", district: "Nizamabad", location: "Nizamabad District, Telangana", phone: "9876543216", email: "nizamabad@malamahanadu.org", region: "telangana" },
  { id: "dp-8", name: "Srinivasulu", role: "District President", district: "Adilabad", location: "Adilabad District, Telangana", phone: "9876543217", email: "adilabad@malamahanadu.org", region: "telangana" },
  { id: "dp-9", name: "Prakash Reddy", role: "District President", district: "Warangal", location: "Warangal District, Telangana", phone: "9876543218", email: "warangal@malamahanadu.org", region: "telangana" },
  { id: "dp-10", name: "Krishna Reddy", role: "District President", district: "Mahabubnagar", location: "Mahabubnagar District, Telangana", phone: "9876543219", email: "mahabubnagar@malamahanadu.org", region: "telangana" },
  { id: "dp-11", name: "Anjaiah", role: "District President", district: "Siddipet", location: "Siddipet District, Telangana", phone: "9876543220", email: "siddipet@malamahanadu.org", region: "telangana" },
  { id: "dp-12", name: "Narsimha Reddy", role: "District President", district: "Jagtial", location: "Jagtial District, Telangana", phone: "9876543221", email: "jagtial@malamahanadu.org", region: "telangana" },
  { id: "dp-13", name: "Madhu Kumar", role: "District President", district: "Peddapalli", location: "Peddapalli District, Telangana", phone: "9876543222", email: "peddapalli@malamahanadu.org", region: "telangana" },
  { id: "dp-14", name: "Bhaskar Reddy", role: "District President", district: "Jayashankar", location: "Jayashankar District, Telangana", phone: "9876543223", email: "jayashankar@malamahanadu.org", region: "telangana" },
  { id: "dp-15", name: "Ramesh Reddy", role: "District President", district: "Suryapet", location: "Suryapet District, Telangana", phone: "9876543224", email: "suryapet@malamahanadu.org", region: "telangana" },
  { id: "dp-16", name: "Sudarshan Reddy", role: "District President", district: "Kamareddy", location: "Kamareddy District, Telangana", phone: "9876543225", email: "kamareddy@malamahanadu.org", region: "telangana" },
  { id: "dp-17", name: "Kolluru Rambabu", role: "District President", district: "Visakhapatnam", location: "Visakhapatnam District, Andhra Pradesh", phone: "9876543231", email: "visakhapatnam@malamahanadu.org", region: "andhra_pradesh" },
  { id: "dp-18", name: "M. Nagaraju", role: "District President", district: "NTR (Vijayawada)", location: "NTR District, Andhra Pradesh", phone: "9876543232", email: "vijayawada@malamahanadu.org", region: "andhra_pradesh" },
  { id: "dp-19", name: "K. Suresh Babu", role: "District President", district: "Guntur", location: "Guntur District, Andhra Pradesh", phone: "9876543233", email: "guntur@malamahanadu.org", region: "andhra_pradesh" },
  { id: "dp-20", name: "P. Muralidhar", role: "District President", district: "Tirupati", location: "Tirupati District, Andhra Pradesh", phone: "9876543234", email: "tirupati@malamahanadu.org", region: "andhra_pradesh" },
  { id: "dp-21", name: "V. Prasad", role: "District President", district: "Kurnool", location: "Kurnool District, Andhra Pradesh", phone: "9876543235", email: "kurnool@malamahanadu.org", region: "andhra_pradesh" },
  { id: "dp-22", name: "S. Satyanarayana", role: "District President", district: "East Godavari", location: "East Godavari District, Andhra Pradesh", phone: "9876543236", email: "eastgodavari@malamahanadu.org", region: "andhra_pradesh" },
  { id: "dp-23", name: "G. Ravi Kumar", role: "District President", district: "Kakinada", location: "Kakinada District, Andhra Pradesh", phone: "9876543237", email: "kakinada@malamahanadu.org", region: "andhra_pradesh" },
  { id: "dp-24", name: "T. Narasimhulu", role: "District President", district: "Nellore", location: "Nellore District, Andhra Pradesh", phone: "9876543238", email: "nellore@malamahanadu.org", region: "andhra_pradesh" },
];

export const REGIONAL_INITIATIVES_EN: RegionalInitiativeItem[] = [
  {
    id: "ini-c1",
    region: "central",
    category: "program",
    title: "National Digital Membership & QR ID Drive (2026–2028)",
    subtitle: "Central Membership Program",
    description: "Nationwide enrollment connecting Mala families across all states onto a unified digital directory with QR-verified Digital ID cards.",
    locationOrScope: "National • All States",
    scheduleOrBenefit: "Ongoing Enrollment • Valid Upto 31-12-2026",
    href: "/membership",
    ctaLabel: "Join Membership",
  },
  {
    id: "ini-c2",
    region: "central",
    category: "event",
    title: "National Constitutional Safeguards & Ambedkar Vision Conclave",
    subtitle: "National Summit",
    description: "Joint national convention led by National President G. Chennaiah advocating SC reservation parity, SC/ST Act enforcement, and backlog recruitment.",
    locationOrScope: "New Delhi & Hyderabad",
    scheduleOrBenefit: "Dec 2026 • National Convention",
    href: "/key-persons",
    ctaLabel: "Meet National Leaders",
  },
  {
    id: "ini-c3",
    region: "central",
    category: "scheme",
    title: "Central SC Post-Matric Scholarship & National Fellowship Support",
    subtitle: "Central Welfare Scheme",
    description: "Guidance desk for National Scholarship Portal (NSP) tuition waivers, M.Phil/Ph.D fellowships, and Babu Jagjivan Ram hostel seats.",
    locationOrScope: "Union Ministry of Social Justice",
    scheduleOrBenefit: "100% Tuition & Fellowship Guidance",
    href: "/complaints",
    ctaLabel: "Request Assistance",
  },
  {
    id: "ini-c4",
    region: "central",
    category: "scheme",
    title: "Stand-Up India & Central SC Entrepreneurship Loan Desk",
    subtitle: "Central Economic Empowerment",
    description: "Project proposal assistance enabling SC entrepreneurs and women-led enterprises to secure ₹10 Lakh to ₹1 Crore bank loans.",
    locationOrScope: "All Scheduled Commercial Banks",
    scheduleOrBenefit: "₹10L – ₹1Cr Enterprise Loan Guidance",
    href: "/about",
    ctaLabel: "Learn More",
  },
  {
    id: "ini-t1",
    region: "telangana",
    category: "program",
    title: "Telangana 33-District Mandal & Village Seva Committees",
    subtitle: "Telangana Organization Program",
    description: "Coordinated by State President Burugula Venkateswarlu establishing student and legal-aid desks across every Telangana mandal and village.",
    locationOrScope: "33 Districts, Telangana",
    scheduleOrBenefit: "Continuous Grassroots Outreach",
    href: "/district-persons",
    ctaLabel: "Telangana District Presidents",
  },
  {
    id: "ini-t2",
    region: "telangana",
    category: "program",
    title: "JNTUH Rural IT, GATE & Clean-Energy Youth Mentorship",
    subtitle: "Telangana Youth Program",
    description: "Guided by Dr. Manda Ranjith Kumar offering free GATE preparation, engineering admissions guidance, and clean-energy research orientation.",
    locationOrScope: "Hyderabad, Khammam, Warangal",
    scheduleOrBenefit: "Free Study Kit & Career Mentoring",
    href: "/key-persons",
    ctaLabel: "View Mentorship Drive",
  },
  {
    id: "ini-t3",
    region: "telangana",
    category: "event",
    title: "Telangana Dalit Solidarity Padayatra & Ravindra Bharathi Meet",
    subtitle: "Telangana State Event",
    description: "Statewide rally and Ravindra Bharathi convention uniting Greater Hyderabad and district committees around constitutional equality and jobs.",
    locationOrScope: "Hyderabad & Karimnagar",
    scheduleOrBenefit: "Dec 2026 • State Convention",
    href: "/gallery",
    ctaLabel: "View Event Gallery",
  },
  {
    id: "ini-t4",
    region: "telangana",
    category: "scheme",
    title: "Telangana Ambedkar Overseas Vidya Nidhi, TSWREIS & T-PRIDE",
    subtitle: "Telangana Welfare Scheme",
    description: "Application support for TS-ePASS scholarships, ₹20L overseas grants, Indiramma Housing, and T-PRIDE SC industrial subsidies.",
    locationOrScope: "Telangana State Welfare Portals",
    scheduleOrBenefit: "Education, Housing & MSME Subsidies",
    href: "/complaints",
    ctaLabel: "Open Helpdesk",
  },
  {
    id: "ini-a1",
    region: "andhra_pradesh",
    category: "program",
    title: "Andhra Pradesh Coastal & Rayalaseema Citizen Helpdesk Drive",
    subtitle: "Andhra Pradesh Outreach",
    description: "District civic centers across Visakhapatnam, Vijayawada, Guntur, Tirupati, and Kurnool supporting education, land, and legal grievances.",
    locationOrScope: "Coastal AP & Rayalaseema Districts",
    scheduleOrBenefit: "Active District Support Centers",
    href: "/district-persons",
    ctaLabel: "AP District Presidents",
  },
  {
    id: "ini-a2",
    region: "andhra_pradesh",
    category: "event",
    title: "Vijayawada Coastal Unity Meet & Tirupati Youth Leadership Summit",
    subtitle: "Andhra Pradesh State Event",
    description: "Regional delegates summits focused on strengthening AP residential gurukulams, university fellowships, and grassroots youth leadership.",
    locationOrScope: "Vijayawada, Visakhapatnam & Tirupati",
    scheduleOrBenefit: "Nov–Dec 2026 • Regional Summits",
    href: "/gallery",
    ctaLabel: "View AP Highlights",
  },
  {
    id: "ini-a3",
    region: "andhra_pradesh",
    category: "scheme",
    title: "AP Ambedkar Overseas Vidyadharana & Full Fee Reimbursement Desk",
    subtitle: "Andhra Pradesh Education Scheme",
    description: "Hands-on enrollment assistance for overseas scholarships, residential college fee reimbursement, and AP Ambedkar Gurukulam seats.",
    locationOrScope: "AP Social Welfare Department",
    scheduleOrBenefit: "Full Fee & Overseas Scholarship Aid",
    href: "/membership",
    ctaLabel: "Student Enrollment",
  },
  {
    id: "ini-a4",
    region: "andhra_pradesh",
    category: "scheme",
    title: "AP SC Corporation Self-Employment Subsidy Loans & Housing Aid",
    subtitle: "Andhra Pradesh Economic Scheme",
    description: "Subsidy-linked loan facilitation, rural self-help enterprise training, and housing assistance for Mala families across AP districts.",
    locationOrScope: "All Districts of Andhra Pradesh",
    scheduleOrBenefit: "Up to 50% Subsidy Loan Facilitation",
    href: "/complaints",
    ctaLabel: "Request Scheme Aid",
  },
];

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

export const TESTIMONIALS_EN: TestimonialItem[] = [
  {
    id: "test-1",
    initial: "C",
    name: "Chennaiah",
    role: "National President",
    rating: 5,
    region: "central",
    quote:
      "Our strength lies in unity and collective action. Together, we are building a future where every member of the Mala community can achieve their full potential and contribute to the nation's progress.",
  },
  {
    id: "test-2",
    initial: "N",
    name: "Narendra",
    role: "Community Leader (Telangana)",
    rating: 5,
    region: "telangana",
    quote:
      "Education is the key to empowerment. We must ensure that our children have access to quality education and opportunities that will enable them to break barriers and reach new heights.",
  },
  {
    id: "test-3",
    initial: "G",
    name: "Gopal",
    role: "Social Activist (Telangana)",
    rating: 5,
    region: "telangana",
    quote:
      "Social justice and equality are not just ideals, they are rights we must fight for every day. Our community's progress depends on our commitment to these fundamental values.",
  },
  {
    id: "test-4",
    initial: "R",
    name: "Kolluru Rambabu",
    role: "Andhra Pradesh Coordinator",
    rating: 5,
    region: "andhra_pradesh",
    quote:
      "Across Coastal Andhra and Rayalaseema, our district helpdesks connect families directly with AP Vidyadharana, residential schools, and Central SC schemes.",
  },
  {
    id: "test-5",
    initial: "M",
    name: "P. Muralidhar",
    role: "Tirupati District President (AP)",
    rating: 5,
    region: "andhra_pradesh",
    quote:
      "AP SC Corporation subsidy loans, legal protection desks, and youth skill camps are empowering families across every district in Andhra Pradesh.",
  },
];

export const INITIAL_POLL_EN = {
  question: "Which 2026–27 Mala Mahanadu initiative should receive highest priority?",
  questionTe: "Voice Your Priority — Vote for Community Progress",
  options: [
    { id: "edu", label: "Rural Student Scholarships & Career Mentorship", votes: 428 },
    { id: "rights", label: "SC Reservation & Legal Aid Protection Camps", votes: 365 },
    { id: "jobs", label: "Youth Skill Development & Employment Drives", votes: 294 },
  ] satisfies PollOption[],
};

export const INITIAL_GALLERY_ITEMS_EN: GalleryMediaItem[] = [
  {
    id: "gal-1",
    title: "Statewide Solidarity March — Hyderabad",
    category: "Rallies",
    type: "image",
    src: SITE_ASSETS.gathering1,
    thumbnail: SITE_ASSETS.gathering1,
    date: "Dec 2026",
    region: "telangana",
    description:
      "National and state leaders leading thousands of community members carrying Jai Bhim and Mala Mahanadu flags.",
  },
  {
    id: "gal-2",
    title: "Garlanding Ceremony at Dr. B.R. Ambedkar Statue",
    category: "Events",
    type: "image",
    src: SITE_ASSETS.gathering2,
    thumbnail: SITE_ASSETS.gathering2,
    date: "Nov 2026",
    region: "central",
    description:
      "State leaders and community families paying floral tribute to Babasaheb.",
  },
  {
    id: "gal-3",
    title: "National President G. Chennaiah",
    category: "Leadership",
    type: "image",
    src: SITE_ASSETS.chennaiah,
    thumbnail: SITE_ASSETS.chennaiah,
    date: "Nov 2026",
    region: "central",
    description: "Official portrait of Mala Mahanadu National President G. Chennaiah.",
  },
  {
    id: "gal-4",
    title: "State General Secretary Dr. Manda Ranjith Kumar",
    category: "Leadership",
    type: "image",
    src: SITE_ASSETS.ranjithKumar,
    thumbnail: SITE_ASSETS.ranjithKumar,
    date: "Nov 2026",
    region: "telangana",
    description: "Addressing youth and educational empowerment conventions.",
  },
  {
    id: "gal-5",
    title: "State President Burugula Venkateswarlu",
    category: "Leadership",
    type: "image",
    src: SITE_ASSETS.venkateswarlu,
    thumbnail: SITE_ASSETS.venkateswarlu,
    date: "Oct 2026",
    region: "telangana",
    description: "Coordinating district committees and welfare drives across Telangana.",
  },
  {
    id: "gal-6",
    title: "Founder Late Sri P.V. Rao Garu",
    category: "Leadership",
    type: "image",
    src: SITE_ASSETS.pvRao,
    thumbnail: SITE_ASSETS.pvRao,
    date: "Archive",
    region: "central",
    description: "Founder and guiding inspiration of Mala Mahanadu.",
  },
  {
    id: "gal-7",
    title: "Ambedkar Constitutional Vision Broadcast",
    category: "Videos",
    type: "video",
    src: "https://www.youtube.com/embed/5qap5aO4i9A",
    thumbnail: SITE_ASSETS.gathering2,
    date: "Dec 2026",
    region: "central",
    description:
      "Special video broadcast on youth scholarships, constitutional safeguards, and Central–State schemes.",
  },
  {
    id: "gal-8",
    title: "Telangana & AP District Coordination Conclave Highlights",
    category: "Videos",
    type: "video",
    src: "https://www.youtube.com/embed/jfKfPfyJRdk",
    thumbnail: SITE_ASSETS.gathering1,
    date: "Nov 2026",
    region: "central",
    description:
      "Highlights from the joint Telangana and Andhra Pradesh district leadership review meet.",
  },
  {
    id: "gal-9",
    title: "Vijayawada Coastal Andhra Solidarity Conclave",
    category: "Rallies",
    type: "image",
    src: SITE_ASSETS.gathering2,
    thumbnail: SITE_ASSETS.gathering2,
    date: "Nov 2026",
    region: "andhra_pradesh",
    description:
      "Coastal AP & Rayalaseema delegates uniting around residential schools and Dalit rights.",
  },
  {
    id: "gal-10",
    title: "Andhra Pradesh Overseas Vidyadharana & SC Corporation Camp",
    category: "Events",
    type: "image",
    src: SITE_ASSETS.ranjithKumar,
    thumbnail: SITE_ASSETS.ranjithKumar,
    date: "Dec 2026",
    region: "andhra_pradesh",
    description:
      "Scheme facilitation camp supporting students and youth across Visakhapatnam, Tirupati & Guntur.",
  },
];

export const BANK_DETAILS_EN = {
  bankName: "State Bank of India",
  accountName: "Mala Mahanadu",
  accountNumber: "12345678901234567",
  ifscCode: "SBIN0001234",
  branch: "Hyderabad Main Branch",
  upiId: "malamahandu@upi",
  upiQrAsset: SITE_ASSETS.qr,
  chequePayableTo: "Mala Mahanadu",
  chequeMailTo: "Mala Mahanadu Office, Hyderabad, Telangana, India - 500001",
  paymentInstructions: [
    "Please mention your name and mobile number in the payment reference for donation acknowledgment.",
    "After making the payment, please fill out the acknowledgment form below so we can properly record and acknowledge your contribution.",
  ],
} as const;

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

export const DESIGNATIONS_EN: string[] = [
  "Member",
  "National President",
  "National Working President",
  "National Chairman",
  "National Executive President",
  "National Chief Patron",
  "National Advisory Council Chairman",
  "National General Secretary",
  "National Working General Secretary",
  "National Organising Secretary",
  "National Joint Secretary",
  "National Treasurer",
  "National Chief Coordinator",
  "State President",
  "State Working President",
  "State Chairman",
  "State Executive President",
  "State Vice President",
  "State General Secretary",
  "State Working General Secretary",
  "State Organising Secretary",
  "State Joint Secretary",
  "State Treasurer",
  "State Legal Advisor",
  "State Spokesperson",
  "State Media & IT In-Charge",
  "State Women Wing President",
  "State Youth Wing President",
  "State Student Wing President",
  "State Cultural Wing Head",
  "State Executive Committee Member",
  "District President",
  "District Working President",
  "District Vice President",
  "District General Secretary",
  "District Joint Secretary",
  "District Organising Secretary",
  "District Treasurer",
  "District Legal Cell Convener",
  "District Media Coordinator",
  "District Women Wing President",
  "District Youth Wing President",
  "District Student Wing President",
  "District Executive Committee Member",
  "District Advisory Committee",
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
  "Mandal Executive Member",
  "Village Booth Coordinator",
  "Village President",
  "Village Secretary",
  "Village Treasurer",
  "Village Committee Member",
  "Greater Hyderabad President",
  "Greater Hyderabad Working President",
  "Greater Hyderabad Chairman",
  "Greater Hyderabad Executive President",
  "Greater Hyderabad Chief Patron",
  "Greater Hyderabad General Secretary",
  "Greater Hyderabad Working General Secretary",
  "Greater Hyderabad Organising Secretary",
  "Greater Hyderabad Joint Secretary",
  "Greater Hyderabad Treasurer",
  "Greater Hyderabad Office Secretary",
];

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

export const ADMIN_STATES_EN = [
  "Telangana",
  "Andhra Pradesh",
  "Karnataka",
  "Tamil Nadu",
  "Maharashtra",
  "Delhi",
];

export const SEED_MEMBERS_EN: MemberRecord[] = [
  {
    id: "seed-m1",
    memberId: "MM-TS-STATE-0001",
    fullName: "G. Chennaiah",
    fatherHusbandName: "G. Narayana",
    gender: "Male",
    dateOfBirth: "15/06/1970",
    caste: "Mala",
    bloodGroup: "O+",
    aadhaarNumber: "123456789001",
    designation: "National President",
    phoneNumber: "6303977720",
    emailAddress: "info@malamahanadu.org",
    state: "Telangana",
    district: "Hyderabad",
    mandal: "Khairatabad",
    village: "Banjara Hills",
    fullAddress: "8-2-682-32/125, Road No. 13, Banjara Hills, Hyderabad - 500034",
    photoDataUrl: SITE_ASSETS.chennaiah,
    status: "approved",
    createdAt: "2026-01-10T09:30:00Z",
  },
  {
    id: "seed-m2",
    memberId: "MM-TS-STATE-0002",
    fullName: "Dr. Manda Ranjith Kumar",
    fatherHusbandName: "Manda Venkataiah",
    gender: "Male",
    dateOfBirth: "14/04/1988",
    caste: "Mala",
    bloodGroup: "B+",
    aadhaarNumber: "123456789002",
    designation: "State General Secretary",
    phoneNumber: "9848011223",
    emailAddress: "ranjith@malamahanadu.org",
    state: "Telangana",
    district: "Bhadradri Kothagudem",
    mandal: "Julurupadu",
    village: "Julurupadu",
    fullAddress: "JNTUH Campus Quarters, Kukatpally, Hyderabad",
    photoDataUrl: SITE_ASSETS.ranjithKumar,
    status: "approved",
    createdAt: "2026-02-14T11:15:00Z",
  },
  {
    id: "seed-m3",
    memberId: "MM-TS-STATE-0003",
    fullName: "Bhaindla Srinivas",
    fatherHusbandName: "Bhaindla Mallesh",
    gender: "Male",
    dateOfBirth: "12/12/1981",
    caste: "Mala",
    bloodGroup: "O+",
    aadhaarNumber: "123456789003",
    designation: "Greater Hyderabad President",
    phoneNumber: "9876543210",
    emailAddress: "hyderabad@malamahanadu.org",
    state: "Telangana",
    district: "Hyderabad",
    mandal: "Khairatabad",
    village: "Banjara Hills",
    fullAddress: "Road No. 13, Banjara Hills, Hyderabad - 500034",
    photoDataUrl: SITE_ASSETS.chennaiah,
    status: "approved",
    createdAt: "2026-03-05T14:20:00Z",
  },
  {
    id: "seed-m4",
    memberId: "MM-TS-STATE-0004",
    fullName: "Burugula Venkateswarlu",
    fatherHusbandName: "Burugula Ramulu",
    gender: "Male",
    dateOfBirth: "22/08/1976",
    caste: "Mala",
    bloodGroup: "A+",
    aadhaarNumber: "123456789004",
    designation: "State President",
    phoneNumber: "9849022334",
    emailAddress: "statepresident@malamahanadu.org",
    state: "Telangana",
    district: "Nalgonda",
    mandal: "Miryalaguda",
    village: "Miryalaguda",
    fullAddress: "Nalgonda District Office, Telangana",
    photoDataUrl: SITE_ASSETS.venkateswarlu,
    status: "pending",
    createdAt: "2026-11-28T16:00:00Z",
  },
];

export const SEED_DONATIONS_EN: DonationRecord[] = [
  {
    id: "seed-d1",
    referenceId: "MM-DON-2026-101",
    fullName: "K. Prabhakar Rao",
    emailAddress: "prabhakar@example.com",
    phoneNumber: "9848123456",
    paymentMethod: "upi",
    amount: 5000,
    notes: "UPI Ref 63489012345 - Student Scholarship Fund",
    status: "acknowledged",
    createdAt: "2026-11-18T10:20:00Z",
  },
  {
    id: "seed-d2",
    referenceId: "MM-DON-2026-102",
    fullName: "S. Rajeswari",
    emailAddress: "rajeswari@example.com",
    phoneNumber: "9701234567",
    paymentMethod: "bank_transfer",
    amount: 10000,
    notes: "IMPS Ref 8823194012 - Free Medical Camp Sponsorship",
    status: "verified",
    createdAt: "2026-11-25T15:40:00Z",
  },
  {
    id: "seed-d3",
    referenceId: "MM-DON-2026-103",
    fullName: "M. Satyanarayana",
    emailAddress: "satya@example.com",
    phoneNumber: "9989011223",
    paymentMethod: "upi",
    amount: 2500,
    notes: "UPI Ref 91028374651 - Youth Skill Development",
    status: "pending",
    createdAt: "2026-12-06T12:05:00Z",
  },
];

export const SEED_COMPLAINTS_EN: ComplaintRecord[] = [
  {
    id: "seed-c1",
    referenceId: "MM-CMP-2026-401",
    fullName: "R. Venkatesh",
    emailAddress: "venkatesh.r@example.com",
    phoneNumber: "9440123456",
    address: "Huzurabad Mandal, Karimnagar District",
    complaintType: "Education",
    subject: "Delay in Post-Matric Scholarship Disbursement",
    detailedDescription:
      "Requesting district committee intervention for pending hostel and tuition fee reimbursements affecting 14 engineering students.",
    attachmentName: "scholarship_memorandum.pdf",
    status: "in_progress",
    createdAt: "2026-11-20T09:15:00Z",
  },
  {
    id: "seed-c2",
    referenceId: "MM-CMP-2026-402",
    fullName: "B. Lakshmi",
    emailAddress: "lakshmi.b@example.com",
    phoneNumber: "9618234567",
    address: "Khammam Urban, Khammam District",
    complaintType: "Healthcare",
    subject: "Request for Free Mobile Health Camp in Colony",
    detailedDescription:
      "Requesting a mobile medical clinic for senior citizen screening and health card registration in Ward 18.",
    status: "resolved",
    createdAt: "2026-11-12T14:50:00Z",
  },
  {
    id: "seed-c3",
    referenceId: "MM-CMP-2026-403",
    fullName: "T. Naresh",
    emailAddress: "naresh.t@example.com",
    phoneNumber: "9121345678",
    address: "Asifabad, Komaram Bheem Asifabad",
    complaintType: "Employment",
    subject: "Contract Worker Wage Parity Memorandum",
    detailedDescription:
      "Seeking legal aid panel guidance regarding backlog verification and timely wage disbursements.",
    status: "pending",
    createdAt: "2026-12-05T17:10:00Z",
  },
];

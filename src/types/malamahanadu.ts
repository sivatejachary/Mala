export type PortalLocale = "te" | "en";

export type PortalRegion = "central" | "telangana" | "andhra_pradesh";

export type InitiativeCategory = "program" | "event" | "scheme";

export type GovernmentSchemeCategory = "education" | "employment" | "welfare" | "housing";

export interface GovernmentSchemeItem {
  id: string;
  region: PortalRegion;
  category: GovernmentSchemeCategory;
  prefix: string;
  headline: string;
  notificationNo: string;
  publishedDate: string;
  department: string;
  eligibility: string;
  benefitSummary: string;
  requiredDocs: string[];
  officialUrl: string;
  officialPortalLabel: string;
}

export interface RegionalInitiativeItem {
  id: string;
  region: PortalRegion;
  category: InitiativeCategory;
  title: string;
  subtitle: string;
  description: string;
  locationOrScope: string;
  scheduleOrBenefit: string;
  href: string;
  ctaLabel: string;
}

export interface HeroSlideItem {
  id: string;
  title: string;
  image: string;
  href: string;
  region?: PortalRegion;
}

export interface NavLinkItem {
  label: string;
  href: string;
  description?: string;
  external?: boolean;
}

export interface NavMenuItem {
  label: string;
  href: string;
  badge?: string;
  children?: NavLinkItem[];
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  titleTe?: string;
  category: string;
  categoryColor: "green" | "red" | "blue" | "gold";
  date: string;
  image: string;
  posterImage?: string;
  excerpt: string;
  body: string[];
  author?: string;
  featured?: boolean;
  region?: PortalRegion;
}

export interface LeaderModalSection {
  heading: string;
  intro?: string;
  paragraphs?: string[];
  bullets?: string[];
  closing?: string;
}

export interface KeyLeader {
  id: string;
  name: string;
  role: string;
  shortRole: string;
  image: string;
  snippet: string;
  cardSummary: string;
  bioTe?: string;
  location?: string;
  phone?: string;
  email?: string;
  region?: PortalRegion;
  modalSections: LeaderModalSection[];
}

export interface DistrictPresident {
  id: string;
  name: string;
  role: string;
  district: string;
  location: string;
  phone: string;
  email: string;
  region?: PortalRegion;
}

export interface TestimonialItem {
  id: string;
  initial: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
  region?: PortalRegion;
}

export interface HistoricalAccordionItem {
  id: string;
  title: string;
  subtitle: string;
  content: string[];
}

export interface PillarCardItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  href: string;
  ctaLabel: string;
  image: string;
  overlayClass: string;
}

export interface GalleryMediaItem {
  id: string;
  title: string;
  category: string;
  type: "image" | "video";
  src: string;
  thumbnail: string;
  date: string;
  description: string;
  region?: PortalRegion;
}

export type MemberStatus = "pending" | "approved" | "rejected" | "cancelled";

export interface MemberRecord {
  id: string;
  memberId: string;
  fullName: string;
  fatherHusbandName: string;
  gender: "Male" | "Female" | "Other";
  dateOfBirth: string;
  caste: string;
  bloodGroup: string;
  aadhaarNumber: string;
  designation: string;
  phoneNumber: string;
  emailAddress: string;
  state: string;
  district: string;
  mandal: string;
  village: string;
  fullAddress: string;
  photoDataUrl: string;
  status: MemberStatus;
  createdAt: string;
}

export type DonationStatus = "pending" | "verified" | "acknowledged";

export interface DonationRecord {
  id: string;
  referenceId: string;
  fullName: string;
  emailAddress: string;
  phoneNumber: string;
  paymentMethod: "bank_transfer" | "upi" | "cash" | "cheque" | "online_payment";
  amount: number;
  notes: string;
  status: DonationStatus;
  createdAt: string;
}

export type ComplaintStatus = "pending" | "in_progress" | "resolved" | "closed";

export interface ComplaintRecord {
  id: string;
  referenceId: string;
  fullName: string;
  emailAddress: string;
  phoneNumber: string;
  address: string;
  complaintType:
    | "Healthcare"
    | "Education"
    | "Scholarship"
    | "Employment"
    | "Agriculture"
    | "Infrastructure"
    | "Social Welfare"
    | "Other";
  subject: string;
  detailedDescription: string;
  attachmentName?: string;
  attachmentDataUrl?: string;
  status: ComplaintStatus;
  assignedUnit?: string;
  actionNote?: string;
  updatedAt?: string;
  createdAt: string;
}

export interface ApplicationTrackingResult {
  referenceId: string;
  category: ComplaintRecord["complaintType"];
  status: ComplaintStatus;
  currentStageIndex: 1 | 2 | 3 | 4;
  assignedUnit: string;
  actionNote: string;
  submittedDate: string;
  updatedDate: string;
}

export interface CoreActivityGroup {
  id: string;
  badge: string;
  title: string;
  bullets: string[];
}

export interface KnowledgeCentreArticle {
  id: string;
  category: "rights" | "activities" | "education" | "legal" | "data";
  badge: string;
  title: string;
  summary: string;
  keyPoints: string[];
  actionLabel?: string;
  actionHref?: string;
}

export interface PollOption {
  id: string;
  label: string;
  labelEn?: string;
  votes: number;
}

export interface DigitalMovementSectionCard {
  id: string;
  badge: string;
  title: string;
  subtitle?: string;
  points: string[];
  highlightNote?: string;
  tone: "blue" | "gold" | "green" | "red";
}

export interface DigitalMovementCharter {
  badge: string;
  heading: string;
  leadQuotes: string[];
  faqHeading?: string;
  faqHint?: string;
  cards: DigitalMovementSectionCard[];
  visionHeading: string;
  visionItems: string[];
  closingStatements: string[];
  signedByLabel: string;
  signedName: string;
  signedRoles: string[];
}

export interface VisionMissionData {
  aboutHeading: string;
  aboutDescription: string;
  orgHeading: string;
  orgDescription: string;
  vision: {
    title: string;
    description: string;
  };
  mission: {
    title: string;
    description: string;
  };
  missionPoints: string[];
  summaryTitle: string;
  summaryDescription: string;
}

export interface TickerHeadlineItem {
  id: string;
  label: string;
  href: string;
  region?: PortalRegion;
}

export interface GoogleFormItem {
  id: string;
  title: string;
  badge: string;
  description: string;
  formUrl: string;
  region: PortalRegion;
  active: boolean;
  ctaLabel: string;
}

export interface AdBannerItem {
  id: string;
  sponsorName: string;
  headline: string;
  description: string;
  imageUrl: string;
  linkUrl: string;
  ctaLabel: string;
  placement: "top_banner" | "mid_feed" | "sidebar_card";
  region: PortalRegion;
  active: boolean;
}

export interface PollConfigState {
  version?: number;
  question: string;
  questionTe: string;
  active: boolean;
  options: PollOption[];
}

export type CmsSectionKey =
  | "newsArticles"
  | "governmentSchemes"
  | "regionalInitiatives"
  | "tickerHeadlines"
  | "heroSlides"
  | "keyLeaders"
  | "importantPersons"
  | "districtPresidents"
  | "visionMission"
  | "digitalMovement"
  | "coreActivities"
  | "knowledgeCentre"
  | "googleForms"
  | "ads";

export type CmsLocaleOverrides = Partial<{
  newsArticles: NewsArticle[];
  governmentSchemes: GovernmentSchemeItem[];
  regionalInitiatives: RegionalInitiativeItem[];
  tickerHeadlines: TickerHeadlineItem[];
  heroSlides: HeroSlideItem[];
  keyLeaders: KeyLeader[];
  importantPersons: KeyLeader[];
  districtPresidents: DistrictPresident[];
  visionMission: VisionMissionData;
  digitalMovement: DigitalMovementCharter;
  coreActivities: CoreActivityGroup[];
  knowledgeCentre: KnowledgeCentreArticle[];
  googleForms: GoogleFormItem[];
  ads: AdBannerItem[];
}>;

export interface CmsOverridesState {
  te: CmsLocaleOverrides;
  en: CmsLocaleOverrides;
}

export type SocialPlatform = "instagram" | "facebook" | "youtube" | "twitter";

export type SocialMediaType =
  | "image"
  | "carousel"
  | "video"
  | "reel"
  | "short"
  | "text";

export type SocialConnectionStatus =
  | "connected"
  | "public_rss"
  | "embed_only"
  | "needs_credentials"
  | "rate_limited"
  | "disabled"
  | "error";

export interface SocialAccountRecord {
  platform: SocialPlatform;
  profileName: string;
  handle: string;
  profileUrl: string;
  channelId: string;
  enabled: boolean;
  connectionStatus: SocialConnectionStatus;
  syncMode: string;
  lastSyncAt: string;
  lastSuccessAt: string;
  lastError: string;
  postCount: number;
  updatedAt: string;
  apiConfigured?: boolean;
}

export interface SocialPostRecord {
  id: string;
  platform: SocialPlatform;
  externalPostId: string;
  authorName: string;
  caption: string;
  mediaType: SocialMediaType;
  mediaUrls: string[];
  thumbnailUrl: string;
  originalPostUrl: string;
  embedUrl: string;
  publishedAt: string;
  syncedAt: string;
  isVisible: boolean;
  isFeatured: boolean;
  isPinned: boolean;
  sourceKind: "api_sync" | "manual_url";
  deletedUpstream: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface SocialSyncLogRecord {
  id: string;
  platform: string;
  triggerType: "auto" | "manual" | "cron";
  status: "success" | "partial" | "skipped" | "error";
  fetchedCount: number;
  upsertedCount: number;
  removedCount: number;
  errorMessage: string;
  durationMs: number;
  createdAt: string;
}

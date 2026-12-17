"use client";

import Image from "next/image";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Images,
  Layers,
  MapPin,
  Play,
  Quote,
  Share2,
  Star,
  User,
  Users,
  Vote,
  X,
} from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  XTwitterIcon,
  YoutubeIcon,
} from "@/components/sites/malamahanadu/SocialIcons";
import { RegionSwitcher } from "@/components/sites/malamahanadu/RegionSwitcher";
import { GovernmentSchemesBoard } from "@/components/sites/malamahanadu/GovernmentSchemesBoard";
import { DigitalMovementSection } from "@/components/sites/malamahanadu/DigitalMovementSection";
import {
  AdBannerFeedSection,
  GoogleFormsEmbedSection,
} from "@/components/sites/malamahanadu/HomeAdsAndForms";
import { optimizeCloudinaryImageUrl } from "@/lib/cloudinary-url";
import { getVideoEmbedInfo } from "@/lib/video-embed";
import { SITE_ASSETS } from "@/lib/malamahanadu-data";
import type { LiveSocialPostItem, SocialFeedsResponse } from "@/app/api/social-feeds/route";
import {
  getMembershipDraft,
  saveMembershipDraft,
  useGalleryItems,
  useLocale,
  usePollConfig,
  usePollOptions,
  usePollVotedOption,
  usePortalContent,
  useRegion,
  voteInPoll,
} from "@/lib/malamahanadu-store";
import {
  filterByRegion,
  getScopedKeyLeaders,
  getUiCopy,
  localizeGalleryItem,
} from "@/lib/malamahanadu-i18n";
import {
  convertCompletedWordsToTelugu,
  hasLatinLetters,
  transliterateToTelugu,
} from "@/lib/telugu-transliterate";
import type {
  GalleryMediaItem,
  InitiativeCategory,
  PortalRegion,
} from "@/types/malamahanadu";
import { cn } from "@/lib/utils";

const SOCIAL_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  facebook: FacebookIcon,
  twitter: XTwitterIcon,
  instagram: InstagramIcon,
  youtube: YoutubeIcon,
};

export function HomePortal() {
  const router = useRouter();
  const locale = useLocale();
  const region = useRegion();
  const ui = getUiCopy(locale);
  const t = ui.home;
  const regionCopy = ui.regionSwitcher;
  const content = usePortalContent();

  const [heroIdx, setHeroIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [initiativeCategory, setInitiativeCategory] = useState<"all" | InitiativeCategory>("all");
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [leaderIdx, setLeaderIdx] = useState(0);
  const [pollError, setPollError] = useState("");

  const livePollConfig = usePollConfig();
  const storePollOptions = usePollOptions();
  const pollOptions =
    livePollConfig.options.length > 0 ? livePollConfig.options : storePollOptions;
  const votedOption = usePollVotedOption();
  const [pollSubmittingId, setPollSubmittingId] = useState<string | null>(null);

  const rawGalleryItems = useGalleryItems();
  const galleryItems = rawGalleryItems.map((item) => localizeGalleryItem(item, locale));
  const [galleryOffset, setGalleryOffset] = useState(0);
  const [lightboxItemId, setLightboxItemId] = useState<string | null>(null);

  const [activeVideoIdx, setActiveVideoIdx] = useState(0);
  const [activeArticleId, setActiveArticleId] = useState<string | null>(null);
  const [copiedCampaign, setCopiedCampaign] = useState(false);
  const [pollHighlight, setPollHighlight] = useState(false);
  const [eventCountdown, setEventCountdown] = useState<{
    days: number;
    hours: number;
    mins: number;
    started: boolean;
  } | null>(null);
  const [activeSocialTab, setActiveSocialTab] = useState<string>("facebook");
  const [socialFeeds, setSocialFeeds] = useState<SocialFeedsResponse["channels"] | null>(null);
  const [socialFeedsLoading, setSocialFeedsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/api/social-feeds")
      .then((res) => (res.ok ? (res.json() as Promise<SocialFeedsResponse>) : null))
      .then((payload) => {
        if (active && payload?.channels) {
          setSocialFeeds(payload.channels);
        }
      })
      .catch(() => {
        // Leave empty when social feed request fails cleanly
      })
      .finally(() => {
        if (active) setSocialFeedsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const [trackedRegion, setTrackedRegion] = useState<PortalRegion>(region);
  if (trackedRegion !== region) {
    setTrackedRegion(region);
    setHeroIdx(0);
    setInitiativeCategory("all");
    setFeaturedIdx(0);
    setLeaderIdx(0);
    setGalleryOffset(0);
    setActiveVideoIdx(0);
  }

  const scopedHeroSlides = filterByRegion(content.heroSlides, region);
  const scopedNews = filterByRegion(content.newsArticles, region);
  const featuredPool = scopedNews.filter((n) => n.featured);
  const featuredNews = featuredPool.length > 0 ? featuredPool : scopedNews.slice(0, 3);
  const scopedLeaders = getScopedKeyLeaders(content.keyLeaders, region);
  const scopedGalleryPool = filterByRegion(galleryItems, region);
  const scopedGallery = scopedGalleryPool.length > 0 ? scopedGalleryPool : galleryItems;
  const scopedTestimonials = filterByRegion(content.testimonials, region).slice(0, 3);
  const scopedForms = filterByRegion(content.googleForms, region).filter((f) => f.active);
  const scopedAds = filterByRegion(content.ads, region).filter((a) => a.active);
  const topAds = scopedAds.filter((a) => a.placement === "top_banner");
  const midAds = scopedAds.filter(
    (a) => a.placement === "mid_feed" || a.placement === "sidebar_card",
  );
  const activePollQuestion =
    locale === "en"
      ? livePollConfig.question || livePollConfig.questionTe || content.poll.question
      : livePollConfig.questionTe || livePollConfig.question || content.poll.questionTe;
  const activePollSubQuestion =
    locale === "en"
      ? livePollConfig.questionTe && livePollConfig.questionTe !== activePollQuestion
        ? livePollConfig.questionTe
        : ""
      : livePollConfig.question && livePollConfig.question !== activePollQuestion
        ? livePollConfig.question
        : "";
  const isPollOpen =
    livePollConfig.options.length > 0 ? livePollConfig.active : false;

  const [quickTitleIdx, setQuickTitleIdx] = useState(0);
  const [quickName, setQuickName] = useState("");
  const [quickPhone, setQuickPhone] = useState("");
  const [quickEmail, setQuickEmail] = useState("");
  const [quickAccepted, setQuickAccepted] = useState(false);
  const [quickErrorKey, setQuickErrorKey] = useState<"" | "name" | "phone" | "accept">("");

  const quickTitle = t.titleOptions[quickTitleIdx]?.value ?? t.titleOptions[0].value;
  const quickError =
    quickErrorKey === "name"
      ? t.quickErrName
      : quickErrorKey === "phone"
        ? t.quickErrPhone
        : quickErrorKey === "accept"
          ? t.quickErrAccept
          : "";

  const slideCount = Math.max(scopedHeroSlides.length, 1);
  const safeHeroIdx = heroIdx % slideCount;

  useEffect(() => {
    if (slideCount <= 1 || heroPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % slideCount);
    }, 4500);
    return () => clearInterval(timer);
  }, [slideCount, heroPaused]);

  useEffect(() => {
    if (!lightboxItemId && !activeArticleId) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxItemId(null);
        setActiveArticleId(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxItemId, activeArticleId]);

  const handlePollOptionSelect = async (optionId: string) => {
    if (votedOption || pollSubmittingId || !optionId || !isPollOpen) return;
    setPollError("");
    setPollSubmittingId(optionId);
    try {
      await voteInPoll(optionId);
    } catch (err) {
      setPollError(
        err instanceof Error
          ? err.message
          : locale === "en"
            ? "Could not submit your vote. Please retry."
            : "మీ ఓటును నమోదు చేయలేకపోయాము. దయచేసి మళ్లీ ప్రయత్నించండి.",
      );
    } finally {
      setPollSubmittingId(null);
    }
  };

  const totalVotes = pollOptions.reduce((sum, opt) => sum + opt.votes, 0);
  const yesPollOption = pollOptions.find(
    (opt) =>
      opt.id.toLowerCase().includes("yes") ||
      opt.label.includes("అవును") ||
      (opt.labelEn ?? "").toLowerCase().startsWith("yes"),
  );

  useEffect(() => {
    const targetMs = new Date("2026-12-27T10:00:00+05:30").getTime();
    const updateClock = () => {
      const diff = targetMs - Date.now();
      if (diff <= 0) {
        setEventCountdown({ days: 0, hours: 0, mins: 0, started: true });
        return;
      }
      setEventCountdown({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        mins: Math.floor((diff / (1000 * 60)) % 60),
        started: false,
      });
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const scrollToAttendancePoll = () => {
    const pollEl = document.getElementById("dec27-poll");
    if (pollEl) {
      pollEl.scrollIntoView({ behavior: "smooth", block: "center" });
      setPollHighlight(true);
      window.setTimeout(() => setPollHighlight(false), 2600);
    }
  };

  const handleQuickJoinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickName.trim()) {
      setQuickErrorKey("name");
      return;
    }
    if (!/^\d{10}$/.test(quickPhone.trim())) {
      setQuickErrorKey("phone");
      return;
    }
    if (!quickAccepted) {
      setQuickErrorKey("accept");
      return;
    }
    setQuickErrorKey("");
    const formattedName =
      locale === "te"
        ? transliterateToTelugu(quickName.trim())
        : quickName.trim();
    const currentDraft = getMembershipDraft<Record<string, string>>({});
    saveMembershipDraft({
      ...currentDraft,
      fullName: `${quickTitle} ${formattedName}`,
      phoneNumber: quickPhone.trim(),
      emailAddress: quickEmail.trim(),
    });
    router.push("/membership");
  };

  const regionInitiatives = filterByRegion(content.regionalInitiatives, region);
  const filteredInitiatives =
    initiativeCategory === "all"
      ? regionInitiatives
      : regionInitiatives.filter((item) => item.category === initiativeCategory);

  const leaderCount = Math.max(scopedLeaders.length, 1);
  const safeLeaderIdx = leaderIdx % leaderCount;
  const activeLeader = scopedLeaders[safeLeaderIdx] ?? content.keyLeaders[0];
  const safeFeaturedIdx = featuredIdx % Math.max(featuredNews.length, 1);
  const currentFeatured = featuredNews[safeFeaturedIdx] ?? content.newsArticles[0];
  const nonFeaturedPool = scopedNews.filter((n) => !n.featured);
  const topBulletins = (
    nonFeaturedPool.length >= 3 ? nonFeaturedPool : scopedNews
  ).slice(0, 4);

  const articlesById = new Map(content.newsArticles.map((n) => [n.id, n]));
  const pickArticles = (ids: string[]) => {
    const curated = ids
      .map((id) => articlesById.get(id))
      .filter((a): a is NonNullable<typeof a> => Boolean(a));
    if (curated.length >= 2) return curated;
    const seen = new Set(curated.map((c) => c.id));
    for (const candidate of scopedNews) {
      if (!seen.has(candidate.id)) {
        curated.push(candidate);
        seen.add(candidate.id);
      }
      if (curated.length >= 2) break;
    }
    return curated;
  };

  const regionalColumns =
    region === "telangana"
      ? [
          {
            title: locale === "en" ? "Telangana Public Assemblies" : "తెలంగాణ మహాసభలు & ఉద్యమాలు",
            barColor: "bg-[#00a651]",
            items: pickArticles([
              "maha-dharna-roster-points-2026",
              "simha-garjana-poster-release",
            ]),
            moreHref: "/gallery",
            moreLabel: t.moreCol,
          },
          {
            title: locale === "en" ? "Employee & Student Forums" : "ఉద్యోగ & విద్యార్థి సమావేశాలు",
            barColor: "bg-[#0747a6]",
            items: pickArticles(["jntuh-non-teaching-meeting", "ddp-welfare-edu"]),
            moreHref: "/knowledge-centre",
            moreLabel: t.moreCol,
          },
          {
            title: locale === "en" ? "24/7 Monitoring & Case Tracker" : "24/7 సపోర్ట్ & ట్రాకింగ్",
            barColor: "bg-[#ed1c24]",
            items: pickArticles(["ddp-24x7-support", "ddp-3month-drive"]),
            moreHref: "/track",
            moreLabel: t.moreCol,
          },
        ]
      : region === "andhra_pradesh"
        ? [
            {
              title: locale === "en" ? "Andhra Pradesh Mobilization" : "ఆంధ్రప్రదేశ్ జిల్లాల సదస్సులు",
              barColor: "bg-[#ed1c24]",
              items: pickArticles(["ap-mobilization-drive", "ddp-3month-drive"]),
              moreHref: "/district-persons",
              moreLabel: t.moreCol,
            },
            {
              title: locale === "en" ? "Insurance & First-Gen Education" : "ఇన్సూరెన్స్ & ఎడ్యుకేషన్ సెల్",
              barColor: "bg-[#0747a6]",
              items: pickArticles(["ddp-welfare-edu", "ddp-launch"]),
              moreHref: "/knowledge-centre",
              moreLabel: t.moreCol,
            },
            {
              title: locale === "en" ? "24/7 Support & Case Tracker" : "24/7 సపోర్ట్ & దరఖాస్తు ట్రాకర్",
              barColor: "bg-[#00a651]",
              items: pickArticles(["ddp-24x7-support", "ddp-welfare-edu"]),
              moreHref: "/track",
              moreLabel: t.moreCol,
            },
          ]
        : [
            {
              title: locale === "en" ? "Sabhas & Field Gatherings" : "మహాసభలు & ప్రజా సమావేశాలు",
              barColor: "bg-[#00a651]",
              items: pickArticles([
                "maha-dharna-roster-points-2026",
                "simha-garjana-poster-release",
              ]),
              moreHref: "/gallery",
              moreLabel: t.moreCol,
            },
            {
              title: locale === "en" ? "Employees & Digital Platform" : "ఉద్యోగులు & డిజిటల్ డేటా",
              barColor: "bg-[#ed1c24]",
              items: pickArticles([
                "jntuh-non-teaching-meeting",
                "ddp-launch",
              ]),
              moreHref: "/knowledge-centre",
              moreLabel: t.moreCol,
            },
            {
              title: locale === "en" ? "Education, AP & Case Tracking" : "విద్య, AP & సమస్య ట్రాకర్",
              barColor: "bg-[#0747a6]",
              items: pickArticles([
                "ap-mobilization-drive",
                "ddp-24x7-support",
              ]),
              moreHref: "/track",
              moreLabel: t.moreCol,
            },
          ];

  const videoPool = scopedGallery.filter((g) => g.type === "video");
  const videoItems =
    videoPool.length > 0
      ? videoPool
      : region === "central"
        ? galleryItems.filter((g) => g.type === "video")
        : [];
  const safeVideoIdx = activeVideoIdx % Math.max(videoItems.length, 1);
  const currentVideo = videoItems[safeVideoIdx] ?? null;
  const activeSocial =
    content.socialChannels.find((s) => s.id === activeSocialTab) ??
    content.socialChannels[0];

  const liveSocialItems: LiveSocialPostItem[] = socialFeeds
    ? socialFeeds[activeSocial.id as keyof SocialFeedsResponse["channels"]]?.items ?? []
    : [];

  const campaignCards = [
    {
      id: "poster-facts",
      galleryId: "gal-roster-facts-poster-2026",
      title:
        locale === "en"
          ? "1. Roster Justice Campaign Poster"
          : "1. రోస్టర్ పాయింట్ల అన్యాయ పోస్టర్",
      sub:
        locale === "en"
          ? "Shared Photo • Point 22 vs First 20"
          : "తొలి 20లో 0 — జి. చెన్నయ్య & డా. రంజిత్",
      src:
        locale === "en"
          ? SITE_ASSETS.posterGoldenCrowdEn
          : SITE_ASSETS.posterGoldenCrowd,
    },
    {
      id: "poster-demands",
      galleryId: "gal-roster-demands-poster-2026",
      title:
        locale === "en"
          ? "2. Jai Bhim! Jai Mala! Rally"
          : "2. జై భీమ్! జై మాల! ర్యాలీ పోస్టర్",
      sub:
        locale === "en"
          ? "2 Roster Points in First 20 • Rally Call"
          : "మొదటి 20 రోస్టర్ పాయింట్లలో 2 పాయింట్లు",
      src:
        locale === "en"
          ? SITE_ASSETS.posterTricolorRallyEn
          : SITE_ASSETS.posterTricolorRally,
    },
    {
      id: "poster-maha-dharna",
      galleryId: "gal-maha-dharna-poster-2026",
      title:
        locale === "en"
          ? "3. Dec 27 Maha Dharna Official Poster"
          : "3. డిసెంబర్ 27 మహా ధర్నా అధికారిక పోస్టర్",
      sub:
        locale === "en"
          ? "Indira Park • Sunday Rally Call"
          : "ఇందిరా పార్క్ • ఆదివారం ప్రచార పోస్టర్",
      src:
        locale === "en"
          ? SITE_ASSETS.posterCredentialsEn
          : SITE_ASSETS.posterCredentials,
    },
    {
      id: "photo-leaders",
      galleryId: "gal-chennaiah-ranjith-roster-call",
      title:
        locale === "en"
          ? "4. Leadership Rally Visual"
          : "4. నాయకత్వ పిలుపు ఫోటో",
      sub:
        locale === "en"
          ? "G. Chennaiah & Dr. Ranjith Kumar"
          : "జి. చెన్నయ్య & డా. రంజిత్ కుమార్ మంద",
      src: SITE_ASSETS.chennaiahRanjithRoster,
    },
  ];
  const matchedCampaignFallback = lightboxItemId
    ? campaignCards.find((card) => card.galleryId === lightboxItemId)
    : undefined;
  const fallbackCampaignItem: GalleryMediaItem | null = matchedCampaignFallback
    ? {
        id: matchedCampaignFallback.galleryId,
        type: "image",
        title: matchedCampaignFallback.title,
        category: locale === "en" ? "Maha Dharna" : "మహా ధర్నా",
        date: "27 Dec 2026",
        thumbnail: matchedCampaignFallback.src,
        src: matchedCampaignFallback.src,
        description: matchedCampaignFallback.sub,
      }
    : null;

  const lightboxItem = lightboxItemId
    ? galleryItems.find((item) => item.id === lightboxItemId) ?? fallbackCampaignItem
    : null;
  const activeArticle = activeArticleId
    ? content.newsArticles.find((article) => article.id === activeArticleId) ?? null
    : null;

  const scopedTickers = filterByRegion(content.tickerHeadlines, region);

  const visibleGallery =
    scopedGallery.length > 0
      ? Array.from({ length: Math.min(4, scopedGallery.length) }).map(
          (_, offset) => scopedGallery[(galleryOffset + offset) % scopedGallery.length],
        )
      : [];

  return (
    <div className="bg-white overflow-x-clip">
      <h1 className="sr-only">
        {locale === "en"
          ? "Mala Mahanadu (MalaMahanadu / మాల మహానాడు) — Official Telangana & Andhra Pradesh Portal | Digital Membership & Welfare"
          : "మాల మహానాడు (Mala Mahanadu / MalaMahanadu) — తెలంగాణ మరియు ఆంధ్రప్రదేశ్ అధికారిక డిజిటల్ సభ్యత్వం, మాల జాతి డేటా ప్లాట్‌ఫామ్ & సంక్షేమ వేదిక"}
      </h1>
      {/* 1. Mala Mahanadu Breaking News Ticker */}
      <section aria-label={t.breakingLabel} className="bg-[#f4f6f9] border-b border-slate-200 py-2">
        <div className="mx-auto max-w-[1240px] px-4 flex items-center gap-3">
          <span className="shrink-0 inline-flex items-center rounded bg-[#ed1c24] px-2.5 py-1.5 text-[11px] font-extrabold leading-none tracking-wider text-white">
            {t.breakingLabel}
          </span>
          <div className="ticker-wrapper flex-1 min-w-0 overflow-hidden rounded-md bg-white border border-slate-200 px-3 py-1">
            {scopedTickers.length === 0 ? (
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-slate-600 py-0.5">
                <Image
                  src={optimizeCloudinaryImageUrl(SITE_ASSETS.logo, 96)}
                  alt=""
                  width={16}
                  height={16}
                  decoding="async"
                  className="size-4 rounded-full object-contain shrink-0"
                />
                <span>{t.emptyTicker}</span>
              </div>
            ) : (
              <div
                className="animate-ticker items-center text-xs sm:text-sm font-medium text-[#1a232c]"
                style={{
                  animationDuration: `${Math.max(60, scopedTickers.length * 22)}s`,
                }}
              >
                {[0, 1].map((copyIdx) => (
                  <div key={copyIdx} className="flex shrink-0 items-center gap-8 pr-8">
                    {scopedTickers.map((item) => (
                      <Link
                        key={`${item.id}-${copyIdx}`}
                        href={item.href}
                        className="inline-flex items-center gap-2.5 whitespace-nowrap hover:text-[#0747a6] transition-colors"
                      >
                        <Image
                          src={optimizeCloudinaryImageUrl(SITE_ASSETS.logo, 96)}
                          alt=""
                          width={16}
                          height={16}
                          decoding="async"
                          className="size-4 rounded-full object-contain shrink-0"
                        />
                        <span>{item.label}</span>
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. Full-Width 3D Circular Orbit Campaign Banner Carousel */}
      <section
        aria-label={t.heroAria}
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
        onFocusCapture={() => setHeroPaused(true)}
        onBlurCapture={() => setHeroPaused(false)}
        className="w-full bg-gradient-to-b from-[#071f54] via-[#0b347a] to-[#061844] border-b border-slate-200 overflow-hidden"
      >
        <div className="relative w-full overflow-hidden">
          <div
            className="relative w-full h-[320px] sm:h-[440px] md:h-[500px] lg:h-[540px] xl:h-[580px] z-10"
            style={{ perspective: "1600px", transformStyle: "preserve-3d" }}
          >
            {scopedHeroSlides.map((slide, idx) => {
              let rel = idx - safeHeroIdx;
              if (slideCount > 2) {
                if (rel > slideCount / 2) rel -= slideCount;
                if (rel < -slideCount / 2) rel += slideCount;
              }
              const absRel = Math.abs(rel);
              const isActive = rel === 0;
              const isNeighbor = absRel === 1;
              const shouldMountSlideImg = absRel <= 1;
              const angleRad = Math.max(-1, Math.min(1, rel)) * (Math.PI / 4.2);
              const txPct = Math.sin(angleRad) * 112;
              const tyPx = (1 - Math.cos(angleRad)) * 28;
              const tzPx = (Math.cos(angleRad) - 1) * 560;
              const rotYDeg = -(angleRad * 180) / Math.PI;
              const scaleVal = isActive ? 1 : isNeighbor ? 0.88 : 0.72;
              const transformStr = isActive
                ? "translate3d(0%, 0px, 0px) rotateY(0deg) scale(1)"
                : isNeighbor
                  ? `translate3d(${txPct.toFixed(2)}%, ${tyPx.toFixed(1)}px, ${tzPx.toFixed(1)}px) rotateY(${rotYDeg.toFixed(1)}deg) scale(${scaleVal})`
                  : `translate3d(${rel > 0 ? 120 : -120}%, 40px, -420px) rotateY(${rel > 0 ? -52 : 52}deg) scale(0.7)`;

              return (
                <Link
                  key={slide.id}
                  href={slide.href}
                  aria-hidden={!isActive}
                  tabIndex={isActive ? 0 : -1}
                  aria-label={slide.title}
                  style={{
                    transform: transformStr,
                    opacity: isActive ? 1 : isNeighbor ? 0.25 : 0,
                    zIndex: isActive ? 30 : isNeighbor ? 15 : 1,
                    transitionDuration: "850ms",
                  }}
                  className={cn(
                    "absolute inset-0 w-full h-full block overflow-hidden focus:outline-none transition-all ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none will-change-transform",
                    isActive ? "pointer-events-auto" : "pointer-events-none",
                  )}
                >
                  {shouldMountSlideImg && (
                    <>
                      <Image
                        src={optimizeCloudinaryImageUrl(slide.image, 1280)}
                        alt=""
                        aria-hidden="true"
                        width={640}
                        height={360}
                        loading={isActive ? "eager" : "lazy"}
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-40 pointer-events-none select-none"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/25 pointer-events-none"
                      />
                      <Image
                        src={optimizeCloudinaryImageUrl(slide.image, 1280)}
                        alt={slide.title}
                        width={1280}
                        height={720}
                        loading={isActive ? "eager" : "lazy"}
                        fetchPriority={isActive ? "high" : "low"}
                        preload={isActive}
                        decoding={isActive ? "sync" : "async"}
                        className="relative z-10 w-full h-full object-contain block select-none drop-shadow-[0_10px_28px_rgba(0,0,0,0.45)]"
                      />
                    </>
                  )}
                </Link>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() =>
              setHeroIdx((prev) => (prev - 1 + slideCount) % slideCount)
            }
            aria-label={t.prevBannerAria}
            className="hidden lg:inline-flex absolute left-4 top-1/2 -translate-y-1/2 z-40 size-10 rounded-full bg-black/50 text-white border border-white/45 items-center justify-center hover:bg-[#ffcb05] hover:text-[#1a232c] transition-colors cursor-pointer"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => setHeroIdx((prev) => (prev + 1) % slideCount)}
            aria-label={t.nextBannerAria}
            className="hidden lg:inline-flex absolute right-4 top-1/2 -translate-y-1/2 z-40 size-10 rounded-full bg-black/50 text-white border border-white/45 items-center justify-center hover:bg-[#ffcb05] hover:text-[#1a232c] transition-colors cursor-pointer"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>

        <div className="bg-[#f4f6f9] border-t border-slate-200 py-2 px-3 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() =>
              setHeroIdx((prev) => (prev - 1 + slideCount) % slideCount)
            }
            aria-label={t.prevBannerAria}
            className="lg:hidden size-7 rounded-full bg-white border border-slate-300 text-[#0747a6] inline-flex items-center justify-center hover:bg-[#ffcb05] hover:text-[#1a232c] transition-colors cursor-pointer"
          >
            <ChevronLeft className="size-4" />
          </button>
          <div className="flex items-center justify-center gap-2">
            {scopedHeroSlides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setHeroIdx(idx)}
                aria-label={`${t.slideAriaPrefix} ${idx + 1}`}
                className={cn(
                  "h-2.5 rounded-full transition-all cursor-pointer",
                  idx === safeHeroIdx
                    ? "w-7 bg-[#0747a6]"
                    : "w-2.5 bg-slate-300 hover:bg-slate-400",
                )}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setHeroIdx((prev) => (prev + 1) % slideCount)}
            aria-label={t.nextBannerAria}
            className="lg:hidden size-7 rounded-full bg-white border border-slate-300 text-[#0747a6] inline-flex items-center justify-center hover:bg-[#ffcb05] hover:text-[#1a232c] transition-colors cursor-pointer"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </section>

      <AdBannerFeedSection ads={topAds} locale={locale} variant="top_banner" />

      {/* 3. Upcoming Dec 27 Mobilization Spotlight + Main Headline & 3-Column Row */}
      <section id="news-bulletins" className="mx-auto max-w-[1240px] px-4 py-6">
        <div
          id="dec27-upcoming-event"
          className="mb-5 rounded-2xl border-2 border-[#ffcb05] bg-gradient-to-br from-[#062b63] via-[#0747a6] to-[#0b3979] p-4 sm:p-6 text-white shadow-lg overflow-hidden relative"
        >
          <div className="flex flex-col lg:flex-row lg:items-center gap-5">
            <div className="flex-1 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ed1c24] px-3 py-1 text-[11px] font-extrabold tracking-wide text-white border border-white/30">
                  <span className="size-2 rounded-full bg-[#ffcb05] animate-pulse" />
                  <span>
                    {locale === "en"
                      ? "UPCOMING MEGA EVENT • DECEMBER 27, 2026"
                      : "రాబోయే మహా సభ • డిసెంబర్ 27, 2026"}
                  </span>
                </span>
                {eventCountdown && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ffcb05] px-3 py-1 text-[11px] font-extrabold text-[#1a232c]">
                    <Clock className="size-3.5 shrink-0" />
                    <span>
                      {eventCountdown.started
                        ? locale === "en"
                          ? "HAPPENING TODAY — JOIN NOW!"
                          : "ఈరోజే మహా ధర్నా — తక్షణమే తరలిరండి!"
                        : locale === "en"
                          ? `${eventCountdown.days}d ${eventCountdown.hours}h ${eventCountdown.mins}m Left`
                          : `ఇంకా ${eventCountdown.days} రోజులు ${eventCountdown.hours} గం`}
                    </span>
                  </span>
                )}
                {yesPollOption && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#018141] px-3 py-1 text-[11px] font-extrabold text-white border border-white/25">
                    <CheckCircle2 className="size-3.5 shrink-0 text-[#ffcb05]" />
                    <span>
                      {locale === "en"
                        ? `${yesPollOption.votes} Pledged to Attend`
                        : `హాజరు ఖరారు (Yes): ${yesPollOption.votes}`}
                    </span>
                  </span>
                )}
              </div>

              <h2 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl md:text-[28px] font-extrabold leading-tight text-white">
                {locale === "en"
                  ? "Chalo Hyderabad! Join Dec 27 Mala Maha Dharna & Make It a Grand Success!"
                  : "చలో హైదరాబాద్! డిసెంబర్ 27 మాలల మహా ధర్నాకు తరలిరండి – సభను విజయవంతం చేయండి!"}
              </h2>

              <p className="text-xs sm:text-sm text-blue-100 leading-relaxed max-w-3xl">
                {locale === "en"
                  ? "Come in full strength from every village, mandal, and district with families, youth, students, and women leaders. Together at Indira Park, let us secure 2 roster points in the first 20 and uphold Dr. B.R. Ambedkar's constitutional promise."
                  : "మాల జాతి ఆత్మగౌరవం, మొదటి 20 రోస్టర్ పాయింట్లలో 2 పాయింట్లు, విద్య & ఉద్యోగ న్యాయం కోసం ప్రతి గ్రామం, మండలం, జిల్లా నుండి కుటుంబ సమేతంగా, యువత & విద్యార్థులతో పెద్ద సంఖ్యలో హాజరై ఈ మహా ధర్నాను చారిత్రక విజయం చేద్దాం!"}
              </p>

              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#ffea75]">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-2.5 py-1.5 border border-white/15">
                  <Calendar className="size-3.5 shrink-0 text-[#ffcb05]" />
                  <span>{locale === "en" ? "Dec 27, 2026 | Sunday | 10:00 AM" : "27 డిసెంబర్ 2026 | ఆదివారం | ఉదయం 10:00"}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-2.5 py-1.5 border border-white/15">
                  <MapPin className="size-3.5 shrink-0 text-[#ffcb05]" />
                  <span>{locale === "en" ? "Indira Park, Hyderabad" : "ఇందిరా పార్క్, హైదరాబాద్"}</span>
                </span>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={scrollToAttendancePoll}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#ffcb05] hover:bg-[#fde047] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-[#1a232c] shadow-md transition-colors cursor-pointer"
                >
                  <Vote className="size-4 shrink-0" />
                  <span>
                    {locale === "en"
                      ? "Will You Attend? Vote Yes / No"
                      : "మీరు హాజరవుతున్నారా? (Yes / No ఓటు వేయండి)"}
                  </span>
                  <ArrowRight className="size-4 shrink-0" />
                </button>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    locale === "en"
                      ? "Join Dec 27, 2026 Mala Maha Dharna at Indira Park, Hyderabad! Let's unite for 2 roster points in first 20 and make this meeting a grand success. Confirm attendance: https://www.malamahanadu.org/#dec27-poll"
                      : "డిసెంబర్ 27, 2026 ఆదివారం హైదరాబాద్ ఇందిరా పార్క్‌లో జరిగే 'మాలల మహా ధర్నా'కు అందరం తరలివద్దాం — సభను విజయవంతం చేద్దాం! మీ హాజరును Yes / No పోల్‌లో తెలియజేయండి: https://www.malamahanadu.org/#dec27-poll",
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#018141] hover:bg-[#016a35] px-4 py-2.5 text-xs sm:text-sm font-bold text-white border border-white/25 transition-colors"
                >
                  <Share2 className="size-4 shrink-0" />
                  <span>
                    {locale === "en" ? "Invite on WhatsApp" : "WhatsAppలో ఆహ్వానించండి"}
                  </span>
                </a>
                <Link
                  href="/membership"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 hover:bg-white/25 px-3.5 py-2.5 text-xs sm:text-sm font-bold text-white border border-white/30 transition-colors"
                >
                  <Users className="size-4 shrink-0" />
                  <span>{locale === "en" ? "Join Membership" : "సభ్యత్వ నమోదు"}</span>
                </Link>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setLightboxItemId("gal-maha-dharna-poster-2026")}
              className="hidden lg:block w-44 shrink-0 rounded-xl overflow-hidden border-2 border-[#ffcb05] shadow-xl bg-white hover:scale-[1.03] transition-transform cursor-pointer"
              aria-label={locale === "en" ? "View Dec 27 Maha Dharna Poster" : "డిసెంబర్ 27 మహా ధర్నా పోస్టర్ చూడండి"}
            >
              <Image
                src={optimizeCloudinaryImageUrl(
                  locale === "en"
                    ? SITE_ASSETS.posterCredentialsEn
                    : SITE_ASSETS.posterCredentials,
                  400,
                )}
                alt={locale === "en" ? "Dec 27 Maha Dharna Invitation Poster" : "డిసెంబర్ 27 మహా ధర్నా ఆహ్వాన పోస్టర్"}
                width={400}
                height={533}
                loading="eager"
                decoding="async"
                className="w-full h-auto block"
              />
            </button>
          </div>
        </div>
        {currentFeatured && (
          <div className="mb-5 rounded-xl border-2 border-[#ed1c24] bg-gradient-to-r from-[#0747a6] via-[#0b3b8c] to-[#991b1b] p-4 sm:p-5 text-white shadow-md">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-[#ffcb05] px-3 py-1 text-[11px] font-extrabold leading-none text-[#1a232c]">
                    {currentFeatured.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#ffea75]">
                    <Clock className="size-3.5 shrink-0" />
                    {currentFeatured.date}
                  </span>
                </div>
                <h2 className="font-[family-name:var(--font-display)] text-lg sm:text-2xl font-extrabold leading-snug text-white">
                  {currentFeatured.title}
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveArticleId(currentFeatured.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#ffcb05] px-4 py-2 text-xs sm:text-sm font-extrabold text-[#1a232c] hover:bg-[#fde047] transition-colors cursor-pointer"
                >
                  <span>{locale === "en" ? "Read & View Poster" : "వార్త & పోస్టర్ చూడండి"}</span>
                  <ArrowRight className="size-4 shrink-0" />
                </button>
                {currentFeatured.posterImage && (
                  <a
                    href={currentFeatured.posterImage}
                    download
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/50 bg-black/25 px-3.5 py-2 text-xs sm:text-sm font-bold text-white hover:bg-white/15 transition-colors"
                  >
                    <Download className="size-4 shrink-0" />
                    <span>{locale === "en" ? "Download Poster" : "పోస్టర్ డౌన్‌లోడ్"}</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Column */}
          <div className="lg:col-span-4 rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden flex flex-col">
            <div className="bg-[#00a651] text-white px-4 py-2.5 flex items-center justify-between">
              <h2 className="text-base font-bold tracking-wide">{t.topNewsHeading}</h2>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={featuredNews.length <= 1}
                  onClick={() =>
                    setFeaturedIdx(
                      (i) =>
                        (i - 1 + Math.max(featuredNews.length, 1)) %
                        Math.max(featuredNews.length, 1),
                    )
                  }
                  aria-label={t.prevBannerAria}
                  className="size-6 rounded bg-white/20 inline-flex items-center justify-center hover:bg-white/35 disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  type="button"
                  disabled={featuredNews.length <= 1}
                  onClick={() =>
                    setFeaturedIdx(
                      (i) => (i + 1) % Math.max(featuredNews.length, 1),
                    )
                  }
                  aria-label={t.nextBannerAria}
                  className="size-6 rounded bg-white/20 inline-flex items-center justify-center hover:bg-white/35 disabled:opacity-40 cursor-pointer"
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
              {currentFeatured ? (
                <>
                  <div>
                    <div
                      onClick={() => setActiveArticleId(currentFeatured.id)}
                      className={cn(
                        "relative rounded-lg overflow-hidden mb-3 cursor-pointer",
                        currentFeatured.posterImage
                          ? "aspect-[5/2] bg-[#071530]"
                          : "h-52 bg-slate-100",
                      )}
                    >
                      <Image
                        src={optimizeCloudinaryImageUrl(currentFeatured.image, 760)}
                        alt={currentFeatured.title}
                        width={760}
                        height={420}
                        loading="lazy"
                        decoding="async"
                        className={cn(
                          "size-full",
                          currentFeatured.posterImage
                            ? "object-contain"
                            : "object-cover",
                        )}
                      />
                      <span className="absolute top-2.5 left-2.5 inline-flex items-center rounded bg-[#0747a6] px-2.5 py-1 text-[11px] font-bold leading-none text-white">
                        {currentFeatured.category}
                      </span>
                    </div>
                    <p className="inline-flex items-center gap-1 text-xs text-slate-500 mb-1">
                      <Clock className="size-3.5" />
                      {currentFeatured.date}
                    </p>
                    <h3 className="text-base font-bold text-[#0747a6] leading-snug mb-2">
                      {currentFeatured.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 line-clamp-3">
                      {currentFeatured.excerpt}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setActiveArticleId(currentFeatured.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#d71920] hover:underline cursor-pointer"
                    >
                      {t.readMoreBtn}
                      <ArrowRight className="size-4" />
                    </button>
                    {currentFeatured.posterImage && (
                      <a
                        href={currentFeatured.posterImage}
                        download
                        className="inline-flex items-center gap-1 rounded-md bg-[#0747a6] px-2.5 py-1 text-xs font-bold text-white hover:bg-[#063682] transition-colors"
                      >
                        <Download className="size-3.5 shrink-0" />
                        <span>{locale === "en" ? "Poster PNG" : "పోస్టర్"}</span>
                      </a>
                    )}
                  </div>
                </>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center px-4 py-10 space-y-2.5">
                  <div className="size-12 rounded-full bg-[#e5f0ff] text-[#0747a6] inline-flex items-center justify-center">
                    <Clock className="size-6" />
                  </div>
                  <p className="text-sm font-semibold text-slate-700">{t.emptyNews}</p>
                </div>
              )}
            </div>
          </div>

          {/* Center Column: Gold-framed Stacked News Cards */}
          <div className="lg:col-span-4 rounded-xl border border-[#ffcb05] bg-[#ffcb05]/25 shadow-sm overflow-hidden flex flex-col">
            <div className="bg-[#ed1c24] text-white px-4 py-2.5 flex items-center justify-between">
              <h2 className="text-base font-bold tracking-wide">{t.recentHeading}</h2>
              <span className="inline-flex items-center rounded bg-[#ffcb05] px-2 py-1 text-[10px] font-extrabold leading-none text-[#1a232c]">
                {t.liveBadge}
              </span>
            </div>
            <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
              {topBulletins.length === 0 ? (
                <div className="flex-1 rounded-lg bg-white/90 border border-slate-200 p-6 flex flex-col items-center justify-center text-center space-y-2">
                  <Clock className="size-6 text-[#0747a6]/70" />
                  <p className="text-xs sm:text-sm font-medium text-slate-600">
                    {t.emptyBulletins}
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {topBulletins.map((article) => (
                    <button
                      key={article.id}
                      type="button"
                      onClick={() => setActiveArticleId(article.id)}
                      className="w-full text-left flex items-center gap-3 rounded-lg bg-white p-2.5 border border-slate-200/80 hover:border-[#0747a6] hover:bg-[#e5f0ff]/40 transition-colors cursor-pointer"
                    >
                      <Image
                        src={optimizeCloudinaryImageUrl(article.image, 240)}
                        alt={article.title}
                        width={160}
                        height={128}
                        loading="lazy"
                        decoding="async"
                        className="w-20 h-16 rounded object-cover shrink-0 bg-slate-100"
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="text-xs sm:text-[13px] font-bold text-[#1a232c] leading-snug line-clamp-2">
                          {article.title}
                        </h3>
                        <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-slate-500">
                          <Clock className="size-3" />
                          {article.date}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
              <div className="text-right pt-1">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1 text-sm font-bold text-[#d71920] hover:underline"
                >
                  {t.moreNews}
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Royal-Blue Leadership Showcase (Left Photo + Right Details) */}
          <div className="lg:col-span-4 rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden flex flex-col">
            <div className="bg-[#0747a6] text-white px-4 py-2.5 flex items-center justify-between border-b border-white/15">
              <h2 className="text-base font-bold tracking-wide">{t.leadershipHeading}</h2>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setLeaderIdx((i) => (i - 1 + leaderCount) % leaderCount)
                  }
                  aria-label={t.prevLeaderAria}
                  className="size-6 rounded bg-white/20 inline-flex items-center justify-center hover:bg-[#ffcb05] hover:text-[#1a232c] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <span className="inline-flex items-center rounded bg-[#ffcb05] px-2 py-1 text-[11px] font-extrabold leading-none text-[#1a232c]">
                  {safeLeaderIdx + 1} / {scopedLeaders.length}
                </span>
                <button
                  type="button"
                  onClick={() => setLeaderIdx((i) => (i + 1) % leaderCount)}
                  aria-label={t.nextLeaderAria}
                  className="size-6 rounded bg-white/20 inline-flex items-center justify-center hover:bg-[#ffcb05] hover:text-[#1a232c] transition-colors cursor-pointer"
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#0747a6] via-[#0b4fa2] to-[#1a1f37] px-4 py-3.5 sm:px-5 sm:py-4 border-b-4 border-[#ffcb05] text-white">
              {activeLeader ? (
                <div className="flex items-center gap-3.5 sm:gap-4">
                  <div className="w-20 h-24 sm:w-24 sm:h-28 rounded-xl border-2 border-[#ffcb05] ring-2 ring-white/20 overflow-hidden shadow-lg bg-white shrink-0">
                    {activeLeader.image ? (
                      <Image
                        src={optimizeCloudinaryImageUrl(activeLeader.image, 360)}
                        alt={activeLeader.name}
                        width={192}
                        height={224}
                        loading="lazy"
                        decoding="async"
                        className="size-full object-cover object-top"
                      />
                    ) : (
                      <div
                        aria-label={activeLeader.name}
                        className="size-full flex items-center justify-center bg-slate-100 text-slate-400"
                      >
                        <User className="size-10 sm:size-12" />
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1 text-left space-y-1">
                    <h3 className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold text-white leading-tight drop-shadow-xs">
                      {activeLeader.name}
                    </h3>
                    <div className="inline-flex items-center rounded-full bg-[#ed1c24] px-3 py-1 text-[11px] font-bold leading-none text-white shadow-xs">
                      {activeLeader.shortRole}
                    </div>
                    <p className="text-[11px] sm:text-xs text-blue-100/95 leading-snug line-clamp-2">
                      {activeLeader.role}
                    </p>
                    {activeLeader.location && (
                      <p className="flex items-center gap-1 text-[11px] text-blue-100 pt-0.5">
                        <MapPin className="size-3 text-[#ffcb05] shrink-0" />
                        <span className="truncate">{activeLeader.location}</span>
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="py-6 text-center text-xs text-blue-100">
                  {locale === "en"
                    ? "Leadership directory updating soon."
                    : "నాయకత్వ వివరాలు త్వరలో నవీకరించబడతాయి."}
                </div>
              )}
            </div>

            <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-3 bg-[#fffdf6]">
              {activeLeader ? (
                <div className="rounded-lg bg-white border border-slate-200 border-l-4 border-l-[#0747a6] p-3 text-left shadow-2xs space-y-1.5">
                  <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                    {activeLeader.snippet}
                  </p>
                  {activeLeader.cardSummary && (
                    <p className="text-[11px] font-semibold text-[#018141]">
                      {activeLeader.cardSummary}
                    </p>
                  )}
                </div>
              ) : (
                <div className="rounded-lg bg-white border border-dashed border-slate-200 p-4 text-center text-xs text-slate-500">
                  {locale === "en"
                    ? "Committee updates will be shown once published by Admin."
                    : "అడ్మిన్ ప్రచురించిన వెంటనే నాయకత్వ సమాచారం కనిపిస్తుంది."}
                </div>
              )}

              <div className="pt-2.5 border-t border-amber-200/70 flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  {scopedLeaders.map((leader, idx) => {
                    const selected = idx === safeLeaderIdx;
                    return (
                      <button
                        key={leader.id}
                        type="button"
                        onClick={() => setLeaderIdx(idx)}
                        aria-label={leader.name}
                        title={`${leader.name} — ${leader.shortRole}`}
                        className={cn(
                          "size-9 rounded-full overflow-hidden border-2 transition-all cursor-pointer bg-white",
                          selected
                            ? "border-[#ffcb05] ring-2 ring-[#0747a6] scale-105 shadow-sm"
                            : "border-slate-300 opacity-75 hover:opacity-100 hover:border-[#0747a6]",
                        )}
                      >
                        {leader.image ? (
                          <Image
                            src={optimizeCloudinaryImageUrl(leader.image, 120)}
                            alt={leader.name}
                            width={72}
                            height={72}
                            loading="lazy"
                            decoding="async"
                            className="size-full object-cover object-top"
                          />
                        ) : (
                          <span className="size-full flex items-center justify-center bg-slate-100 text-slate-400">
                            <User className="size-4" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                <Link
                  href={
                    activeLeader
                      ? `/key-persons?leader=${encodeURIComponent(activeLeader.id)}`
                      : "/key-persons"
                  }
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#0747a6] hover:bg-[#018141] px-3.5 py-2 text-xs font-bold text-white transition-colors shrink-0 ml-auto"
                >
                  {t.leadersDetailBtn}
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Viral Social Media Campaign Kit (Dec 27 Maha Dharna & Roster Points Justice) */}
        <div
          id="social-campaign-kit"
          className="mt-6 rounded-xl border-2 border-[#0747a6]/30 bg-gradient-to-br from-[#f8faff] via-white to-[#fff7ed] p-4 sm:p-5 shadow-sm"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 pb-4 border-b border-slate-200">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ed1c24] px-3 py-1 text-[11px] font-extrabold text-white">
                <Share2 className="size-3.5 shrink-0" />
                <span>
                  {locale === "en"
                    ? "DECEMBER 27 MAHA DHARNA • DIGITAL CAMPAIGN KIT"
                    : "డిసెంబర్ 27 మహా ధర్నా • సోషల్ మీడియా ప్రచార కిట్"}
                </span>
              </span>
              <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-base sm:text-xl font-extrabold text-[#0747a6]">
                {locale === "en"
                  ? "Share Roster Point Justice, 5 Demands & Posters Across WhatsApp, Instagram & X"
                  : "రోస్టర్ పాయింట్ల అన్యాయం, 5 డిమాండ్లు & పోస్టర్లను WhatsApp, Instagram & X లో షేర్ చేయండి"}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {(() => {
                const viralCaption =
                  locale === "en"
                    ? `Severe Injustice in Mala Roster Point Allocation!\n\nWhere are Job Opportunities? Where is Equal Share in Education?\n\nGovernment Roster Breakdown:\n• 7th Point: Group-I\n• 2nd & 16th Points: Group-II\n• 22nd Point: Group-III (ZERO in First 20 despite 5% quota!)\n\nDemand: Allocate 2 Roster Points to Malas in First 20 Roster Points!\n\nJoin MALA MAHA DHARNA\nDate: December 27, 2026 | Sunday\nVenue: Indira Park, Hyderabad\n\nWe Want Our Share - Justice for Our Rights!\n#MalaMahaDharnaDec27 #JusticeForMalasInRoster #2RosterPointsInFirst20`
                    : `మాలలకు రోస్టర్ పాయింట్ల కేటాయింపులో తీవ్ర అన్యాయం!\n\nఉద్యోగాల్లో అవకాశాలు ఎక్కడ? విద్యలో సమాన వాటా ఎక్కడ?\n\nప్రభుత్వ రోస్టర్ విధానం:\n• 7వ పాయింట్ – గ్రూప్–I\n• 2, 16వ పాయింట్లు – గ్రూప్–II\n• 22వ పాయింట్ – గ్రూప్–III\nఅంటే మొదటి 20లో గ్రూప్–IIIకి ఒక్క అవకాశం కూడా లేదు!\n\nమా డిమాండ్: మొదటి 20 రోస్టర్ పాయింట్లలో మాలలకు 2 రోస్టర్ పాయింట్లు కేటాయించాలి!\n\nమాలల మహా ధర్నా\nతేదీ: డిసెంబర్ 27, 2026 | ఆదివారం\nవేదిక: ఇందిరా పార్క్, హైదరాబాద్\n\nమా వాటా మాకు కావాలి – మా హక్కులకు న్యాయం కావాలి!\n#MalaMahaDharnaDec27 #JusticeForMalasInRoster #మాలలమహాధర్నా`;
                return (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        if (typeof navigator !== "undefined" && navigator.clipboard) {
                          void navigator.clipboard
                            .writeText(viralCaption)
                            .then(() => {
                              setCopiedCampaign(true);
                              setTimeout(() => setCopiedCampaign(false), 2500);
                            })
                            .catch(() => {});
                        }
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#0747a6] px-3.5 py-2 text-xs font-extrabold text-white hover:bg-[#053580] transition-colors cursor-pointer"
                    >
                      {copiedCampaign ? (
                        <Check className="size-3.5 shrink-0 text-[#ffcb05]" />
                      ) : (
                        <Copy className="size-3.5 shrink-0" />
                      )}
                      <span>
                        {copiedCampaign
                          ? locale === "en"
                            ? "Caption Copied!"
                            : "సందేశం కాపీ అయింది!"
                          : locale === "en"
                            ? "Copy Viral Post Text"
                            : "ప్రచార సందేశం కాపీ చేయండి"}
                      </span>
                    </button>
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(viralCaption)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#018141] px-3.5 py-2 text-xs font-extrabold text-white hover:bg-[#016a35] transition-colors"
                    >
                      <Share2 className="size-3.5 shrink-0" />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(viralCaption.slice(0, 260))}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#111827] px-3.5 py-2 text-xs font-extrabold text-white hover:bg-slate-800 transition-colors"
                    >
                      <span>{locale === "en" ? "Post on X" : "X లో షేర్"}</span>
                    </a>
                  </>
                );
              })()}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {campaignCards.map((card) => (
              <div
                key={card.id}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs flex flex-col justify-between"
              >
                  <button
                  type="button"
                  onClick={() => setLightboxItemId(card.galleryId)}
                  className="block relative h-56 sm:h-60 bg-[#071530] overflow-hidden cursor-pointer group"
                >
                  <Image
                    src={optimizeCloudinaryImageUrl(card.src, 560)}
                    alt={card.title}
                    width={560}
                    height={352}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </button>
                <div className="p-3 space-y-2">
                  <div>
                    <h4 className="text-xs font-extrabold text-[#1a232c] line-clamp-1">
                      {card.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 line-clamp-1">
                      {card.sub}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setLightboxItemId(card.galleryId)}
                      className="text-[11px] font-bold text-[#0747a6] hover:underline cursor-pointer"
                    >
                      {locale === "en" ? "Preview Full" : "పూర్తి పోస్టర్"}
                    </button>
                    <a
                      href={card.src}
                      download
                      className="inline-flex items-center gap-1 rounded bg-[#ffcb05] px-2.5 py-1 text-[11px] font-extrabold text-[#1a232c] hover:bg-[#f5b800] transition-colors"
                    >
                      <Download className="size-3 shrink-0" />
                      <span>{locale === "en" ? "Download" : "డౌన్‌లోడ్"}</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3.5 Regional Programs, Events & Welfare Schemes Hub (Government Bulletin Style) */}
      <section
        id="regional-initiatives"
        className="mx-auto max-w-[1240px] px-4 py-4 space-y-3"
      >
        <div className="rounded-lg border border-[#b4cbd8] bg-[#f8fbfd] px-4 py-3 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <p className="text-xs sm:text-sm font-medium text-slate-700 lg:max-w-xl">
            {t.initiativesSubtitle}
          </p>
          <RegionSwitcher variant="prominent" className="lg:shrink-0 lg:flex-nowrap" />
        </div>

        <div className="rounded-lg border border-[#b4cbd8] bg-white shadow-sm overflow-hidden">
          <div className="bg-[#0099c6] text-white px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <Layers className="size-5 shrink-0 text-white" />
              <h2 className="text-base sm:text-xl font-bold tracking-wide leading-tight">
                {t.initiativesHeading}
              </h2>
              <span className="inline-flex items-center rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-bold leading-none text-white">
                {regionCopy.scopeHints[region]} • {filteredInitiatives.length}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {t.initiativeTabs.map((tab) => {
                const active = initiativeCategory === tab.id;
                const count =
                  tab.id === "all"
                    ? regionInitiatives.length
                    : regionInitiatives.filter((i) => i.category === tab.id).length;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    data-testid={`initiative-tab-${tab.id}`}
                    onClick={() => setInitiativeCategory(tab.id)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-bold leading-none transition-colors cursor-pointer",
                      active
                        ? "bg-white text-[#007a9e] shadow-2xs"
                        : "bg-white/15 text-white hover:bg-white/25",
                    )}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={cn(
                        "inline-flex items-center justify-center rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none",
                        active
                          ? "bg-[#0099c6]/15 text-[#007a9e]"
                          : "bg-white/20 text-white",
                      )}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {filteredInitiatives.length === 0 ? (
            <div className="bg-[#f5f3e4] p-8 text-center text-sm text-slate-600">
              {t.emptyInitiatives}
            </div>
          ) : (
            <div
              data-testid="initiatives-bulletin-list"
              className="gov-scroll max-h-[380px] sm:max-h-[430px] overflow-y-scroll divide-y divide-[#cbd8e0]"
            >
              {filteredInitiatives.map((item, idx) => (
                <a
                  key={item.id}
                  href={`/notices/${item.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={`initiative-row-${item.id}`}
                  className={cn(
                    "group w-full text-left px-4 py-3 sm:px-5 sm:py-3.5 transition-colors block",
                    idx % 2 === 0 ? "bg-[#f5f3e4]" : "bg-[#e8f0f4]",
                    "hover:bg-[#dcebf4]",
                  )}
                >
                  <p className="text-[13px] sm:text-sm font-bold leading-relaxed text-[#0b3d70]">
                    <span>{t.categoryLabels[item.category]}: </span>
                    <span>
                      {item.title} — {item.description}
                    </span>
                    <span>
                      {" "}
                      ({t.regionBadges[item.region]} • {item.locationOrScope} •{" "}
                      {item.scheduleOrBenefit}) -{" "}
                    </span>
                    <span className="text-[#e11d24] group-hover:underline font-extrabold whitespace-nowrap">
                      {ui.schemesBoard.clickHere}
                    </span>
                  </p>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3.7 Government Welfare Schemes & Notifications Bulletin (APPSC-style Scroll Feed) */}
      <GovernmentSchemesBoard />

      {/* 3.8 Mala Community Digital Data & Development Platform Charter */}
      <DigitalMovementSection />

      {/* 4. Regional & Welfare 3-Column Sand Surface (#D7D0B6) */}
      <section className="mx-auto max-w-[1240px] px-4 py-4">
        <div className="rounded-xl bg-[#d7d0b6]/65 border border-[#d7d0b6] p-4 sm:p-5 grid grid-cols-1 md:grid-cols-3 gap-5">
          {regionalColumns.map((col) => (
            <div key={col.title} className="flex flex-col justify-between space-y-3">
              <div>
                <div className={cn("rounded-t-md px-3.5 py-2 text-white font-bold text-sm", col.barColor)}>
                  {col.title}
                </div>
                <div className="bg-white/95 rounded-b-md divide-y divide-slate-200 border border-t-0 border-slate-200">
                  {col.items.length === 0 ? (
                    <div className="p-6 text-center text-xs font-medium text-slate-500">
                      {t.emptyUpdates}
                    </div>
                  ) : (
                    col.items.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveArticleId(item.id)}
                        className="w-full text-left p-3 flex items-center gap-3 hover:bg-[#e5f0ff]/45 transition-colors cursor-pointer"
                      >
                        <Image
                          src={optimizeCloudinaryImageUrl(item.image, 240)}
                          alt={item.title}
                          width={128}
                          height={96}
                          loading="lazy"
                          decoding="async"
                          className="w-16 h-12 rounded object-cover shrink-0 bg-slate-100"
                        />
                        <div className="min-w-0">
                          <h4 className="text-xs font-bold text-[#1a232c] line-clamp-2 leading-snug">
                            {item.title}
                          </h4>
                          <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-slate-500">
                            <Clock className="size-3" />
                            {item.date}
                          </span>
                        </div>
                      </button>
                    ))
                  )}
                </div>
              </div>
              <div className="text-right">
                <Link
                  href={col.moreHref}
                  className="text-xs font-bold text-[#d71920] hover:underline"
                >
                  {col.moreLabel} &raquo;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Vision/Mission + Radial-Blue Poll + Broadcast Spotlight */}
      <section className="mx-auto max-w-[1240px] px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-4">
            <div className="rounded-xl bg-[#fffdf6] border border-amber-200 p-5 shadow-sm">
              <span className="inline-flex items-center rounded bg-[#0747a6] px-2.5 py-1 text-[11px] font-bold leading-none text-white mb-2">
                {content.visionMission.vision.title}
              </span>
              <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#1e3a8a] mb-2">
                {t.visionSubtitle}
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {content.visionMission.vision.description}
              </p>
            </div>
            <div className="rounded-xl bg-[#fffdf6] border border-amber-200 p-5 shadow-sm">
              <span className="inline-flex items-center rounded bg-[#018141] px-2.5 py-1 text-[11px] font-bold leading-none text-white mb-2">
                {content.visionMission.mission.title}
              </span>
              <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#1e3a8a] mb-2">
                {t.missionSubtitle}
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-3">
                {content.visionMission.mission.description}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0747a6] hover:underline"
                >
                  {t.learnMoreInfo}
                  <ArrowRight className="size-3.5" />
                </Link>
                <Link
                  href="/knowledge-centre"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#018141] hover:underline"
                >
                  {locale === "en" ? "Knowledge Centre" : "విజ్ఞాన కేంద్రం"}
                  <ArrowRight className="size-3.5" />
                </Link>
                <Link
                  href="/track"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#d71920] hover:underline"
                >
                  {locale === "en" ? "Track Case" : "దరఖాస్తు ట్రాకింగ్"}
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>
          </div>

          <div
            id="dec27-poll"
            className={cn(
              "lg:col-span-4 scroll-mt-24 rounded-xl p-5 text-white shadow-lg flex flex-col justify-between transition-all duration-500",
              pollHighlight && "ring-4 ring-[#ffcb05] ring-offset-2",
            )}
            style={{
              background: "radial-gradient(circle at top right, #0065b3, #004276)",
            }}
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-[#ffcb05] text-xs font-bold tracking-wider mb-2">
                <span className="inline-flex items-center gap-2">
                  <Vote className="size-4 shrink-0" />
                  <span>
                    {pollOptions.some((o) => o.id.startsWith("dec27-attend-"))
                      ? locale === "en"
                        ? "DEC 27 MEETING • YES / NO POLL"
                        : "డిసెంబర్ 27 సభ హాజరు పోల్ • YES / NO"
                      : t.pollBadge}
                  </span>
                </span>
                {isPollOpen && (
                  <span className="inline-flex items-center rounded-full bg-[#ed1c24] px-2 py-0.5 text-[10px] font-extrabold text-white">
                    LIVE
                  </span>
                )}
              </div>
              {pollOptions.length === 0 || !activePollQuestion ? (
                <div className="rounded-xl border border-dashed border-white/30 bg-white/5 p-6 text-center space-y-2 my-4">
                  <Vote className="size-7 text-[#ffcb05] mx-auto" />
                  <h3 className="text-sm sm:text-base font-bold text-white">
                    {t.emptyPollTitle}
                  </h3>
                  <p className="text-xs text-blue-100 leading-relaxed">
                    {t.emptyPollDesc}
                  </p>
                </div>
              ) : (
                <>
                  <h3 className="text-base sm:text-lg font-bold leading-snug mb-1.5">
                    {activePollQuestion}
                  </h3>
                  {activePollSubQuestion && (
                    <p className="text-xs text-blue-100 mb-4">
                      {activePollSubQuestion}
                    </p>
                  )}

                  <div role="radiogroup" aria-label={activePollQuestion} className="space-y-3 mt-3">
                    {pollOptions.map((option) => {
                      const pct =
                        totalVotes > 0
                          ? Math.round((option.votes / totalVotes) * 100)
                          : 0;
                      const isChosen = votedOption === option.id;
                      const isSubmittingThis = pollSubmittingId === option.id;
                      const isDisabled = Boolean(votedOption) || Boolean(pollSubmittingId) || !isPollOpen;
                      const localizedLabel =
                        locale === "en"
                          ? (option.labelEn ||
                              content.poll.options.find((o) => o.id === option.id)?.label ||
                              option.label)
                          : (option.label ||
                              content.poll.options.find((o) => o.id === option.id)?.label ||
                              option.labelEn ||
                              "");
                      const isYesOpt =
                        option.id.toLowerCase().includes("yes") ||
                        option.label.includes("అవును") ||
                        (option.labelEn ?? "").toLowerCase().startsWith("yes");
                      const isNoOpt =
                        option.id.toLowerCase().includes("no") ||
                        option.label.includes("కాదు") ||
                        (option.labelEn ?? "").toLowerCase().startsWith("no");
                      return (
                        <label
                          key={option.id}
                          className={cn(
                            "block rounded-lg border p-3 transition-colors",
                            isDisabled ? "cursor-default" : "cursor-pointer",
                            isChosen || isSubmittingThis
                              ? "border-[#ffcb05] bg-white/15"
                              : "border-white/25 bg-white/5 hover:bg-white/10",
                          )}
                        >
                          <div className="flex items-start gap-2.5 text-xs sm:text-sm font-medium">
                            <input
                              type="radio"
                              name="community-poll"
                              value={option.id}
                              checked={isChosen || isSubmittingThis}
                              disabled={isDisabled}
                              onChange={() => void handlePollOptionSelect(option.id)}
                              className="mt-0.5 accent-[#ffcb05]"
                            />
                            <span className="flex-1 flex items-center justify-between gap-2">
                              <span>{localizedLabel}</span>
                              {isYesOpt && (
                                <span className="shrink-0 inline-flex items-center rounded bg-[#018141] px-2 py-0.5 text-[10px] font-extrabold text-white border border-white/25">
                                  YES
                                </span>
                              )}
                              {isNoOpt && (
                                <span className="shrink-0 inline-flex items-center rounded bg-[#b91c1c] px-2 py-0.5 text-[10px] font-extrabold text-white border border-white/25">
                                  NO
                                </span>
                              )}
                            </span>
                          </div>
                          {(votedOption || !isPollOpen) && (
                            <div className="mt-2">
                              <div className="flex justify-between text-[11px] text-[#ffcb05] font-semibold mb-1">
                                <span>{option.votes} {t.votesUnit}</span>
                                <span>{pct}%</span>
                              </div>
                              <div className="h-1.5 w-full rounded-full bg-white/20 overflow-hidden">
                                <div
                                  className="h-full bg-[#ffcb05] rounded-full transition-all duration-500"
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                            </div>
                          )}
                        </label>
                      );
                    })}

                    {pollError && (
                      <p className="text-xs font-semibold text-[#ffcb05] mt-2">
                        {pollError}
                      </p>
                    )}

                    <div className="pt-2 flex items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#ffcb05]">
                        {!isPollOpen ? (
                          <span>{locale === "en" ? "Poll Closed" : "పోలింగ్ ముగిసింది"}</span>
                        ) : pollSubmittingId ? (
                          <span>{locale === "en" ? "Recording vote..." : "ఓటు నమోదవుతోంది..."}</span>
                        ) : votedOption ? (
                          <>
                            <CheckCircle2 className="size-3.5 shrink-0 text-[#ffcb05]" />
                            <span>{t.votedBtn}</span>
                          </>
                        ) : (
                          <span className="text-blue-100 font-normal">
                            {locale === "en" ? "Click Yes or No to vote instantly" : "ఓటు వేయడానికి Yes లేదా No నొక్కండి"}
                          </span>
                        )}
                      </span>
                      <span className="text-blue-100 shrink-0">
                        {t.totalResponsesPrefix} {totalVotes} {t.totalResponsesSuffix}
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="lg:col-span-4 rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden flex flex-col">
            <div className="bg-gradient-to-r from-[#0747a6] to-[#018141] text-white px-4 py-2.5 flex items-center justify-between">
              <h2 className="text-base font-bold">{t.broadcastHeading}</h2>
              <Link href="/gallery" className="text-xs font-semibold text-[#ffcb05] hover:underline">
                {t.viewAll}
              </Link>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
              {currentVideo ? (
                <>
                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => setLightboxItemId(currentVideo.id)}
                      className="group relative w-full aspect-video rounded-lg overflow-hidden bg-slate-900 cursor-pointer"
                    >
                      <Image
                        src={optimizeCloudinaryImageUrl(currentVideo.thumbnail, 640)}
                        alt={currentVideo.title}
                        width={640}
                        height={360}
                        loading="lazy"
                        decoding="async"
                        className="size-full object-cover opacity-85 group-hover:scale-105 transition-transform"
                      />
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <span className="size-12 rounded-full bg-[#ed1c24] text-white inline-flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                          <Play className="size-5 ml-0.5" />
                        </span>
                      </div>
                    </button>
                    <h4 className="text-sm font-bold text-[#1a232c]">
                      {currentVideo.title}
                    </h4>
                    <p className="text-xs text-slate-600 line-clamp-2">
                      {currentVideo.description}
                    </p>
                  </div>

                  <div className="space-y-1.5 border-t border-slate-100 pt-2.5">
                    {videoItems.map((vid, idx) => (
                      <button
                        key={vid.id}
                        type="button"
                        onClick={() => setActiveVideoIdx(idx)}
                        className={cn(
                          "w-full text-left rounded-md px-2.5 py-2 text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer",
                          safeVideoIdx === idx
                            ? "bg-[#e5f0ff] text-[#0747a6]"
                            : "hover:bg-slate-50 text-slate-700",
                        )}
                      >
                        <span className="truncate pr-2">{vid.title}</span>
                        <Play className="size-3.5 shrink-0 text-[#ed1c24]" />
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <div className="flex-1 rounded-lg border border-dashed border-slate-200 bg-slate-50 p-6 flex flex-col items-center justify-center text-center space-y-2">
                  <div className="size-11 rounded-full bg-[#0747a6]/10 text-[#0747a6] inline-flex items-center justify-center">
                    <Play className="size-5 ml-0.5" />
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-slate-600">
                    {t.emptyBroadcast}
                  </p>
                </div>
              )}

              <a
                href="https://www.youtube.com/@Malamahanadu-l5d"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#FF0000] px-3 py-2 text-xs font-bold text-white hover:opacity-90 transition-opacity"
              >
                <YoutubeIcon className="size-4 shrink-0" />
                <span>
                  {locale === "en"
                    ? "Watch on YouTube (@Malamahanadu-l5d)"
                    : "యూట్యూబ్‌లో చూడండి (@Malamahanadu-l5d)"}
                </span>
                <ExternalLink className="size-3.5 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Founder & Constitutional Inspiration Tribute Banner */}
      <section className="mx-auto max-w-[1240px] px-4 py-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#1a232c]">
              {t.founderHeading}
            </h2>
            <p className="text-xl sm:text-2xl italic font-medium text-[#0747a6]">
              {t.founderSubheading}
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              {content.visionMission.aboutDescription}
            </p>
            <div className="pt-2">
              <Link
                href="/about#historical-background"
                className="inline-flex items-center gap-2 rounded bg-[#d4d4d8] hover:bg-[#ffcb05] px-4 py-2 text-sm font-bold text-[#1a232c] transition-colors"
              >
                {t.learnMoreInfo}
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-8 rounded-xl overflow-hidden border border-slate-200 shadow-md h-64 sm:h-80 relative">
              <Image
                src={optimizeCloudinaryImageUrl(SITE_ASSETS.bannerFounderTribute, 960)}
                alt={locale === "en" ? "Tribute at Babasaheb Dr. B.R. Ambedkar Statue" : "బాబాసాహెబ్ అంబేద్కర్ విగ్రహానికి నివాళి"}
                width={960}
                height={540}
                loading="lazy"
                decoding="async"
                className="size-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-5">
                <p className="text-sm sm:text-base font-bold text-white">
                  {t.founderCaption}
                </p>
              </div>
            </div>
            <div className="md:col-span-4 rounded-xl bg-[#fffdf6] border border-amber-200 p-5 shadow-md flex flex-col items-center text-center space-y-3 min-h-64 sm:min-h-80 justify-center">
              <Image
                src={optimizeCloudinaryImageUrl(SITE_ASSETS.pvRao, 320)}
                alt={t.pvRaoName}
                width={128}
                height={128}
                loading="lazy"
                decoding="async"
                className="size-32 rounded-full object-cover border-4 border-[#0747a6] shadow"
              />
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0747a6]">
                  {t.pvRaoName}
                </h3>
                <p className="text-xs font-bold text-[#018141]">
                  {t.pvRaoRole}
                </p>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t.pvRaoBio}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. 4-Column Community Pillars Showcase (Natural Photography + Clean Bottom Scrim) */}
      <section className="mx-auto max-w-[1240px] px-4 py-6">
        <div className="mb-5">
          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#1a232c]">
            {t.pillarsHeading}
          </h2>
          <p className="text-lg sm:text-2xl italic text-slate-600 mt-1">
            {t.pillarsSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
          {content.pillarShowcase.map((pillar) => (
            <Link
              key={pillar.id}
              href={pillar.href}
              className="group relative h-[260px] sm:h-[420px] rounded-xl overflow-hidden border-2 border-[#ed1c24] shadow-md block bg-slate-900"
            >
              <Image
                src={optimizeCloudinaryImageUrl(pillar.image, 600)}
                alt={pillar.title}
                width={600}
                height={840}
                loading="lazy"
                decoding="async"
                className="size-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 via-45% to-transparent p-2.5 sm:p-5 flex flex-col justify-between text-white">
                <div>
                  <span
                    className={cn(
                      "inline-flex items-center rounded-md px-2 py-1 sm:px-2.5 sm:py-1.5 text-[10px] sm:text-[11px] font-bold leading-none tracking-wide text-white shadow-sm",
                      pillar.overlayClass,
                    )}
                  >
                    {pillar.subtitle}
                  </span>
                </div>
                <div className="space-y-1 sm:space-y-1.5">
                  <h3 className="font-[family-name:var(--font-display)] text-[15px] sm:text-xl md:text-2xl font-bold leading-tight sm:leading-snug drop-shadow">
                    {pillar.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-white/95 leading-snug sm:leading-relaxed line-clamp-2 drop-shadow-sm">
                    {pillar.description}
                  </p>
                  <span className="inline-flex items-center gap-1 pt-0.5 sm:pt-1 text-xs sm:text-base font-bold text-[#ffcb05] group-hover:translate-x-1 transition-transform">
                    {pillar.ctaLabel} &raquo;
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 8. Horizontal Photo & Video Gallery Carousel */}
      <section className="mx-auto max-w-[1240px] px-4 py-6">
        <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          <div className="bg-gradient-to-r from-[#0747a6] to-[#018141] text-white px-5 py-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Images className="size-5 text-[#ffcb05]" />
              <h2 className="text-base sm:text-lg font-bold">
                {t.galleryHeading}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setGalleryOffset(
                    (o) => (o - 1 + Math.max(scopedGallery.length, 1)) % Math.max(scopedGallery.length, 1),
                  )
                }
                aria-label={t.prevBannerAria}
                className="size-7 rounded bg-white/20 inline-flex items-center justify-center hover:bg-white/30 cursor-pointer"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setGalleryOffset((o) => (o + 1) % Math.max(scopedGallery.length, 1))
                }
                aria-label={t.nextBannerAria}
                className="size-7 rounded bg-white/20 inline-flex items-center justify-center hover:bg-white/30 cursor-pointer"
              >
                <ChevronRight className="size-4" />
              </button>
              <Link
                href="/gallery"
                className="ml-2 h-7 inline-flex items-center justify-center rounded bg-[#ffcb05] px-3 text-xs font-bold leading-none text-[#1a232c]"
              >
                {t.moreGalleryBtn}
              </Link>
            </div>
          </div>

          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {visibleGallery.length === 0 ? (
              <div className="col-span-full rounded-lg border border-dashed border-slate-200 bg-slate-50 p-8 text-center space-y-1.5">
                <Images className="size-7 text-[#0747a6]/70 mx-auto" />
                <p className="text-xs sm:text-sm font-medium text-slate-600">
                  {t.emptyGallery}
                </p>
              </div>
            ) : (
              visibleGallery.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxItemId(item.id)}
                  className="group text-left rounded-lg border border-slate-200 overflow-hidden bg-slate-50 hover:border-[#0747a6] transition-colors cursor-pointer"
                >
                  <div
                    className={cn(
                      "relative h-44 overflow-hidden",
                      item.id.includes("poster-2026")
                        ? "bg-[#071530]"
                        : "bg-slate-200",
                    )}
                  >
                    <Image
                      src={optimizeCloudinaryImageUrl(item.thumbnail, 560)}
                      alt={item.title}
                      width={560}
                      height={352}
                      loading="lazy"
                      decoding="async"
                      className={cn(
                        "size-full group-hover:scale-105 transition-transform duration-300",
                        item.id.includes("poster-2026")
                          ? "object-contain"
                          : "object-cover",
                      )}
                    />
                    {item.type === "video" && (
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <span className="size-11 rounded-full bg-[#ed1c24] text-white inline-flex items-center justify-center shadow-lg">
                          <Play className="size-5 ml-0.5" />
                        </span>
                      </div>
                    )}
                    <span className="absolute bottom-2 left-2 inline-flex items-center rounded bg-black/75 px-2.5 py-1 text-[10px] font-bold leading-none text-white">
                      {item.category}
                    </span>
                  </div>
                  <div className="p-3">
                    <h3 className="text-xs sm:text-sm font-bold text-[#1a232c] line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">{item.date}</p>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      </section>

      {/* 9. 33% Social Media Tabs + 67% Quick Membership Gateway */}
      <section className="mx-auto max-w-[1240px] px-4 py-6">
        <div className="rounded-xl bg-[#d7d0b6]/65 border border-[#d7d0b6] border-b-4 border-b-[#ffcb05] p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm flex flex-col">
            <div className="grid grid-cols-4 border-b border-slate-200 bg-slate-50" role="tablist">
              {content.socialChannels.map((tab) => {
                const Icon = SOCIAL_ICON_MAP[tab.id] ?? FacebookIcon;
                const isSelected = activeSocialTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={tab.label}
                    onClick={() => setActiveSocialTab(tab.id)}
                    className={cn(
                      "py-3 flex items-center justify-center transition-colors cursor-pointer",
                      isSelected
                        ? "bg-[#0747a6] text-white"
                        : "text-slate-600 hover:bg-slate-100",
                    )}
                  >
                    <Icon className="size-4" />
                  </button>
                );
              })}
            </div>

            <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3.5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Image
                      src={optimizeCloudinaryImageUrl(SITE_ASSETS.logo, 120)}
                      alt={content.brand.shortName}
                      width={44}
                      height={44}
                      loading="lazy"
                      decoding="async"
                      className="size-10 sm:size-11 rounded-full border border-slate-200 p-0.5 object-contain shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#0747a6] truncate">
                        {activeSocial.label} {t.socialPlatformSuffix}
                      </p>
                      <p className="text-xs text-slate-500 truncate">{activeSocial.handle}</p>
                    </div>
                  </div>
                  <a
                    href={activeSocial.href}
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 inline-flex items-center gap-1 rounded-full border border-[#0747a6]/30 bg-[#e5f0ff] px-2.5 py-1 text-[11px] font-bold text-[#0747a6] hover:bg-[#0747a6] hover:text-white transition-colors"
                  >
                    <span>{locale === "en" ? "Open Link" : "లింక్"}</span>
                    <ExternalLink className="size-3" />
                  </a>
                </div>

                <div className="space-y-2.5">
                  {socialFeedsLoading ? (
                    <div className="space-y-2.5">
                      {[0, 1].map((idx) => (
                        <div
                          key={idx}
                          className="h-20 rounded-lg border border-slate-200 bg-slate-50 animate-pulse"
                        />
                      ))}
                    </div>
                  ) : liveSocialItems.length > 0 ? (
                    liveSocialItems.slice(0, 3).map((post) => (
                      <a
                        key={`${activeSocial.id}-${post.id}`}
                        href={post.url}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full text-left rounded-lg border border-slate-200 bg-slate-50/70 hover:bg-[#e5f0ff]/60 hover:border-[#0747a6]/40 p-2.5 flex items-start gap-2.5 transition-colors group"
                      >
                        {post.thumbnail && (
                          <div className="relative w-20 h-14 shrink-0 rounded-md overflow-hidden bg-white border border-slate-200">
                            <Image
                              src={post.thumbnail}
                              alt={post.title}
                              width={160}
                              height={112}
                              loading="lazy"
                              decoding="async"
                              className="size-full object-cover group-hover:scale-105 transition-transform"
                            />
                            {activeSocial.id === "youtube" && (
                              <span className="absolute inset-0 bg-black/30 flex items-center justify-center">
                                <Play className="size-4 text-white fill-white" />
                              </span>
                            )}
                          </div>
                        )}
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center justify-between gap-2 text-[10px]">
                            <span className="font-bold text-[#018141] truncate">
                              {activeSocial.label}
                            </span>
                            {post.publishedAt && (
                              <span className="text-slate-400 shrink-0">{post.publishedAt}</span>
                            )}
                          </div>
                          <p className="text-xs font-bold text-[#1a232c] group-hover:text-[#0747a6] line-clamp-2 leading-snug">
                            {post.title}
                          </p>
                        </div>
                        <ExternalLink className="size-3.5 text-slate-400 group-hover:text-[#0747a6] shrink-0 mt-0.5" />
                      </a>
                    ))
                  ) : (
                    (() => {
                      const ActivePlatformIcon = SOCIAL_ICON_MAP[activeSocial.id] ?? FacebookIcon;
                      const isVideoChannel = activeSocial.id === "youtube";
                      return (
                        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/80 px-4 py-8 text-center space-y-2.5">
                          <div
                            className="size-11 rounded-full mx-auto text-white inline-flex items-center justify-center shadow-xs"
                            style={{ backgroundColor: activeSocial.color }}
                          >
                            <ActivePlatformIcon className="size-5" />
                          </div>
                          <div className="space-y-1">
                            <p className="text-sm font-bold text-[#1a232c]">
                              {locale === "en"
                                ? isVideoChannel
                                  ? "No Videos Yet"
                                  : "No Posts Yet"
                                : isVideoChannel
                                  ? "ప్రస్తుతం వీడియోలు లేవు"
                                  : "ప్రస్తుతం పోస్టులు లేవు"}
                            </p>
                            <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
                              {locale === "en"
                                ? `No content has been published on ${activeSocial.handle} yet.`
                                : `${activeSocial.label} (${activeSocial.handle}) ఖాతాలో ఇంకా కంటెంట్ అప్‌లోడ్ కాలేదు.`}
                            </p>
                          </div>
                        </div>
                      );
                    })()
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <a
                  href={activeSocial.href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-xs font-bold text-white transition-opacity hover:opacity-90"
                  style={{ backgroundColor: activeSocial.color }}
                >
                  <span>
                    {locale === "en"
                      ? `${t.socialFollowPrefix} ${activeSocial.label} (${activeSocial.handle})`
                      : `${activeSocial.label} పేజీ లింక్ తెరవండి (${activeSocial.handle})`}
                  </span>
                  <ExternalLink className="size-3.5 shrink-0" />
                </a>
                <Link
                  href="/social-media"
                  className="w-full inline-flex items-center justify-center gap-1.5 text-[11px] font-bold text-[#0747a6] hover:text-[#018141] hover:underline py-0.5"
                >
                  <span>
                    {locale === "en"
                      ? "View All Social Media Updates"
                      : "అన్ని సోషల్ మీడియా అప్‌డేట్లు చూడండి"}
                  </span>
                  <ArrowRight className="size-3" />
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="bg-[#ed1c24] text-white px-5 py-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-lg font-bold">
                {t.quickJoinHeading}
              </h2>
              <span className="inline-flex items-center rounded bg-[#ffcb05] px-2.5 py-1 text-[11px] font-extrabold leading-none text-[#1a232c]">
                {t.quickJoinBadge}
              </span>
            </div>

            <form noValidate onSubmit={handleQuickJoinSubmit} className="p-5 space-y-4">
              <p className="text-sm font-bold text-[#1a232c]">
                {t.quickJoinStep}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-3">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.titleLabel}
                  </label>
                  <select
                    value={quickTitleIdx}
                    onChange={(e) => setQuickTitleIdx(Number(e.target.value))}
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:border-[#0747a6] focus:outline-none"
                  >
                    {t.titleOptions.map((opt, idx) => (
                      <option key={opt.value} value={idx}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-9">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.fullNameLabel}
                  </label>
                  <input
                    type="text"
                    spellCheck={locale === "en"}
                    value={quickName}
                    onChange={(e) =>
                      setQuickName(
                        locale === "te"
                          ? convertCompletedWordsToTelugu(e.target.value)
                          : e.target.value,
                      )
                    }
                    onBlur={() => {
                      if (locale === "te" && hasLatinLetters(quickName)) {
                        setQuickName(transliterateToTelugu(quickName));
                      }
                    }}
                    placeholder={t.fullNamePlaceholder}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-[#0747a6] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.phoneLabel}
                  </label>
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={quickPhone}
                    onChange={(e) => setQuickPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                    placeholder={t.phonePlaceholder}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-[#0747a6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.emailLabel}
                  </label>
                  <input
                    type="email"
                    value={quickEmail}
                    onChange={(e) => setQuickEmail(e.target.value)}
                    placeholder={locale === "en" ? "your.email@example.com" : "మీరు@example.com"}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-[#0747a6] focus:outline-none"
                  />
                </div>
              </div>

              <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={quickAccepted}
                  onChange={(e) => setQuickAccepted(e.target.checked)}
                  className="mt-0.5 accent-[#0747a6]"
                />
                <span>{t.quickConfirmText}</span>
              </label>

              {quickError && (
                <p className="text-xs font-semibold text-[#d71920]">{quickError}</p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <FileText className="size-4 text-[#bf2420]" />
                  <Link href="/donations" className="font-semibold hover:text-[#0747a6] hover:underline">
                    {t.quickBankHint}
                  </Link>
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-md bg-[#bf2420] hover:bg-[#fccd05] hover:text-[#1a232c] px-5 py-2 text-sm font-bold text-white transition-colors cursor-pointer"
                >
                  {t.quickNextBtn}
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <AdBannerFeedSection ads={midAds} locale={locale} variant="mid_feed" />

      <GoogleFormsEmbedSection forms={scopedForms} locale={locale} />

      {/* 10. Testimonials + About Mala Mahanadu */}
      <section id="testimonials" className="mx-auto max-w-[1240px] px-4 py-8 space-y-8">
        {scopedTestimonials.length > 0 && (
          <div>
            <div className="text-center max-w-2xl mx-auto mb-6">
              <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#0747a6]">
                {t.testimonialsHeading}
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                {t.testimonialsSubheading}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {scopedTestimonials.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-[#fffdf6] p-5 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-1 text-[#f59e0b]">
                        {Array.from({ length: item.rating }).map((_, idx) => (
                          <Star key={idx} className="size-4 fill-current" />
                        ))}
                      </div>
                      <Quote className="size-5 text-[#0747a6]/30" />
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed italic">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-amber-200/70 flex items-center gap-3">
                    <span className="size-9 rounded-full bg-[#0747a6] text-[#ffcb05] font-bold text-sm inline-flex items-center justify-center">
                      {item.initial}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#1a232c]">{item.name}</p>
                      <p className="text-xs text-slate-500">{item.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="rounded-2xl bg-[#1a1f37] text-white p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6 space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ffcb05] px-3.5 py-1.5 text-xs font-bold leading-none text-[#1a232c]">
              <Users className="size-3.5 shrink-0" />
              <span>{content.visionMission.orgHeading}</span>
            </span>
            <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold">
              {t.orgHeading}
            </h2>
            <p className="text-sm text-slate-200 leading-relaxed">
              {content.visionMission.orgDescription}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#ffcb05] px-4 py-2 text-sm font-bold text-[#1a232c] hover:bg-[#f5b800] transition-colors"
              >
                {t.orgLearnMore}
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/district-persons"
                className="inline-flex items-center gap-1.5 rounded-md border border-white/30 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                {t.orgDistrictList}
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6 grid grid-cols-2 gap-3">
            <Image
              src={optimizeCloudinaryImageUrl(SITE_ASSETS.gathering1, 640)}
              alt={locale === "en" ? "Mala Mahanadu Solidarity Sabha" : "మాల మహానాడు సభ"}
              width={640}
              height={420}
              loading="lazy"
              decoding="async"
              className="w-full h-48 sm:h-56 object-cover rounded-xl border-2 border-[#ffcb05]/60"
            />
            <Image
              src={optimizeCloudinaryImageUrl(SITE_ASSETS.gathering2, 640)}
              alt={locale === "en" ? "Ambedkar Statue Tribute" : "అంబేద్కర్ నివాళి కార్యక్రమం"}
              width={640}
              height={420}
              loading="lazy"
              decoding="async"
              className="w-full h-48 sm:h-56 object-cover rounded-xl border-2 border-[#ffcb05]/60"
            />
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxItem && (() => {
        const videoMedia = getVideoEmbedInfo(lightboxItem.src);
        return (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            onClick={() => setLightboxItemId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl rounded-xl bg-white overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-4 py-3 bg-[#0747a6] text-white">
                <h3 className="text-sm sm:text-base font-bold truncate pr-4">
                  {lightboxItem.title}
                </h3>
                <button
                  type="button"
                  onClick={() => setLightboxItemId(null)}
                  aria-label={t.closeLabel}
                  className="rounded-full p-1 hover:bg-white/20 cursor-pointer"
                >
                  <X className="size-5" />
                </button>
              </div>
              <div className="bg-black flex items-center justify-center">
                {lightboxItem.type === "video" ? (
                  <div className="w-full aspect-video bg-black flex items-center justify-center">
                    {videoMedia.isDirectVideo ? (
                      <video
                        src={videoMedia.embedSrc}
                        poster={optimizeCloudinaryImageUrl(lightboxItem.thumbnail, 800)}
                        controls
                        autoPlay
                        playsInline
                        preload="metadata"
                        className="size-full object-contain"
                      />
                    ) : (
                      <iframe
                        src={videoMedia.embedSrc}
                        title={lightboxItem.title}
                        className="size-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    )}
                  </div>
                ) : (
                  <Image
                    src={optimizeCloudinaryImageUrl(lightboxItem.src, 1400)}
                    alt={lightboxItem.title}
                    width={1400}
                    height={900}
                    decoding="async"
                    className="max-h-[70vh] w-auto h-auto max-w-full object-contain"
                  />
                )}
              </div>
              <div className="p-4 text-sm text-slate-700 flex items-center justify-between gap-4">
                <p>{lightboxItem.description}</p>
                <span className="shrink-0 text-xs font-semibold text-[#0747a6]">
                  {lightboxItem.date}
                </span>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.title}
          onClick={() => setActiveArticleId(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-xl bg-white overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
          >
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#0747a6] text-white">
              <span className="inline-flex items-center rounded bg-[#ffcb05] px-2.5 py-1 text-xs font-bold leading-none text-[#1a232c]">
                {activeArticle.category}
              </span>
              <button
                type="button"
                onClick={() => setActiveArticleId(null)}
                aria-label={t.closeLabel}
                className="rounded-full p-1 hover:bg-white/20 cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-4">
              {activeArticle.posterImage ? (
                <div className="rounded-xl bg-[#071530] p-3 border border-amber-300 flex justify-center">
                  <Image
                    src={optimizeCloudinaryImageUrl(activeArticle.posterImage, 1000)}
                    alt={activeArticle.title}
                    width={1000}
                    height={1200}
                    decoding="async"
                    className="max-h-[62vh] w-auto h-auto max-w-full object-contain rounded-lg shadow-lg"
                  />
                </div>
              ) : (
                <Image
                  src={optimizeCloudinaryImageUrl(activeArticle.image, 800)}
                  alt={activeArticle.title}
                  width={800}
                  height={448}
                  decoding="async"
                  className="w-full h-56 object-cover rounded-lg border border-slate-200"
                />
              )}
              <div>
                <p className="text-xs text-slate-500 mb-1">
                  {activeArticle.date} • {activeArticle.author || content.brand.shortName}
                </p>
                <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold text-[#1a232c]">
                  {activeArticle.title}
                </h3>
              </div>
              <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                {activeArticle.body.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
            <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex flex-wrap justify-between items-center gap-2">
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/membership"
                  className="text-xs font-bold text-[#0747a6] hover:underline inline-flex items-center gap-1"
                >
                  <CheckCircle2 className="size-3.5" />
                  {t.joinMembership}
                </Link>
                {activeArticle.posterImage && (
                  <a
                    href={activeArticle.posterImage}
                    download
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#018141] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#016a35] transition-colors"
                  >
                    <Download className="size-3.5 shrink-0" />
                    <span>{locale === "en" ? "Download Official Poster" : "అధికారిక పోస్టర్ డౌన్‌లోడ్"}</span>
                  </a>
                )}
              </div>
              <button
                type="button"
                onClick={() => setActiveArticleId(null)}
                className="rounded-md bg-[#0747a6] px-4 py-1.5 text-xs font-bold text-white cursor-pointer"
              >
                {t.closeLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

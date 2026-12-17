"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  ChevronRight,
  ChevronUp,
  FileWarning,
  HeartHandshake,
  Home,
  IdCard,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  ShieldCheck,
  UserPlus,
  X,
} from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  XTwitterIcon,
  YoutubeIcon,
} from "@/components/sites/malamahanadu/SocialIcons";
import { LanguageSwitchButton } from "@/components/sites/malamahanadu/LanguageSwitchButton";
import { RegionSwitcher } from "@/components/sites/malamahanadu/RegionSwitcher";
import { WelcomeBannerOverlay } from "@/components/sites/malamahanadu/WelcomeBannerOverlay";
import { optimizeCloudinaryImageUrl } from "@/lib/cloudinary-url";
import { SITE_ASSETS } from "@/lib/malamahanadu-data";
import { filterByRegion, getUiCopy, syncDocumentLocale } from "@/lib/malamahanadu-i18n";
import {
  bootstrapPublicStore,
  recordVisitorSession,
  useLocale,
  usePortalContent,
  useRegion,
} from "@/lib/malamahanadu-store";
import { cn } from "@/lib/utils";

interface SiteShellProps {
  children: React.ReactNode;
  showFloatingToast?: boolean;
  showWelcomeOverlay?: boolean;
}

export function SiteShell({
  children,
  showFloatingToast = true,
  showWelcomeOverlay = showFloatingToast,
}: SiteShellProps) {
  const pathname = usePathname();
  const router = useRouter();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMobileItem, setExpandedMobileItem] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [toastDismissed, setToastDismissed] = useState(false);
  const [isFooterVisible, setIsFooterVisible] = useState(false);
  const footerRef = useRef<HTMLElement | null>(null);
  const locale = useLocale();
  const region = useRegion();
  const ui = getUiCopy(locale);
  const t = ui.shell;
  const data = usePortalContent();

  useEffect(() => {
    return syncDocumentLocale(pathname, locale);
  }, [locale, pathname]);

  useEffect(() => {
    recordVisitorSession();
    void bootstrapPublicStore();
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    const navEntry = window.performance?.getEntriesByType?.("navigation")?.[0] as
      | PerformanceNavigationTiming
      | undefined;
    const isReload = navEntry?.type === "reload";
    const forceTop = window.sessionStorage.getItem("mm_force_top") === "1";
    if (forceTop) {
      window.sessionStorage.removeItem("mm_force_top");
    }
    if (isReload && window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    let rafId = 0;
    const snapToTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    };
    if (forceTop || isReload || !window.location.hash) {
      snapToTop();
      rafId = window.requestAnimationFrame(snapToTop);
    }
    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted || isReload || !window.location.hash) {
        snapToTop();
      }
    };
    window.addEventListener("pageshow", handlePageShow);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 180);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pageshow", handlePageShow);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const footerEl = footerRef.current;
    if (!footerEl || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        setIsFooterVisible(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.05 },
    );
    observer.observe(footerEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!searchOpen && !mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [searchOpen, mobileOpen]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const articleMatches = data.newsArticles.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.excerpt.toLowerCase().includes(q) ||
        n.category.toLowerCase().includes(q),
    ).map((n) => ({
      title: n.title,
      subtitle: `${n.category} • ${n.date}`,
      href: "/#news-bulletins",
    }));

    const schemeMatches = data.governmentSchemes
      .filter(
        (s) =>
          s.headline.toLowerCase().includes(q) ||
          s.department.toLowerCase().includes(q) ||
          s.benefitSummary.toLowerCase().includes(q) ||
          s.notificationNo.toLowerCase().includes(q),
      )
      .map((s) => ({
        title: s.headline,
        subtitle: s.department,
        href: `/notices/${encodeURIComponent(s.id)}`,
      }));

    const knowledgeMatches = data.knowledgeCentre
      .filter(
        (k) =>
          k.title.toLowerCase().includes(q) ||
          k.summary.toLowerCase().includes(q) ||
          k.category.toLowerCase().includes(q),
      )
      .map((k) => ({
        title: k.title,
        subtitle: k.category,
        href: `/knowledge-centre?q=${encodeURIComponent(searchQuery.trim())}`,
      }));

    const leaderMatches = data.keyLeaders.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.role.toLowerCase().includes(q) ||
        l.snippet.toLowerCase().includes(q),
    ).map((l) => ({
      title: l.name,
      subtitle: l.role,
      href: `/key-persons?leader=${encodeURIComponent(l.id)}`,
    }));

    const importantMatches = data.importantPersons.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.role.toLowerCase().includes(q) ||
        l.snippet.toLowerCase().includes(q),
    ).map((l) => ({
      title: l.name,
      subtitle: l.role,
      href: `/important-persons?leader=${encodeURIComponent(l.id)}`,
    }));

    const districtMatches = data.districtPresidents.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.district.toLowerCase().includes(q),
    ).map((d) => ({
      title: `${d.name} (${d.district})`,
      subtitle: d.location,
      href: "/district-persons",
    }));

    const routeMatches = (
      locale === "en"
        ? [
            { title: "Membership Enrollment & Digital ID Card", subtitle: "Membership Portal", href: "/membership" },
            { title: "Verify Member Identity", subtitle: "QR & ID Verification", href: "/verify" },
            { title: "Donations & Support", subtitle: "UPI, Bank & Receipt", href: "/donations" },
            { title: "File a Complaint", subtitle: "Public Grievance Desk", href: "/complaints" },
            { title: "Track Application & Grievance", subtitle: "Status Tracker", href: "/track" },
            { title: "Knowledge Centre & Awareness", subtitle: "Guides, History & Constitution", href: "/knowledge-centre" },
            { title: "About Mala Community & History", subtitle: "Vision, Mission & History", href: "/about" },
            { title: "Photo & Video Gallery", subtitle: "Community Events", href: "/gallery" },
          ]
        : [
            { title: "సభ్యత్వ నమోదు & డిజిటల్ ఐడీ కార్డు", subtitle: "సభ్యత్వ పోర్టల్", href: "/membership" },
            { title: "సభ్యుని గుర్తింపు తనిఖీ", subtitle: "క్యూఆర్ & ఐడీ వెరిఫికేషన్", href: "/verify" },
            { title: "విరాళాలు & సహాయం", subtitle: "యూపీఐ, బ్యాంక్ & రసీదు", href: "/donations" },
            { title: "ఫిర్యాదు నమోదు", subtitle: "ప్రజా ఫిర్యాదుల విభాగం", href: "/complaints" },
            { title: "దరఖాస్తు & ఫిర్యాదు ట్రాకర్", subtitle: "స్థితిగతులు తనిఖీ", href: "/track" },
            { title: "జ్ఞాన & అవగాహన కేంద్రం", subtitle: "మార్గదర్శకాలు, చరిత్ర & రాజ్యాంగం", href: "/knowledge-centre" },
            { title: "మాల సమాజం & చరిత్ర", subtitle: "లక్ష్యం, ఆశయం & చరిత్ర", href: "/about" },
            { title: "ఫోటో & వీడియో గ్యాలరీ", subtitle: "సమాజ కార్యక్రమాలు", href: "/gallery" },
          ]
    ).filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.subtitle.toLowerCase().includes(q),
    );

    const initiativeMatches = data.regionalInitiatives.filter(
      (i) =>
        i.title.toLowerCase().includes(q) ||
        i.subtitle.toLowerCase().includes(q) ||
        i.description.toLowerCase().includes(q) ||
        i.locationOrScope.toLowerCase().includes(q),
    ).map((i) => ({
      title: i.title,
      subtitle: `${i.subtitle} • ${i.locationOrScope}`,
      href: `/notices/${encodeURIComponent(i.id)}`,
    }));

    return [
      ...routeMatches,
      ...initiativeMatches,
      ...schemeMatches,
      ...knowledgeMatches,
      ...leaderMatches,
      ...importantMatches,
      ...districtMatches,
      ...articleMatches,
    ].slice(0, 10);
  }, [searchQuery, data, locale]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    setMobileOpen(false);
    setSearchOpen(false);
    if (typeof window !== "undefined") {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      if (pathname === "/") {
        if (window.location.hash) {
          window.history.replaceState(null, "", window.location.pathname + window.location.search);
        }
        window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
        router.refresh();
      } else {
        window.sessionStorage.setItem("mm_force_top", "1");
        router.push("/");
      }
    }
  };

  const regionTickers = useMemo(
    () => filterByRegion(data.tickerHeadlines, region),
    [data.tickerHeadlines, region],
  );
  const featuredHeadline = regionTickers[0] ?? data.tickerHeadlines[0];

  return (
    <div id="Top" className="min-h-screen flex flex-col bg-white text-[#1a232c]">
      {/* 1. Top Region Selection Bar */}
      <div className="no-print bg-white border-b border-slate-200 text-xs">
        <div className="mx-auto max-w-[1240px] px-4 py-1.5 flex items-center justify-between gap-2">
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-600">
            <MapPin className="size-3.5 text-[#0747a6] shrink-0" />
            <span>{ui.regionSwitcher.scopeHints[region]}</span>
          </span>
          <RegionSwitcher variant="compact" className="ml-auto" />
        </div>
      </div>

      {/* 2. Mala Mahanadu Branding Midbar */}
      <header className="no-print bg-gradient-to-r from-[#fffdf6] via-white to-[#eef5ff] border-b border-slate-200">
        <div className="mx-auto max-w-[1240px] px-4 py-3 md:py-4 flex flex-wrap items-center justify-between gap-4">
          {/* Left Emblem + Title */}
          <Link href="/" onClick={handleHomeClick} className="flex items-center gap-3.5 group">
            <div className="relative size-14 sm:size-20 shrink-0 rounded-full border-2 border-[#0747a6] bg-white p-1 shadow-sm transition-transform group-hover:scale-105">
              <Image
                src={optimizeCloudinaryImageUrl(SITE_ASSETS.logo, 160)}
                alt={`${data.brand.name} (Mala Mahanadu / MalaMahanadu Official Emblem)`}
                width={80}
                height={80}
                preload
                decoding="async"
                className="size-full object-contain rounded-full"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-black tracking-tight text-[#0747a6]">
                  {data.brand.name}
                </span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-[#018141]">
                {data.brand.tagline} — {data.brand.slogan}
              </p>
              <p className="hidden lg:block text-xs text-slate-600">
                {data.brand.sloganSub}
              </p>
            </div>
          </Link>

          {/* Center-Right Socials & Action Buttons */}
          <div className="flex items-center gap-3 ml-auto">
            <div className="hidden xl:flex items-center gap-2 mr-1">
              {data.socialChannels.map((social) => {
                const iconMap = {
                  facebook: { bg: "bg-[#1877F2]", icon: FacebookIcon },
                  twitter: { bg: "bg-[#111827]", icon: XTwitterIcon },
                  instagram: { bg: "bg-[#E4405F]", icon: InstagramIcon },
                  youtube: { bg: "bg-[#FF0000]", icon: YoutubeIcon },
                } as const;
                const entry = iconMap[social.id as keyof typeof iconMap] ?? iconMap.facebook;
                const Icon = entry.icon;
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${social.label} (${social.handle})`}
                    title={`${social.label} — ${social.handle}`}
                    className={cn(
                      "size-8 rounded-full text-white inline-flex items-center justify-center shadow-xs hover:scale-110 transition-transform",
                      entry.bg,
                    )}
                  >
                    <Icon className="size-4" />
                  </a>
                );
              })}
            </div>

            {/* Dual Signature CTAs (Desktop only; mobile/tablet use sticky bar CTAs) */}
            <div className="hidden lg:flex items-center gap-2.5">
              <Link
                href="/membership"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#ed1c24] px-4 py-2 text-sm font-bold leading-none text-white shadow-sm hover:bg-[#c8151c] transition-colors"
              >
                <UserPlus className="size-4 shrink-0" />
                <span>{t.joinCta}</span>
              </Link>
              <Link
                href="/donations"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#00a651] px-4 py-2 text-sm font-bold leading-none text-white shadow-sm hover:bg-[#018141] transition-colors"
              >
                <HeartHandshake className="size-4 shrink-0" />
                <span>{t.donateCta}</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* 3. Primary Sticky Royal Blue Navigation Bar */}
      <nav
        aria-label={t.primaryNavAria}
        className="no-print sticky top-0 z-40 bg-[#0747a6] text-white border-b-4 border-[#ffcb05] shadow-md"
      >
        <div className="mx-auto max-w-[1240px] px-4 flex items-center justify-between gap-2">
          {isScrolled && (
            <Link
              href="/"
              onClick={handleHomeClick}
              className="hidden lg:flex items-center gap-2 py-1.5 pr-2 shrink-0 border-r border-[#2463c0]"
            >
              <Image
                src={optimizeCloudinaryImageUrl(SITE_ASSETS.logo, 96)}
                alt={data.brand.name}
                width={28}
                height={28}
                decoding="async"
                className="size-7 rounded-full bg-white p-0.5 object-contain shrink-0"
              />
              <span className="hidden xl:inline font-[family-name:var(--font-display)] text-sm font-black text-[#ffcb05] whitespace-nowrap">
                {data.brand.name}
              </span>
            </Link>
          )}

          {/* Mobile Sticky Strip */}
          <div className="lg:hidden flex items-center justify-between w-full py-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label={t.openMenuAria}
                data-testid="menu-toggle-mobile"
                className="size-8 rounded bg-white/15 text-white inline-flex items-center justify-center cursor-pointer hover:bg-white/25 transition-colors"
              >
                <Menu className="size-5" />
              </button>
              <Link
                href="/"
                onClick={handleHomeClick}
                className="inline-flex items-center justify-center size-8 rounded-full bg-white text-[#0747a6]"
                aria-label={t.breadcrumbHome}
              >
                <Home className="size-4" />
              </Link>
              <Link
                href="/membership"
                className="h-8 inline-flex items-center rounded bg-[#ffcb05] px-2.5 text-xs font-bold text-[#1a232c] leading-none"
              >
                {t.mobileJoin}
              </Link>
              <Link
                href="/donations"
                className="h-8 inline-flex items-center rounded bg-[#00a651] px-2.5 text-xs font-bold text-white leading-none"
              >
                {t.mobileDonate}
              </Link>
            </div>
            <div className="flex items-center gap-1.5">
              <LanguageSwitchButton size="md" />
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label={t.searchAria}
                className="size-8 rounded-full bg-white text-[#0747a6] inline-flex items-center justify-center cursor-pointer"
              >
                <Search className="size-4" />
              </button>
            </div>
          </div>

          {/* Desktop Navigation List */}
          <ul className="hidden lg:flex items-center flex-nowrap">
            {data.primaryNav.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href) ||
                    Boolean(
                      item.children?.some((sub) => {
                        const subPath = sub.href.split("#")[0];
                        return subPath && subPath !== "/" && pathname.startsWith(subPath);
                      }),
                    );

              return (
                <li
                  key={item.label}
                  className="relative group border-r border-[#2463c0] last:border-r-0 shrink-0"
                >
                  <Link
                    href={item.href}
                    onClick={item.href === "/" ? handleHomeClick : undefined}
                    className={cn(
                      "flex items-center gap-1 px-2 xl:px-3 py-3 text-[12px] xl:text-[13px] font-semibold tracking-wide transition-colors whitespace-nowrap",
                      isActive
                        ? "bg-[#ffcb05] text-[#1a232c]"
                        : "text-white hover:bg-[#018141] hover:text-white",
                    )}
                  >
                    {item.href === "/" && <Home className="size-3.5 shrink-0" />}
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="inline-flex items-center justify-center rounded bg-[#ed1c24] px-1.5 py-0.5 text-[10px] font-bold leading-none text-white">
                        {item.badge}
                      </span>
                    )}
                    {item.children && item.children.length > 0 && (
                      <ChevronDown className="size-3.5 opacity-80 transition-transform group-hover:rotate-180" />
                    )}
                  </Link>

                  {item.children && item.children.length > 0 && (
                    <div className="invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-150 absolute left-0 top-full z-50 min-w-[240px] bg-[#0747a6] border-t-2 border-[#ffcb05] shadow-xl rounded-b-md overflow-hidden">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.href + sub.label}
                          href={sub.href}
                          className="flex items-center justify-between px-4 py-2.5 text-[13px] font-medium text-white border-b border-[#2463c0]/70 last:border-b-0 hover:bg-[#018141] transition-colors"
                        >
                          <span>{sub.label}</span>
                          <ChevronRight className="size-3.5 opacity-70" />
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Right Language Toggle + Circular Utility Icons */}
          <div className="hidden lg:flex items-center gap-1.5 shrink-0 py-1.5">
            <LanguageSwitchButton
              size="sm"
              testId="language-toggle-desktop"
              className="mr-1"
            />
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={t.searchAria}
              className="size-7 rounded-full bg-white text-[#0747a6] inline-flex items-center justify-center hover:bg-[#ffcb05] hover:text-[#1a232c] transition-colors cursor-pointer"
            >
              <Search className="size-3.5" />
            </button>
            <Link
              href="/verify"
              aria-label={t.verifyAria}
              title={t.verifyAria}
              className="size-7 rounded-full bg-white text-[#0747a6] inline-flex items-center justify-center hover:bg-[#ffcb05] hover:text-[#1a232c] transition-colors"
            >
              <ShieldCheck className="size-3.5" />
            </Link>
            <Link
              href="/district-persons"
              aria-label={t.districtAria}
              title={t.districtAria}
              className="size-7 rounded-full bg-white text-[#0747a6] inline-flex items-center justify-center hover:bg-[#ffcb05] hover:text-[#1a232c] transition-colors"
            >
              <MapPin className="size-3.5" />
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile Slide-Out Drawer */}
      {mobileOpen && (
        <div className="no-print fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-[86%] max-w-[340px] bg-[#0747a6] text-white h-full overflow-y-auto flex flex-col shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b border-[#2463c0] bg-[#0b4fa2]">
              <Link href="/" onClick={handleHomeClick} className="flex items-center gap-2.5">
                <Image
                  src={optimizeCloudinaryImageUrl(SITE_ASSETS.logo, 120)}
                  alt={data.brand.name}
                  width={36}
                  height={36}
                  decoding="async"
                  className="size-9 rounded-full bg-white p-0.5 object-contain"
                />
                <div>
                  <p className="font-[family-name:var(--font-display)] font-bold text-base text-[#ffcb05]">
                    {data.brand.name}
                  </p>
                </div>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label={t.closeMenuAria}
                className="size-8 rounded-full bg-white/15 inline-flex items-center justify-center text-white cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="p-3 grid grid-cols-2 gap-2 border-b border-[#2463c0]">
              <Link
                href="/membership"
                onClick={() => setMobileOpen(false)}
                className="rounded-md bg-[#ed1c24] py-2 px-3 text-center text-xs font-bold text-white"
              >
                {t.joinCta}
              </Link>
              <Link
                href="/donations"
                onClick={() => setMobileOpen(false)}
                className="rounded-md bg-[#00a651] py-2 px-3 text-center text-xs font-bold text-white"
              >
                {t.donateCta}
              </Link>
            </div>

            <div className="px-4 py-2.5 border-b border-[#2463c0] flex items-center justify-between bg-[#05357e]">
              <span className="text-xs font-semibold text-blue-100">
                {locale === "en" ? "Language:" : "భాష:"}
              </span>
              <LanguageSwitchButton size="md" />
            </div>

            <div className="px-4 py-2.5 border-b border-[#2463c0] bg-[#05357e] space-y-1.5">
              <p className="text-[11px] font-semibold text-blue-100">
                {ui.regionSwitcher.ariaLabel}
              </p>
              <RegionSwitcher variant="compact" />
            </div>

            <nav className="flex-1 divide-y divide-[#2463c0]">
              {data.primaryNav.map((item) => {
                const isExpanded = expandedMobileItem === item.label;
                return (
                  <div key={item.label}>
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={item.href === "/" ? handleHomeClick : () => setMobileOpen(false)}
                        className="flex-1 px-4 py-3 text-sm font-semibold text-white hover:bg-[#018141]"
                      >
                        {item.label}
                      </Link>
                      {item.children && item.children.length > 0 && (
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedMobileItem(isExpanded ? null : item.label)
                          }
                          aria-label={`${item.label} ${t.submenuAriaSuffix}`}
                          className="px-4 py-3 text-white/90 hover:bg-[#018141] cursor-pointer"
                        >
                          <ChevronDown
                            className={cn(
                              "size-4 transition-transform",
                              isExpanded && "rotate-180",
                            )}
                          />
                        </button>
                      )}
                    </div>
                    {item.children && isExpanded && (
                      <div className="bg-[#05357e] divide-y divide-[#2463c0]/50">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href + sub.label}
                            href={sub.href}
                            onClick={() => setMobileOpen(false)}
                            className="block pl-8 pr-4 py-2.5 text-xs text-blue-100 hover:bg-[#018141] hover:text-white"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            <div className="p-4 bg-[#05357e] text-xs text-blue-100 space-y-2">
              <p className="font-semibold text-[#ffcb05]">{t.hqHelpline}</p>
              <a href={data.contact.phoneHref} className="block hover:underline">
                {data.contact.phone}
              </a>
              <p>{data.brand.copyright}</p>
            </div>
          </aside>
        </div>
      )}

      {/* Search Modal */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.searchAria}
          onClick={() => setSearchOpen(false)}
          className="no-print fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/60 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-xl bg-white shadow-2xl border border-slate-200 overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200 bg-[#0747a6] text-white">
              <Search className="size-5 text-[#ffcb05]" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="flex-1 bg-transparent text-sm text-white placeholder:text-blue-200 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label={t.closeSearchAria}
                className="rounded-full p-1 hover:bg-white/15 cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
              {searchQuery.trim() === "" ? (
                <div className="p-4 text-xs text-slate-600 space-y-2">
                  <p className="font-semibold text-[#0747a6] uppercase tracking-wider">
                    {t.quickLinksTitle}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {t.quickLinks.map((quick) => (
                      <button
                        key={quick.href}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          setSearchQuery("");
                          router.push(quick.href);
                        }}
                        className="rounded-full bg-[#e5f0ff] px-3 py-1.5 font-medium text-[#0747a6] hover:bg-[#ffcb05] hover:text-[#1a232c] cursor-pointer"
                      >
                        {quick.label}
                      </button>
                    ))}
                  </div>
                </div>
              ) : searchResults.length === 0 ? (
                <div className="p-6 text-center text-sm text-slate-500">
                  {locale === "en" ? (
                    <>
                      {t.noSearchResultsPrefix} &ldquo;{searchQuery}&rdquo;
                    </>
                  ) : (
                    <>
                      &ldquo;{searchQuery}&rdquo; — {t.noSearchResultsPrefix}
                    </>
                  )}
                </div>
              ) : (
                searchResults.map((res, idx) => (
                  <Link
                    key={`${res.href}-${idx}`}
                    href={res.href}
                    onClick={() => {
                      setSearchOpen(false);
                      setSearchQuery("");
                    }}
                    className="flex items-center justify-between px-4 py-3 hover:bg-[#fffdf6] transition-colors"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#1a232c]">
                        {res.title}
                      </p>
                      <p className="text-xs text-slate-500">{res.subtitle}</p>
                    </div>
                    <ChevronRight className="size-4 text-[#0747a6]" />
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* 4. Rich Hybrid Footer */}
      <footer ref={footerRef} className="no-print mt-12">
        <div className="bg-[#018141] text-white py-3.5 border-t-4 border-[#ffcb05]">
          <div className="mx-auto max-w-[1240px] px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-sm font-semibold tracking-wide text-center sm:text-left">
              {t.footerBannerLead}{" "}
              <span className="text-[#ffcb05]">{t.footerBannerBrand}</span>
            </p>
            <div className="flex items-center gap-2.5">
              {data.socialChannels.map((s) => {
                const footerIconMap = {
                  facebook: FacebookIcon,
                  twitter: XTwitterIcon,
                  instagram: InstagramIcon,
                  youtube: YoutubeIcon,
                } as const;
                const Icon = footerIconMap[s.id as keyof typeof footerIconMap] ?? FacebookIcon;
                return (
                  <a
                    key={s.id}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${s.label} (${s.handle})`}
                    title={`${s.label} — ${s.handle}`}
                    className="size-8 rounded-full border border-white/80 text-white inline-flex items-center justify-center hover:bg-white hover:text-[#018141] transition-colors"
                  >
                    <Icon className="size-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-b from-[#0747a6] to-[#1a1f37] text-white py-10">
          <div className="mx-auto max-w-[1240px] px-4 grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-8">
            {/* Column 1 */}
            <div className="col-span-2 lg:col-span-1 space-y-3">
              <Link href="/" onClick={handleHomeClick} className="flex items-center gap-3 group">
                <Image
                  src={optimizeCloudinaryImageUrl(SITE_ASSETS.logo, 120)}
                  alt={`${data.brand.name} (Mala Mahanadu Official Emblem)`}
                  width={48}
                  height={48}
                  loading="lazy"
                  decoding="async"
                  className="size-12 rounded-full bg-white p-1 object-contain"
                />
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#ffcb05] group-hover:underline">
                    {data.brand.name}
                  </h3>
                  <p className="text-xs text-blue-100">{data.brand.tagline}</p>
                </div>
              </Link>
              <p className="text-sm text-blue-100 leading-relaxed">
                {data.brand.description}
              </p>
            </div>

            {/* Column 2 */}
            <div className="col-span-1 min-w-0">
              <h4 className="text-sm sm:text-base font-bold text-[#ffcb05] mb-3 tracking-wide">
                {t.footerQuickLinksHeading}
              </h4>
              <ul className="space-y-2 text-[13px] sm:text-sm text-blue-100">
                {t.footerQuickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex items-start gap-1.5 leading-snug hover:text-[#ffcb05] transition-colors"
                    >
                      <ChevronRight className="size-3.5 shrink-0 mt-0.5 text-[#ffcb05]" />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3 */}
            <div className="col-span-1 min-w-0">
              <h4 className="text-sm sm:text-base font-bold text-[#ffcb05] mb-3 tracking-wide">
                {t.footerServicesHeading}
              </h4>
              <ul className="space-y-2 text-[13px] sm:text-sm text-blue-100">
                {t.footerServicesLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex items-start gap-1.5 leading-snug hover:text-[#ffcb05] transition-colors"
                    >
                      <ChevronRight className="size-3.5 shrink-0 mt-0.5 text-[#ffcb05]" />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4 */}
            <div className="col-span-2 lg:col-span-1 space-y-3 text-sm text-blue-100">
              <h4 className="text-base font-bold text-[#ffcb05] mb-3 tracking-wide">
                {t.footerContactHeading}
              </h4>
              <p className="flex items-start gap-2.5">
                <MapPin className="size-4 shrink-0 mt-0.5 text-[#ffcb05]" />
                <span>{data.contact.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="size-4 shrink-0 text-[#ffcb05]" />
                <a href={data.contact.phoneHref} className="hover:text-[#ffcb05]">
                  {data.contact.phone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="size-4 shrink-0 text-[#ffcb05]" />
                <a
                  href={`mailto:${data.contact.generalEmail}`}
                  className="hover:text-[#ffcb05]"
                >
                  {data.contact.generalEmail}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="size-4 shrink-0 text-[#ffcb05]" />
                <a
                  href={`mailto:${data.contact.membershipEmail}`}
                  className="hover:text-[#ffcb05]"
                >
                  {data.contact.membershipEmail}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="bg-[#0b4fa2] border-t border-white/15 py-3">
          <div className="mx-auto max-w-[1240px] px-4 flex flex-wrap items-center justify-center gap-2.5">
            <Link
              href="/membership#id-card-preview"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#ffcb05] px-3.5 py-1.5 text-[12px] font-bold leading-none text-[#1a232c] hover:bg-[#f5b800] transition-colors"
            >
              <IdCard className="size-3.5 shrink-0" />
              <span>{t.topDigitalId}</span>
            </Link>
            <Link
              href="/complaints"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#ffcb05] px-3.5 py-1.5 text-[12px] font-bold leading-none text-[#1a232c] hover:bg-[#f5b800] transition-colors"
            >
              <FileWarning className="size-3.5 shrink-0" />
              <span>{t.topComplaints}</span>
            </Link>
            <Link
              href="/verify"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#e5f0ff] px-3.5 py-1.5 text-[12px] font-semibold leading-none text-[#0747a6] hover:bg-white transition-colors"
            >
              <ShieldCheck className="size-3.5 shrink-0" />
              <span>{t.topVerify}</span>
            </Link>
          </div>
        </div>

        <div className="bg-[#ffcb05] text-[#1a232c] pt-3 pb-16 sm:pb-3 text-xs font-semibold">
          <div className="mx-auto max-w-[1240px] px-4 sm:pr-16 flex flex-col sm:flex-row items-center justify-between gap-2 text-center">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <span>{data.brand.copyright}</span>
              <Link href="/privacy-policy" className="hover:underline">
                {t.privacyLabel}
              </Link>
              <span>|</span>
              <Link href="/terms-of-service" className="hover:underline">
                {t.termsLabel}
              </Link>
              <span>|</span>
              <Link href="/sitemap" className="hover:underline">
                {t.sitemapLabel}
              </Link>
            </div>
            <span className="font-bold">{data.brand.credits}</span>
          </div>
        </div>
      </footer>

      {/* Dismissible Floating Bulletin Toast */}
      {showFloatingToast &&
        featuredHeadline &&
        pathname === "/" &&
        isScrolled &&
        !toastDismissed &&
        !isFooterVisible && (
        <div className="no-print fixed bottom-20 right-5 z-40 max-w-xs rounded-xl border border-[#0747a6]/25 bg-white p-3 shadow-2xl hidden lg:flex items-center gap-3 animate-fade-up">
          <Image
            src={optimizeCloudinaryImageUrl(SITE_ASSETS.gathering1, 160)}
            alt={t.joinCta}
            width={48}
            height={48}
            loading="lazy"
            decoding="async"
            className="size-12 rounded-lg object-cover shrink-0"
          />
          <div className="min-w-0 flex-1">
            <span className="inline-flex items-center rounded bg-[#ed1c24] px-1.5 py-0.5 text-[10px] font-bold leading-none text-white mb-0.5">
              {t.toastBadge}
            </span>
            <Link
              href={featuredHeadline.href}
              className="block text-xs font-semibold text-[#0747a6] hover:underline line-clamp-2"
            >
              {featuredHeadline.label}
            </Link>
          </div>
          <button
            type="button"
            onClick={() => setToastDismissed(true)}
            aria-label={t.dismissAria}
            className="self-start text-slate-400 hover:text-slate-700 cursor-pointer"
          >
            <X className="size-4" />
          </button>
        </div>
      )}

      {/* Fixed Scroll-to-Top Button */}
      {isScrolled && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label={t.scrollTopAria}
          className="no-print fixed bottom-5 right-5 z-40 size-11 rounded-full bg-[#0747a6] text-white border-2 border-[#ffcb05] shadow-lg inline-flex items-center justify-center hover:bg-[#018141] transition-colors cursor-pointer"
        >
          <ChevronUp className="size-5" />
        </button>
      )}

      {/* First-Load Welcome Poster Overlay */}
      <WelcomeBannerOverlay enabled={showWelcomeOverlay} pathname={pathname} />
    </div>
  );
}

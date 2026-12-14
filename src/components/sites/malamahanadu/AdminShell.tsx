"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  FileEdit,
  FileWarning,
  HeartHandshake,
  Home,
  Images,
  LayoutDashboard,
  LogOut,
  Menu,
  Share2,
  Users,
  X,
} from "lucide-react";
import { LanguageSwitchButton } from "@/components/sites/malamahanadu/LanguageSwitchButton";
import { SITE_ASSETS } from "@/lib/malamahanadu-data";
import { getPortalContent, getUiCopy, syncDocumentLocale } from "@/lib/malamahanadu-i18n";
import {
  bootstrapAdminStore,
  logoutAdmin,
  useAdminAuthenticated,
  useHydrated,
  useLocale,
} from "@/lib/malamahanadu-store";
import { cn } from "@/lib/utils";

export function AdminShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const hydrated = useHydrated();
  const authenticated = useAdminAuthenticated();
  const locale = useLocale();
  const ui = getUiCopy(locale);
  const t = ui.admin;
  const brand = getPortalContent(locale).brand;
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    return syncDocumentLocale(pathname, locale);
  }, [locale, pathname]);

  useEffect(() => {
    if (!hydrated) return;
    void bootstrapAdminStore().then((ok) => {
      if (!ok) {
        router.replace("/admin-login");
      }
    });
  }, [hydrated, router]);

  const adminNav = [
    { label: t.nav.dashboard, href: "/admin/dashboard", icon: LayoutDashboard },
    { label: t.nav.content, href: "/admin/content", icon: FileEdit },
    { label: t.nav.members, href: "/admin/members", icon: Users },
    { label: t.nav.donations, href: "/admin/donations", icon: HeartHandshake },
    { label: t.nav.complaints, href: "/admin/complaints", icon: FileWarning },
    { label: t.nav.gallery, href: "/admin/gallery", icon: Images },
    { label: t.nav.socialMedia, href: "/admin/social-media", icon: Share2 },
  ];

  const handleLogout = async () => {
    await logoutAdmin();
    router.push("/admin-login");
  };

  if (!hydrated || !authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f4f6f9] text-sm text-slate-600">
        {t.checkingSession}
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-[#f4f6f9] text-[#1a232c]">
      <aside className="hidden lg:flex lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto w-64 flex-col bg-[#1a1f37] text-white shrink-0 border-r border-slate-800">
        <div className="p-5 border-b border-slate-800 flex items-center gap-3">
          <Image
            src={SITE_ASSETS.logo}
            alt={brand.name}
            width={40}
            height={40}
            className="size-10 rounded-full bg-white p-0.5 object-contain"
          />
          <div>
            <p className="font-[family-name:var(--font-display)] font-bold text-[#ffcb05] text-base">
              {t.panelTitle}
            </p>
            <p className="text-[11px] text-slate-300">{brand.name}</p>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {adminNav.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-colors",
                  active
                    ? "bg-[#ffcb05] text-[#1a232c]"
                    : "text-slate-200 hover:bg-[#0747a6] hover:text-white",
                )}
              >
                <Icon className="size-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-slate-800 space-y-1.5">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-lg px-3.5 py-2 text-xs font-semibold text-blue-200 hover:bg-slate-800"
          >
            <Home className="size-4" />
            <span>{t.visitSite}</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 rounded-lg px-3.5 py-2 text-xs font-semibold text-red-300 hover:bg-red-950/60 cursor-pointer"
          >
            <LogOut className="size-4" />
            <span>{t.logout}</span>
          </button>
        </div>
      </aside>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 w-64 bg-[#1a1f37] text-white h-full overflow-y-auto flex flex-col p-4 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="font-bold text-[#ffcb05]">{t.panelTitle}</span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label={ui.shell.closeMenuAria}
                className="text-slate-300 cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>
            <nav className="flex-1 space-y-1">
              {adminNav.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold",
                      pathname === item.href
                        ? "bg-[#ffcb05] text-[#1a232c]"
                        : "text-slate-200",
                    )}
                  >
                    <Icon className="size-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
            <div className="space-y-2 border-t border-slate-800 pt-3">
              <Link
                href="/"
                onClick={() => setDrawerOpen(false)}
                className="flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-xs font-semibold text-white hover:bg-white/20"
              >
                <Home className="size-4" />
                <span>{t.liveSite}</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center gap-2 rounded-lg bg-red-900/50 px-3 py-2 text-xs font-bold text-red-200 cursor-pointer"
              >
                <LogOut className="size-4" />
                <span>{t.logout}</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-slate-200 px-4 sm:px-6 py-3 sm:py-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={ui.shell.openMenuAria}
              className="lg:hidden rounded-md border border-slate-300 p-2 text-slate-700 shrink-0 cursor-pointer"
            >
              <Menu className="size-5" />
            </button>
            <div className="min-w-0 flex-1">
              <h1 className="font-[family-name:var(--font-display)] text-lg sm:text-2xl font-bold text-[#0747a6] leading-tight">
                {title}
              </h1>
              {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 shrink-0 pt-2 sm:pt-0 border-t border-slate-100 sm:border-t-0">
            <LanguageSwitchButton size="md" bordered={false} />
            <Link
              href="/"
              className="rounded-md border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#0747a6] hover:bg-[#ffcb05] hover:text-[#1a232c]"
            >
              {t.liveSite}
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto">
          {children}
        </main>
        <footer className="border-t border-slate-200 bg-white px-4 sm:px-6 py-3 text-center sm:text-right text-xs font-semibold text-slate-600">
          {locale === "en" ? "Developed by " : "రూపొందించినది: "}
          <span className="font-bold text-[#0747a6]">NavaVeera Technologies</span>
        </footer>
      </div>
    </div>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import { Building2, Mail, MapPin, Phone, Search, User } from "lucide-react";
import { SiteShell } from "@/components/sites/malamahanadu/SiteShell";
import { PageBanner } from "@/components/sites/malamahanadu/PageBanner";
import { RegionSwitcher } from "@/components/sites/malamahanadu/RegionSwitcher";
import { useLocale, usePortalContent, useRegion } from "@/lib/malamahanadu-store";
import {
  filterByRegion,
  getUiCopy,
} from "@/lib/malamahanadu-i18n";

export default function DistrictPersonsPage() {
  const locale = useLocale();
  const region = useRegion();
  const ui = getUiCopy(locale);
  const t = ui.districtPersons;
  const content = usePortalContent();

  const [query, setQuery] = useState("");
  const [selectedDistrictId, setSelectedDistrictId] = useState<string>("__ALL__");

  const regionPresidents = useMemo(
    () => filterByRegion(content.districtPresidents, region, false),
    [content.districtPresidents, region],
  );

  const effectiveSelectedId = regionPresidents.some((p) => p.id === selectedDistrictId)
    ? selectedDistrictId
    : "__ALL__";

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return regionPresidents.filter((item) => {
      const matchesDistrict =
        effectiveSelectedId === "__ALL__" || item.id === effectiveSelectedId;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.district.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q);
      return matchesDistrict && matchesQuery;
    });
  }, [regionPresidents, query, effectiveSelectedId]);

  const cardIcons = [Building2, Phone, Mail];
  const dynamicBadge =
    locale === "en"
      ? `${regionPresidents.length} District Units (${ui.regionSwitcher.scopeHints[region]})`
      : `${regionPresidents.length} జిల్లాల విభాగాలు • ${ui.regionSwitcher.scopeHints[region]}`;
  const dynamicAllLabel =
    locale === "en"
      ? `All Districts (${regionPresidents.length})`
      : `అన్ని జిల్లాలు (${regionPresidents.length})`;

  return (
    <SiteShell>
      <PageBanner
        title={t.bannerTitle}
        subtitle={t.bannerSub}
        breadcrumb={t.breadcrumb}
        badge={dynamicBadge}
      />

      <div className="mx-auto max-w-[1240px] px-4 py-10 space-y-10">
        <section className="rounded-2xl bg-[#fffdf6] border border-amber-200 p-6 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#0747a6]">
                {t.introTitle}
              </h2>
              <p className="text-sm text-slate-700 mt-1.5 leading-relaxed">
                {t.introDesc}
              </p>
            </div>
            <RegionSwitcher variant="prominent" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-2">
            <div className="sm:col-span-7 relative">
              <Search className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 py-2 text-sm focus:border-[#0747a6] focus:outline-none"
              />
            </div>
            <div className="sm:col-span-5">
              <select
                value={effectiveSelectedId}
                onChange={(e) => setSelectedDistrictId(e.target.value)}
                aria-label={t.filterAria}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-[#0747a6] focus:outline-none"
              >
                <option value="__ALL__">{dynamicAllLabel}</option>
                {regionPresidents.map((person) => (
                  <option key={person.id} value={person.id}>
                    {person.district}
                    {t.districtSuffix}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-dashed border-slate-300 bg-[#fffdf6] p-10 text-center space-y-2">
              <div className="mx-auto size-12 rounded-full bg-[#0747a6]/10 text-[#0747a6] inline-flex items-center justify-center">
                <User className="size-6" />
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0747a6]">
                {locale === "en"
                  ? "District Presidents Directory Updating Soon"
                  : "జిల్లా అధ్యక్షుల వివరాలు త్వరలో నవీకరించబడతాయి"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto">
                {locale === "en"
                  ? "Verified district president names, phone numbers, and emails across Telangana and Andhra Pradesh will be added shortly."
                  : "తెలంగాణ మరియు ఆంధ్రప్రదేశ్ జిల్లాల అధికారిక అధ్యక్షుల పేర్లు, ఫోన్ నంబర్లు మరియు ఇమెయిల్ వివరాలు త్వరలోనే ఇక్కడ అందుబాటులో ఉంటాయి."}
              </p>
            </div>
          ) : (
            filtered.map((person) => (
              <article
                key={person.id}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:border-[#0747a6] transition-colors flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="size-12 rounded-full bg-gradient-to-br from-[#0747a6] to-[#018141] text-[#ffcb05] flex items-center justify-center font-bold text-base shrink-0">
                      <User className="size-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-[#0747a6] truncate">
                        {person.name}
                      </h3>
                      <span className="inline-flex items-center rounded bg-[#ffcb05]/40 px-2 py-1 text-[11px] font-bold leading-none text-[#1a232c] mt-0.5">
                        {person.role}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-600 pt-1">
                    <p className="flex items-start gap-2">
                      <MapPin className="size-3.5 text-[#0747a6] shrink-0 mt-0.5" />
                      <span>{person.location}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone className="size-3.5 text-[#018141] shrink-0" />
                      <span>{person.phone}</span>
                    </p>
                    <p className="flex items-center gap-2 truncate">
                      <Mail className="size-3.5 text-[#d71920] shrink-0" />
                      <span className="truncate">{person.email}</span>
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                  {person.phone.trim() ? (
                    <a
                      href={`tel:${person.phone.replace(/\s+/g, "")}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#018141] hover:bg-[#00a651] py-2 px-2 text-xs font-bold text-white transition-colors"
                    >
                      <Phone className="size-3.5" />
                      {t.callNow}
                    </a>
                  ) : (
                    <span className="inline-flex items-center justify-center gap-1.5 rounded-md bg-slate-100 py-2 px-2 text-xs font-bold text-slate-400">
                      <Phone className="size-3.5" />
                      {t.callNow}
                    </span>
                  )}
                  {person.email.trim() ? (
                    <a
                      href={`mailto:${person.email.trim()}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#0747a6] hover:bg-[#0b4fa2] py-2 px-2 text-xs font-bold text-white transition-colors"
                    >
                      <Mail className="size-3.5" />
                      {t.sendEmail}
                    </a>
                  ) : (
                    <span className="inline-flex items-center justify-center gap-1.5 rounded-md bg-slate-100 py-2 px-2 text-xs font-bold text-slate-400">
                      <Mail className="size-3.5" />
                      {t.sendEmail}
                    </span>
                  )}
                </div>
              </article>
            ))
          )}
        </section>

        <section className="space-y-4">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#0747a6]">
            {t.howToHeading}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {t.howCards.map((card, idx) => {
              const Icon = cardIcons[idx] ?? Building2;
              return (
                <div
                  key={`${card.title}-${idx}`}
                  className="rounded-xl border border-slate-200 bg-[#f4f6f9] p-5 space-y-2"
                >
                  <Icon className="size-6 text-[#0747a6]" />
                  <h3 className="text-base font-bold text-[#1a232c]">
                    {card.title}
                  </h3>
                  <p className="text-sm text-slate-600">{card.description}</p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </SiteShell>
  );
}

"use client";

import { SiteShell } from "@/components/sites/malamahanadu/SiteShell";
import { PageBanner } from "@/components/sites/malamahanadu/PageBanner";
import { useLocale } from "@/lib/malamahanadu-store";
import { getPortalContent, getUiCopy } from "@/lib/malamahanadu-i18n";

export default function TermsOfServicePage() {
  const locale = useLocale();
  const ui = getUiCopy(locale);
  const t = ui.legal;
  const content = getPortalContent(locale);

  return (
    <SiteShell>
      <PageBanner
        title={t.termsTitle}
        subtitle={t.termsSub}
        breadcrumb={t.termsTitle}
      />
      <div className="mx-auto max-w-3xl px-4 py-10 space-y-6 text-sm text-slate-700 leading-relaxed">
        <section className="rounded-xl border border-blue-200 bg-[#e5f0ff]/40 p-5 space-y-1.5">
          <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0747a6]">
            {content.organizationObjective.heading}
          </h2>
          <p>{content.organizationObjective.text}</p>
        </section>
        <section className="space-y-2">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0747a6]">
            {t.terms1Heading}
          </h2>
          <p>{t.terms1Body}</p>
        </section>
        <section className="space-y-2">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0747a6]">
            {t.terms2Heading}
          </h2>
          <p className="font-medium text-slate-800">{ui.membership.rulesIntro}</p>
          <ul className="list-disc pl-5 space-y-1">
            {content.cancellationRules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </section>
        <section className="space-y-2">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0747a6]">
            {t.terms3Heading}
          </h2>
          <p>{t.terms3Body}</p>
        </section>
      </div>
    </SiteShell>
  );
}

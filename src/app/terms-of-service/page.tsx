"use client";

import { SiteShell } from "@/components/sites/malamahanadu/SiteShell";
import { PageBanner } from "@/components/sites/malamahanadu/PageBanner";
import { useLocale } from "@/lib/malamahanadu-store";
import { getPortalContent, getUiCopy } from "@/lib/malamahanadu-i18n";

export default function TermsOfServicePage() {
  const locale = useLocale();
  const t = getUiCopy(locale).legal;
  const content = getPortalContent(locale);

  return (
    <SiteShell>
      <PageBanner
        title={t.termsTitle}
        subtitle={t.termsSub}
        breadcrumb={t.termsTitle}
      />
      <div className="mx-auto max-w-3xl px-4 py-10 space-y-6 text-sm text-slate-700 leading-relaxed">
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

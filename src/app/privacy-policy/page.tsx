"use client";

import { SiteShell } from "@/components/sites/malamahanadu/SiteShell";
import { PageBanner } from "@/components/sites/malamahanadu/PageBanner";
import { useLocale } from "@/lib/malamahanadu-store";
import { getPortalContent, getUiCopy } from "@/lib/malamahanadu-i18n";

export default function PrivacyPolicyPage() {
  const locale = useLocale();
  const t = getUiCopy(locale).legal;
  const content = getPortalContent(locale);

  return (
    <SiteShell>
      <PageBanner
        title={t.privacyTitle}
        subtitle={t.privacySub}
        breadcrumb={t.privacyTitle}
      />
      <div className="mx-auto max-w-3xl px-4 py-10 space-y-6 text-sm text-slate-700 leading-relaxed">
        {t.privacySections.map((sec) => (
          <section key={sec.heading} className="space-y-2">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0747a6]">
              {sec.heading}
            </h2>
            <p>{sec.body}</p>
          </section>
        ))}
        <section className="space-y-2">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0747a6]">
            {t.privacyContactHeading}
          </h2>
          <p>
            {t.privacyContactBefore}
            <a
              href={`mailto:${content.contact.generalEmail}`}
              className="font-semibold text-[#0747a6] underline"
            >
              {content.contact.generalEmail}
            </a>
            {t.privacyContactMiddle}
            {content.contact.phone}
            {t.privacyContactAfter}
          </p>
        </section>
      </div>
    </SiteShell>
  );
}

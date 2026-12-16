"use client";

import React from "react";
import { LeaderDirectoryPage } from "@/components/sites/malamahanadu/LeaderDirectoryPage";
import { useLocale, usePortalContent } from "@/lib/malamahanadu-store";
import { getUiCopy } from "@/lib/malamahanadu-i18n";

export default function ImportantPersonsPage() {
  const locale = useLocale();
  const ui = getUiCopy(locale);
  const content = usePortalContent();

  return (
    <LeaderDirectoryPage
      routePath="/important-persons"
      leaders={content.importantPersons}
      copy={ui.importantPersons}
      countSuffixEn="wing & important leaders visible in current view"
      countSuffixTe="ప్రస్తుత విభాగంలో ముఖ్య నాయకులు"
    />
  );
}

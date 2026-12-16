"use client";

import React from "react";
import { LeaderDirectoryPage } from "@/components/sites/malamahanadu/LeaderDirectoryPage";
import { useLocale, usePortalContent } from "@/lib/malamahanadu-store";
import { getUiCopy } from "@/lib/malamahanadu-i18n";

export default function KeyPersonsPage() {
  const locale = useLocale();
  const ui = getUiCopy(locale);
  const content = usePortalContent();

  return (
    <LeaderDirectoryPage
      routePath="/key-persons"
      leaders={content.keyLeaders}
      copy={ui.keyPersons}
      countSuffixEn="leaders visible in current view"
      countSuffixTe="ప్రస్తుత విభాగంలో ప్రధాన నాయకులు"
    />
  );
}

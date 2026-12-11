"use client";

import React from "react";
import { Globe } from "lucide-react";
import { getUiCopy } from "@/lib/malamahanadu-i18n";
import { toggleLocale, useLocale } from "@/lib/malamahanadu-store";
import { cn } from "@/lib/utils";

interface LanguageSwitchButtonProps {
  size?: "sm" | "md";
  bordered?: boolean;
  testId?: string;
  className?: string;
}

/** Vertically centered Telugu/English toggle pill with symmetrical font metrics. */
export function LanguageSwitchButton({
  size = "sm",
  bordered = true,
  testId,
  className,
}: LanguageSwitchButtonProps) {
  const locale = useLocale();
  const ui = getUiCopy(locale);

  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={ui.langSwitchAria}
      data-testid={testId}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-full bg-[#00a651] hover:bg-[#ffcb05] hover:text-[#1a232c] text-white text-xs font-extrabold shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer leading-none",
        size === "md" ? "h-8 px-3" : "h-7 px-3",
        bordered && "border border-white/40",
        className,
      )}
    >
      <Globe className="size-3.5 shrink-0 block" aria-hidden="true" />
      <span
        className={cn(
          "inline-block leading-none",
          locale === "te"
            ? "font-[family-name:var(--font-inter)] translate-y-[0.5px]"
            : "pt-[2px]",
        )}
      >
        {ui.langSwitchButton}
      </span>
    </button>
  );
}

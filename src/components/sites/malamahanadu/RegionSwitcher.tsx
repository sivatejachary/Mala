"use client";

import React from "react";
import { MapPin } from "lucide-react";
import type { PortalRegion } from "@/types/malamahanadu";
import { getUiCopy } from "@/lib/malamahanadu-i18n";
import { setRegion, useLocale, useRegion } from "@/lib/malamahanadu-store";
import { cn } from "@/lib/utils";

interface RegionSwitcherProps {
  variant?: "compact" | "prominent";
  className?: string;
}

const ACTIVE_CLASS_BY_REGION: Record<PortalRegion, string> = {
  central: "bg-[#0747a6] text-white border-[#0747a6] shadow-xs",
  telangana: "bg-[#018141] text-white border-[#018141] shadow-xs",
  andhra_pradesh: "bg-[#d71920] text-white border-[#d71920] shadow-xs",
};

/** Renders separate All (Central), Telangana, and Andhra Pradesh view switch buttons. */
export function RegionSwitcher({
  variant = "compact",
  className,
}: RegionSwitcherProps) {
  const locale = useLocale();
  const activeRegion = useRegion();
  const copy = getUiCopy(locale).regionSwitcher;

  const isProminent = variant === "prominent";

  return (
    <div
      role="group"
      aria-label={copy.ariaLabel}
      className={cn("flex flex-wrap items-center gap-1.5", className)}
    >
      {isProminent && (
        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1a232c] mr-1">
          <MapPin className="size-3.5 text-[#0747a6]" />
          {copy.label}
        </span>
      )}
      {copy.options.map((opt) => {
        const selected = activeRegion === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            data-testid={`region-btn-${opt.id}-${variant}`}
            aria-pressed={selected}
            onClick={() => setRegion(opt.id)}
            className={cn(
              "inline-flex items-center justify-center rounded-full font-bold leading-none border transition-colors cursor-pointer whitespace-nowrap",
              isProminent
                ? "px-4 py-2 text-xs sm:text-sm"
                : "px-2.5 py-1.5 text-[11px]",
              selected
                ? ACTIVE_CLASS_BY_REGION[opt.id]
                : "bg-white text-[#1a232c] border-slate-300 hover:border-[#0747a6] hover:bg-[#e5f0ff]",
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

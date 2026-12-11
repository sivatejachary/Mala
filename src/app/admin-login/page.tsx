"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, UserCheck } from "lucide-react";
import { SiteShell } from "@/components/sites/malamahanadu/SiteShell";
import { SITE_ASSETS } from "@/lib/malamahanadu-data";
import {
  loginAdmin,
  useAdminAuthenticated,
  useHydrated,
  useLocale,
} from "@/lib/malamahanadu-store";
import { getPortalContent, getUiCopy } from "@/lib/malamahanadu-i18n";

export default function AdminLoginPage() {
  const router = useRouter();
  const locale = useLocale();
  const t = getUiCopy(locale).admin;
  const content = getPortalContent(locale);
  const hydrated = useHydrated();
  const authenticated = useAdminAuthenticated();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("malamahanadu2026");
  const [hasError, setHasError] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (hydrated && authenticated) {
      router.replace("/admin/dashboard");
    }
  }, [hydrated, authenticated, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const ok = await loginAdmin(username, password);
    setSubmitting(false);
    if (ok) {
      setHasError(false);
      router.push("/admin/dashboard");
    } else {
      setHasError(true);
    }
  };

  return (
    <SiteShell showFloatingToast={false}>
      <div className="mx-auto max-w-md px-4 py-12">
        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-lg">
          <div className="bg-gradient-to-r from-[#1a1f37] to-[#0747a6] text-white p-6 text-center space-y-2">
            <img
              src={SITE_ASSETS.logo}
              alt={content.brand.shortName}
              className="size-16 rounded-full bg-white p-1 mx-auto object-contain"
            />
            <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#ffcb05]">
              {t.loginTitle}
            </h1>
            <p className="text-xs text-blue-100">
              {t.loginSub}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {t.usernameLabel}
              </label>
              <div className="relative">
                <UserCheck className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 pl-9 pr-3 py-2 text-sm focus:border-[#0747a6] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {t.passwordLabel}
              </label>
              <div className="relative">
                <Lock className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 pl-9 pr-3 py-2 text-sm focus:border-[#0747a6] focus:outline-none"
                />
              </div>
            </div>

            <div className="rounded-lg bg-[#fffdf6] border border-amber-200 px-3 py-2 text-xs text-slate-600">
              <strong>{t.demoCredentials}</strong> Username{" "}
              <code className="font-mono text-[#0747a6]">admin</code> / Password{" "}
              <code className="font-mono text-[#0747a6]">malamahanadu2026</code>
            </div>

            {hasError && (
              <p className="text-xs font-semibold text-[#d71920]">{t.loginError}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-lg bg-[#0747a6] hover:bg-[#018141] disabled:opacity-60 py-2.5 text-sm font-bold text-white transition-colors cursor-pointer"
            >
              {t.signInBtn}
            </button>

            <p className="text-center text-[11px] text-slate-500 pt-2">
              {content.brand.copyright}
            </p>
          </form>
        </div>
      </div>
    </SiteShell>
  );
}

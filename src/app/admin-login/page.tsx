"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { KeyRound, Lock, UserCheck } from "lucide-react";
import { SiteShell } from "@/components/sites/malamahanadu/SiteShell";
import { SITE_ASSETS } from "@/lib/malamahanadu-data";
import {
  loginAdminDetailed,
  refreshAdminSessionStatus,
  useAdminAuthenticated,
  useAdminMfaEnabled,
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
  const mfaEnabled = useAdminMfaEnabled();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [mfaPrompt, setMfaPrompt] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    void refreshAdminSessionStatus();
  }, []);

  useEffect(() => {
    if (hydrated && authenticated) {
      router.replace("/admin/dashboard");
    }
  }, [hydrated, authenticated, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const result = await loginAdminDetailed(username, password, otp);
    setSubmitting(false);
    if (result.ok) {
      setErrorMessage("");
      router.push("/admin/dashboard");
    } else {
      if (result.mfaRequired) {
        setMfaPrompt(true);
      }
      setErrorMessage(result.error || t.loginError);
    }
  };

  const showOtpField = mfaEnabled || mfaPrompt;

  return (
    <SiteShell showFloatingToast={false}>
      <div className="mx-auto max-w-md px-4 py-12">
        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-lg">
          <div className="bg-gradient-to-r from-[#1a1f37] to-[#0747a6] text-white p-6 text-center space-y-2">
            <Image
              src={SITE_ASSETS.logo}
              alt={content.brand.shortName}
              width={64}
              height={64}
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
                  autoComplete="username"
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
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 pl-9 pr-3 py-2 text-sm focus:border-[#0747a6] focus:outline-none"
                />
              </div>
            </div>

            {showOtpField && (
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {locale === "te"
                    ? "అథెంటికేటర్ 2FA లేదా రికవరీ కోడ్"
                    : "Authenticator 2FA or Recovery Code"}
                </label>
                <div className="relative">
                  <KeyRound className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    maxLength={18}
                    autoComplete="one-time-code"
                    placeholder="123456 or XXXX-XXXX-XXXX"
                    value={otp}
                    onChange={(e) =>
                      setOtp(
                        e.target.value
                          .toUpperCase()
                          .replace(/[^A-Z0-9-]/g, "")
                          .slice(0, 18),
                      )
                    }
                    className="w-full rounded-lg border border-slate-300 pl-9 pr-3 py-2 text-sm tracking-wider focus:border-[#0747a6] focus:outline-none"
                  />
                </div>
              </div>
            )}

            {errorMessage && (
              <p role="alert" className="text-xs font-semibold text-[#d71920]">
                {errorMessage}
              </p>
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

"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Film, ImageIcon, Loader2, Upload } from "lucide-react";
import { uploadMediaFile } from "@/lib/malamahanadu-store";
import type { PortalLocale } from "@/types/malamahanadu";

interface AdminMediaUploaderProps {
  label: string;
  value: string;
  onChange: (nextUrl: string, detectedType?: "image" | "video") => void;
  accept?: string;
  locale: PortalLocale;
  placeholder?: string;
}

export function AdminMediaUploader({
  label,
  value,
  onChange,
  accept = "image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm",
  locale,
  placeholder = "/sites/malamahanadu/media/...",
}: AdminMediaUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  const isVideo = /\.(mp4|webm|ogg)(\?|#|$)/i.test(value);

  const handleFilePick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadError("");
    setUploading(true);
    try {
      const uploaded = await uploadMediaFile(file);
      onChange(uploaded.url, uploaded.mediaType);
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : "Failed to upload media.",
      );
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-bold text-slate-700">{label}</label>

      <div className="flex flex-col sm:flex-row gap-2">
        <label className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#018141] hover:bg-[#00a651] px-3.5 py-2 text-xs font-bold text-white cursor-pointer shrink-0 transition-colors">
          {uploading ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Upload className="size-4" />
          )}
          <span>
            {uploading
              ? locale === "en"
                ? "Uploading..."
                : "అప్‌లోడ్ అవుతోంది..."
              : locale === "en"
                ? "Upload Photo / Video"
                : "ఫోటో / వీడియో అప్‌లోడ్"}
          </span>
          <input
            type="file"
            accept={accept}
            disabled={uploading}
            onChange={handleFilePick}
            className="hidden"
          />
        </label>

        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono focus:border-[#0747a6] focus:outline-none"
        />
      </div>

      {uploadError && (
        <p className="text-[11px] font-semibold text-[#d71920]">
          {uploadError}
        </p>
      )}

      {value && (
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-2 flex items-center gap-3">
          {isVideo ? (
            <div className="w-24 h-16 rounded bg-slate-900 text-white flex items-center justify-center shrink-0">
              <Film className="size-6 text-[#ffcb05]" />
            </div>
          ) : (
            <Image
              src={value}
              alt=""
              width={192}
              height={128}
              className="w-24 h-16 rounded object-cover bg-slate-200 shrink-0"
            />
          )}
          <div className="min-w-0 flex-1 text-[11px] text-slate-600">
            <p className="inline-flex items-center gap-1 font-bold text-[#0747a6]">
              <ImageIcon className="size-3.5" />
              <span>
                {isVideo
                  ? locale === "en"
                    ? "Video Ready"
                    : "వీడియో సిద్ధంగా ఉంది"
                  : locale === "en"
                    ? "Image Preview Ready"
                    : "చిత్రం సిద్ధంగా ఉంది"}
              </span>
            </p>
            <p className="truncate font-mono text-[10px] text-slate-500 mt-0.5">
              {value}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

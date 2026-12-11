"use client";

import React, { useState } from "react";
import { Plus, Trash2, X } from "lucide-react";
import { AdminShell } from "@/components/sites/malamahanadu/AdminShell";
import { SITE_ASSETS } from "@/lib/malamahanadu-data";
import {
  addGalleryItem,
  deleteGalleryItem,
  useGalleryItems,
  useLocale,
} from "@/lib/malamahanadu-store";
import { getUiCopy, localizeGalleryItem } from "@/lib/malamahanadu-i18n";
import type { GalleryMediaItem } from "@/types/malamahanadu";
import { cn } from "@/lib/utils";

export default function AdminGalleryPage() {
  const locale = useLocale();
  const t = getUiCopy(locale).admin;
  const gCopy = getUiCopy(locale).gallery;
  const items = useGalleryItems().map((item) => localizeGalleryItem(item, locale));
  const [tab, setTab] = useState<"__ALL__" | "image" | "video">("__ALL__");
  const [modalOpen, setModalOpen] = useState(false);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<GalleryMediaItem["category"]>("Rallies");
  const [type, setType] = useState<GalleryMediaItem["type"]>("image");
  const [src, setSrc] = useState<string>(SITE_ASSETS.gathering1);
  const [description, setDescription] = useState("");

  const filtered = items.filter((i) => {
    if (tab === "image") return i.type === "image";
    if (tab === "video") return i.type === "video";
    return true;
  });

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    await addGalleryItem({
      title: title.trim(),
      category: type === "video" ? "Videos" : category,
      type,
      src: src.trim() || SITE_ASSETS.gathering1,
      thumbnail:
        type === "image"
          ? src.trim() || SITE_ASSETS.gathering1
          : SITE_ASSETS.gathering2,
      date: locale === "en" ? "Dec 2026" : "డిసెంబర్ 2026",
      description:
        description.trim() ||
        (locale === "en"
          ? "Mala Mahanadu public program details."
          : "మాల మహానాడు ప్రజా కార్యక్రమ వివరాలు."),
    });
    setModalOpen(false);
    setTitle("");
    setDescription("");
  };

  const tabOptions: { key: "__ALL__" | "image" | "video"; label: string }[] = [
    { key: "__ALL__", label: gCopy.allLabel },
    { key: "image", label: locale === "en" ? "Images" : "చిత్రాలు" },
    { key: "video", label: locale === "en" ? "Videos" : "వీడియోలు" },
  ];

  return (
    <AdminShell
      title={t.galleryTitle}
      subtitle={t.gallerySub}
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            {tabOptions.map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => setTab(opt.key)}
                className={cn(
                  "rounded-lg px-4 py-2 text-xs font-bold cursor-pointer",
                  tab === opt.key
                    ? "bg-[#0747a6] text-white"
                    : "bg-white border border-slate-200 text-slate-700",
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#018141] hover:bg-[#00a651] px-4 py-2 text-xs font-bold text-white cursor-pointer"
          >
            <Plus className="size-4" />
            {t.addItem}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.length === 0 ? (
            <div className="col-span-full rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-600">
              {locale === "en"
                ? "No gallery media added yet. Click Add New Item above to upload real photos or videos."
                : "గ్యాలరీలో చిత్రాలు లేదా వీడియోలు ఇంకా జోడించబడలేదు. జోడించడానికి పైనున్న 'కొత్త మీడియా జోడించండి' క్లిక్ చేయండి."}
            </div>
          ) : (
            filtered.map((item) => (
              <div
                key={item.id}
                className="rounded-xl bg-white border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between"
              >
                <div>
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-full h-44 object-cover bg-slate-100"
                  />
                  <div className="p-4 space-y-1">
                    <span className="inline-block rounded bg-[#e5f0ff] px-2 py-0.5 text-[10px] font-bold text-[#0747a6]">
                      {item.category}
                    </span>
                    <h3 className="text-sm font-bold text-[#1a232c]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>
                <div className="px-4 pb-4 flex justify-end">
                  <button
                    type="button"
                    onClick={() => deleteGalleryItem(item.id)}
                    className="inline-flex items-center gap-1 rounded bg-[#d71920] px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
                  >
                    <Trash2 className="size-3.5" />
                    {locale === "en" ? "Delete" : "తొలగించండి"}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70">
          <div className="w-full max-w-md rounded-2xl bg-white overflow-hidden shadow-2xl">
            <div className="bg-[#0747a6] text-white px-5 py-3.5 flex items-center justify-between">
              <h3 className="text-base font-bold">{t.addModalTitle}</h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>
            <form onSubmit={handleAdd} className="p-5 space-y-4 text-sm">
              <p className="rounded bg-[#fffdf6] border border-amber-200 p-2.5 text-xs text-slate-600">
                {locale === "en"
                  ? "Recommended dimensions: 1920px × 1080px (16:9), landscape images preferred"
                  : "సిఫార్సు కొలతలు: 1920px × 1080px (16:9), ల్యాండ్‌స్కేప్ చిత్రాలు ఉత్తమం"}
              </p>
              <div>
                <label className="block text-xs font-bold mb-1">
                  {locale === "en" ? "Title *" : "శీర్షిక *"}
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {locale === "en" ? "Type" : "రకం"}
                  </label>
                  <select
                    value={type}
                    onChange={(e) =>
                      setType(e.target.value as GalleryMediaItem["type"])
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2"
                  >
                    <option value="image">{locale === "en" ? "Image" : "చిత్రం"}</option>
                    <option value="video">{locale === "en" ? "Video" : "వీడియో"}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {locale === "en" ? "Category" : "వర్గం"}
                  </label>
                  <select
                    value={category}
                    onChange={(e) =>
                      setCategory(
                        e.target.value as GalleryMediaItem["category"],
                      )
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2"
                  >
                    {gCopy.categories
                      .filter((cat) => cat.key !== "__ALL__")
                      .map((cat) => (
                        <option key={cat.key} value={cat.key}>
                          {cat.label}
                        </option>
                      ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">
                  {locale === "en" ? "Image URL / Video Embed URL" : "చిత్రం మార్గం / వీడియో లింక్"}
                </label>
                <input
                  type="text"
                  value={src}
                  onChange={(e) => setSrc(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">
                  {locale === "en" ? "Description" : "వివరణ"}
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-[#0747a6] py-2.5 text-sm font-bold text-white cursor-pointer"
              >
                {t.saveBtn}
              </button>
            </form>
          </div>
        </div>
      )}
    </AdminShell>
  );
}

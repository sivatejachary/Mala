"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Edit3, Plus, Trash2, X } from "lucide-react";
import { AdminShell } from "@/components/sites/malamahanadu/AdminShell";
import { AdminMediaUploader } from "@/components/sites/malamahanadu/AdminMediaUploader";
import { SITE_ASSETS } from "@/lib/malamahanadu-data";
import {
  addGalleryItem,
  deleteGalleryItem,
  updateGalleryItemRecord,
  useGalleryItems,
  useLocale,
} from "@/lib/malamahanadu-store";
import { getUiCopy, localizeGalleryItem } from "@/lib/malamahanadu-i18n";
import type { GalleryMediaItem, PortalRegion } from "@/types/malamahanadu";
import { cn } from "@/lib/utils";

export default function AdminGalleryPage() {
  const locale = useLocale();
  const ui = getUiCopy(locale);
  const t = ui.admin;
  const gCopy = ui.gallery;
  const rawItems = useGalleryItems();
  const items = rawItems.map((item) => localizeGalleryItem(item, locale));
  const [tab, setTab] = useState<"__ALL__" | "image" | "video">("__ALL__");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState("");

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<GalleryMediaItem["category"]>("Rallies");
  const [type, setType] = useState<GalleryMediaItem["type"]>("image");
  const [region, setRegion] = useState<PortalRegion>("central");
  const [date, setDate] = useState("");
  const [src, setSrc] = useState<string>(SITE_ASSETS.gathering1);
  const [thumbnail, setThumbnail] = useState<string>("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (!modalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalOpen]);

  const openAddModal = () => {
    setActionError("");
    setEditingId(null);
    setTitle("");
    setCategory("Rallies");
    setType("image");
    setRegion("central");
    setDate(locale === "en" ? "Dec 2026" : "డిసెంబర్ 2026");
    setSrc(SITE_ASSETS.gathering1);
    setThumbnail("");
    setDescription("");
    setModalOpen(true);
  };

  const openEditModal = (item: GalleryMediaItem) => {
    setActionError("");
    const canonical = localizeGalleryItem(item, "en");
    setEditingId(item.id);
    setTitle(item.title);
    setCategory(canonical.category);
    setType(item.type);
    setRegion(item.region ?? "central");
    setDate(item.date);
    setSrc(item.src);
    setThumbnail(item.thumbnail);
    setDescription(item.description);
    setModalOpen(true);
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setActionError("");
    setSaving(true);
    const cleanSrc = src.trim() || SITE_ASSETS.gathering1;
    const cleanThumb =
      type === "image"
        ? cleanSrc
        : thumbnail.trim() || SITE_ASSETS.gathering2;
    const payload: Omit<GalleryMediaItem, "id"> = {
      title: title.trim(),
      category: type === "video" && category === "Rallies" ? "Videos" : category,
      type,
      region,
      src: cleanSrc,
      thumbnail: cleanThumb,
      date: date.trim() || (locale === "en" ? "Dec 2026" : "డిసెంబర్ 2026"),
      description:
        description.trim() ||
        (locale === "en"
          ? "Mala Mahanadu public program details."
          : "మాల మహానాడు ప్రజా కార్యక్రమ వివరాలు."),
    };
    try {
      if (editingId) {
        await updateGalleryItemRecord(editingId, payload);
      } else {
        await addGalleryItem(payload);
      }
      setModalOpen(false);
      setEditingId(null);
      setTitle("");
      setDescription("");
    } catch (err) {
      setActionError(
        err instanceof Error
          ? err.message
          : locale === "en"
            ? "Could not save gallery item."
            : "గ్యాలరీ అంశాన్ని సేవ్ చేయలేకపోయాము.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: GalleryMediaItem) => {
    const confirmed = window.confirm(
      locale === "en"
        ? `Delete gallery item "${item.title}"?`
        : `"${item.title}" గ్యాలరీ అంశాన్ని తొలగించాలా?`,
    );
    if (!confirmed) return;
    setActionError("");
    try {
      await deleteGalleryItem(item.id);
    } catch (err) {
      setActionError(
        err instanceof Error
          ? err.message
          : locale === "en"
            ? "Could not delete gallery item."
            : "గ్యాలరీ అంశాన్ని తొలగించలేకపోయాము.",
      );
    }
  };

  const filtered = items.filter((i) => {
    if (tab === "image") return i.type === "image";
    if (tab === "video") return i.type === "video";
    return true;
  });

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
            onClick={openAddModal}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#018141] hover:bg-[#00a651] px-4 py-2 text-xs font-bold text-white cursor-pointer"
          >
            <Plus className="size-4" />
            {t.addItem}
          </button>
        </div>

        {actionError && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-bold text-[#d71920]">
            {actionError}
          </div>
        )}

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
                  <Image
                    src={item.thumbnail}
                    alt={item.title}
                    width={480}
                    height={270}
                    loading="lazy"
                    decoding="async"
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
                <div className="px-4 pb-4 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => openEditModal(item)}
                    className="inline-flex items-center gap-1 rounded bg-[#0747a6] px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
                  >
                    <Edit3 className="size-3.5" />
                    {locale === "en" ? "Edit" : "సవరించండి"}
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDelete(item)}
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
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setModalOpen(false)}
          className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-4 bg-black/70 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-white overflow-hidden shadow-2xl my-4 max-h-[92vh] overflow-y-auto"
          >
            <div className="bg-[#0747a6] text-white px-5 py-3.5 flex items-center justify-between">
              <h3 className="text-base font-bold">
                {editingId
                  ? locale === "en"
                    ? "Edit Gallery Item"
                    : "గ్యాలరీ అంశాన్ని సవరించండి"
                  : t.addModalTitle}
              </h3>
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
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {locale === "en" ? "Region" : "రాష్ట్రం"}
                  </label>
                  <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value as PortalRegion)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2"
                  >
                    {ui.regionSwitcher.options.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {locale === "en" ? "Date Label" : "తేదీ"}
                  </label>
                  <input
                    type="text"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    placeholder={locale === "en" ? "Dec 2026" : "డిసెంబర్ 2026"}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
              </div>
              <AdminMediaUploader
                label={
                  locale === "en"
                    ? "Upload Photo / MP4 Video (or paste URL)"
                    : "ఫోటో / MP4 వీడియో అప్‌లోడ్ చేయండి (లేదా లింక్ ఇవ్వండి)"
                }
                value={src}
                onChange={(url, detectedType) => {
                  setSrc(url);
                  if (detectedType) setType(detectedType);
                }}
                locale={locale}
              />

              {type === "video" && (
                <AdminMediaUploader
                  label={
                    locale === "en"
                      ? "Video Thumbnail Photo (Optional)"
                      : "వీడియో థంబ్‌నెయిల్ ఫోటో (ఐచ్ఛికం)"
                  }
                  value={thumbnail}
                  onChange={(url) => setThumbnail(url)}
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  locale={locale}
                />
              )}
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
                disabled={saving}
                className="w-full rounded-lg bg-[#0747a6] disabled:opacity-60 py-2.5 text-sm font-bold text-white cursor-pointer"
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

"use client";

import React, { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight, Maximize2, MessageCircle, ExternalLink, Play } from "lucide-react";
import type { GalleryItem } from "@/lib/db";
import type { GooglePhotoData } from "@/lib/db";
import { GALLERY_CATEGORIES, buildWhatsAppUrl } from "@/lib/constants";

interface GallerySectionProps {
  items: GalleryItem[];
  googlePhotos?: GooglePhotoData[];
  limit?: number;
}

interface UnifiedGalleryCard {
  key: string;
  title: string;
  category: string;
  image_url: string;
  mediaType: "image" | "video";
  caption: string;
  sourceLabel: string;
  photographer: string;
  licenseInfo: string;
  externalUrl?: string;
  isFeatured: boolean;
}

export default function GallerySection({
  items,
  googlePhotos = [],
  limit,
}: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const unified: UnifiedGalleryCard[] = [
    ...items.map((item) => ({
      key: `gal-${item.id}`,
      title: item.title,
      category: item.category,
      image_url: item.image_url,
      mediaType: item.media_type === "video" ? ("video" as const) : ("image" as const),
      caption: item.caption,
      sourceLabel:
        item.source_type === "boutique"
          ? "Boutique Work"
          : item.source_type === "google_places"
          ? "Google Maps Photo"
          : "Editorial Showcase",
      photographer: item.photographer || "Vaishakhi Boutique",
      licenseInfo: item.license_info || "Boutique Asset",
      isFeatured: Boolean(item.is_featured),
    })),
    ...googlePhotos.map((gp, idx) => ({
      key: `gp-${idx}`,
      title: "Vaishakhi Boutique — Google Maps Photo",
      category: "Boutique & Craftsmanship",
      image_url: `/api/google/photo?name=${encodeURIComponent(gp.name)}&maxWidthPx=1200`,
      mediaType: "image" as const,
      caption: "Verified business photograph from Google Maps.",
      sourceLabel: "Google Maps",
      photographer: gp.authorAttributions[0]?.displayName || "Google Maps Contributor",
      licenseInfo: "Google Places API (New)",
      externalUrl: gp.googleMapsUri,
      isFeatured: idx === 0,
    })),
  ];

  // Collect any custom admin categories beyond the standard tabs
  const extraCategories = Array.from(
    new Set(
      unified
        .map((u) => u.category)
        .filter((cat) => !(GALLERY_CATEGORIES as readonly string[]).includes(cat))
    )
  );
  const allTabs = [...GALLERY_CATEGORIES, ...extraCategories];

  const filtered =
    activeCategory === "All"
      ? unified
      : unified.filter((item) => item.category === activeCategory);

  const displayed = limit ? filtered.slice(0, limit) : filtered;

  const handleNext = useCallback(() => {
    if (lightboxIndex === null || displayed.length === 0) return;
    setLightboxIndex((lightboxIndex + 1) % displayed.length);
  }, [lightboxIndex, displayed.length]);

  const handlePrev = useCallback(() => {
    if (lightboxIndex === null || displayed.length === 0) return;
    setLightboxIndex((lightboxIndex - 1 + displayed.length) % displayed.length);
  }, [lightboxIndex, displayed.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, handleNext, handlePrev]);

  const activeLightboxItem = lightboxIndex !== null ? displayed[lightboxIndex] : null;

  return (
    <div>
      {/* Category Filters */}
      <div
        className="flex flex-wrap items-center justify-center gap-2 mb-10"
        role="tablist"
        aria-label="Gallery category filters"
      >
        {allTabs.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActiveCategory(category);
                setLightboxIndex(null);
              }}
              className={`px-4 py-2 text-xs tracking-[0.14em] uppercase transition-all border ${
                isActive
                  ? "bg-[#1A1A1A] text-[#FFFDF9] border-[#1A1A1A]"
                  : "bg-[#FFFDF9] text-[#77716D] border-[#EAE1D7] hover:border-[#C8A96B] hover:text-[#1A1A1A]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Masonry Editorial Grid */}
      {displayed.length === 0 ? (
        <div className="text-center py-16 bg-[#F5EFE7]/60 border border-[#EAE1D7] px-6">
          <p className="font-serif text-xl text-[#1A1A1A]">
            Photographs for &ldquo;{activeCategory}&rdquo; will appear here once added
          </p>
          <p className="text-xs text-[#77716D] mt-2 max-w-lg mx-auto">
            We only display verified, category-accurate boutique and licensed editorial photographs.
            Enquire on WhatsApp to view our latest {activeCategory.toLowerCase()} designs directly.
          </p>
        </div>
      ) : (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {displayed.map((item, idx) => (
            <figure
              key={item.key}
              className="break-inside-avoid group relative bg-[#FFFDF9] border border-[#EAE1D7] overflow-hidden transition-all duration-300 hover:border-[#C8A96B]"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="block w-full text-left relative overflow-hidden bg-[#F5EFE7]"
                aria-label={`Preview ${item.title}`}
              >
                {item.mediaType === "video" ? (
                  <div className="relative bg-[#1A1A1A]">
                    <video
                      src={item.image_url}
                      preload="metadata"
                      muted
                      playsInline
                      className="w-full h-auto object-cover"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-[#1A1A1A]/30">
                      <span className="h-12 w-12 rounded-full bg-[#FFFDF9]/90 text-[#1A1A1A] flex items-center justify-center shadow-lg">
                        <Play className="h-5 w-5 ml-0.5" />
                      </span>
                    </span>
                  </div>
                ) : (
                  <img
                    src={item.image_url}
                    alt={`${item.title} — ${item.category}`}
                    loading="lazy"
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}
                {item.isFeatured && (
                  <span className="absolute top-3 left-3 bg-[#1A1A1A]/85 text-[#C8A96B] px-2.5 py-1 text-[10px] tracking-[0.16em] uppercase">
                    Featured
                  </span>
                )}
                <div className="absolute inset-0 bg-[#1A1A1A]/0 group-hover:bg-[#1A1A1A]/25 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-[#FFFDF9]/95 text-[#1A1A1A] p-2.5 shadow-md">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </div>
              </button>

              <figcaption className="p-4 flex items-start justify-between gap-3">
                <div>
                  <span className="text-[10px] tracking-[0.2em] uppercase text-[#C8A96B] font-medium">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-base text-[#1A1A1A] mt-0.5">
                    {item.title}
                  </h3>
                  {item.caption && (
                    <p className="text-[11px] text-[#77716D] mt-1 leading-relaxed">
                      {item.caption}
                    </p>
                  )}
                </div>
                <span className="shrink-0 text-[9px] tracking-[0.14em] uppercase px-2 py-0.5 bg-[#F5EFE7] text-[#77716D] border border-[#EAE1D7]">
                  {item.sourceLabel}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      {/* Fullscreen Lightbox */}
      {activeLightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-[#1A1A1A]/90 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-4 right-4 text-[#FFFDF9] hover:text-[#C8A96B] p-2 border border-[#FFFDF9]/20"
            aria-label="Close lightbox"
          >
            <X className="h-5 w-5" />
          </button>

          {displayed.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                className="absolute left-3 sm:left-6 text-[#FFFDF9] hover:text-[#C8A96B] p-2.5 bg-[#1A1A1A]/60 border border-[#FFFDF9]/20"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className="absolute right-3 sm:right-6 text-[#FFFDF9] hover:text-[#C8A96B] p-2.5 bg-[#1A1A1A]/60 border border-[#FFFDF9]/20"
                aria-label="Next image"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div
            className="max-w-3xl w-full bg-[#FFFDF9] border border-[#C8A96B]/40 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#1A1A1A] flex items-center justify-center max-h-[68vh] overflow-hidden">
              {activeLightboxItem.mediaType === "video" ? (
                <video
                  src={activeLightboxItem.image_url}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[68vh] w-full object-contain"
                />
              ) : (
                <img
                  src={activeLightboxItem.image_url}
                  alt={activeLightboxItem.title}
                  className="max-h-[68vh] w-auto object-contain"
                />
              )}
            </div>
            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-[10px] tracking-[0.22em] uppercase text-[#C8A96B]">
                  {activeLightboxItem.category} • {activeLightboxItem.sourceLabel}
                </p>
                <h4 className="font-serif text-xl text-[#1A1A1A]">
                  {activeLightboxItem.title}
                </h4>
                {activeLightboxItem.caption && (
                  <p className="text-xs text-[#77716D]">{activeLightboxItem.caption}</p>
                )}
                <p className="text-[10px] text-[#77716D]/80">
                  Attribution: {activeLightboxItem.photographer} ({activeLightboxItem.licenseInfo})
                </p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                {activeLightboxItem.externalUrl && (
                  <a
                    href={activeLightboxItem.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#F5EFE7] px-3.5 py-2.5 text-xs tracking-[0.12em] uppercase font-medium"
                  >
                    Google Maps
                    <ExternalLink className="h-3.5 w-3.5 text-[#C8A96B]" />
                  </a>
                )}
                <a
                  href={buildWhatsAppUrl(
                    `Hello Vaishakhi Boutique! I saw "${activeLightboxItem.title}" (${activeLightboxItem.category}) in your gallery and would like to enquire about a similar design.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#1A1A1A] text-[#FFFDF9] hover:bg-[#B76E79] px-4 py-2.5 text-xs tracking-[0.14em] uppercase font-medium transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
                  Enquire Similar
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

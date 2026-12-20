"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MessageCircle, Eye, X, Check, Calendar } from "lucide-react";
import type { CollectionItem, GalleryItem } from "@/lib/db";
import { buildWhatsAppUrl } from "@/lib/constants";

interface CollectionGridProps {
  collections: CollectionItem[];
  galleryItems?: GalleryItem[];
  showAll?: boolean;
}

export default function CollectionGrid({
  collections,
  galleryItems = [],
  showAll = true,
}: CollectionGridProps) {
  const [selected, setSelected] = useState<CollectionItem | null>(null);
  const items = showAll ? collections : collections.slice(0, 8);

  const relatedMedia = selected
    ? galleryItems.filter(
        (g) =>
          g.category.toLowerCase() === selected.category.toLowerCase() ||
          g.category.toLowerCase() === selected.title.toLowerCase()
      )
    : [];

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
        {items.map((item) => {
          const waUrl = buildWhatsAppUrl(
            `Hello Vaishakhi Boutique! I would like to enquire about your "${item.title}" collection.`
          );

          return (
            <article
              key={item.id}
              id={item.slug}
              className="group bg-[#FFFDF9] border border-[#EAE1D7] flex flex-col overflow-hidden transition-all duration-300 hover:border-[#C8A96B] hover:shadow-md"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#F5EFE7]">
                <img
                  src={item.image_url}
                  alt={`${item.title} at Vaishakhi Boutique Visakhapatnam`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <button
                  type="button"
                  onClick={() => setSelected(item)}
                  className="absolute bottom-3 left-3 right-3 bg-[#FFFDF9]/95 text-[#1A1A1A] py-2.5 text-xs tracking-[0.16em] uppercase font-medium opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex items-center justify-center gap-1.5 hover:bg-[#1A1A1A] hover:text-[#FFFDF9]"
                >
                  <Eye className="h-3.5 w-3.5" />
                  View Details
                </button>
              </div>

              <div className="p-5 flex flex-col flex-1 justify-between space-y-4">
                <div>
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#C8A96B] font-medium">
                    {item.category}
                  </p>
                  <h3 className="font-serif text-xl text-[#1A1A1A] mt-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#77716D] leading-relaxed mt-2 line-clamp-3">
                    {item.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#F5EFE7] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="text-xs tracking-[0.12em] uppercase text-[#1A1A1A] hover:text-[#B76E79] font-medium transition-colors"
                  >
                    View Details
                  </button>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1A1A1A] hover:text-[#B76E79] transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
                    WhatsApp Enquiry
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Collection Details Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-[#1A1A1A]/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-[#FFFDF9] border border-[#EAE1D7] max-w-3xl w-full grid grid-cols-1 md:grid-cols-2 overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[3/4] md:aspect-auto bg-[#F5EFE7]">
              <img
                src={selected.image_url}
                alt={selected.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] tracking-[0.22em] uppercase text-[#C8A96B] font-medium">
                      {selected.category}
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#1A1A1A] mt-1">
                      {selected.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="p-1.5 text-[#77716D] hover:text-[#1A1A1A] border border-[#EAE1D7]"
                    aria-label="Close collection details"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <p className="text-sm text-[#77716D] leading-relaxed mt-4">
                  {selected.description}
                </p>

                {selected.highlights.length > 0 && (
                  <ul className="mt-5 space-y-2 border-t border-[#EAE1D7] pt-4">
                    {selected.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-xs text-[#1A1A1A]">
                        <Check className="h-3.5 w-3.5 text-[#C8A96B] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {relatedMedia.length > 0 && (
                  <div className="mt-5 border-t border-[#EAE1D7] pt-4 space-y-2">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[#C8A96B] font-medium">
                      Uploaded Lookbook Media ({relatedMedia.length})
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {relatedMedia.slice(0, 6).map((m) =>
                        m.media_type === "video" ? (
                          <video
                            key={m.id}
                            src={m.image_url}
                            controls
                            className="aspect-square w-full object-cover bg-[#1A1A1A]"
                          />
                        ) : (
                          <img
                            key={m.id}
                            src={m.image_url}
                            alt={m.alt_text || m.title}
                            className="aspect-square w-full object-cover bg-[#F5EFE7] border border-[#EAE1D7]"
                          />
                        )
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-2.5 pt-4 border-t border-[#EAE1D7]">
                <a
                  href={buildWhatsAppUrl(
                    `Hello Vaishakhi Boutique! I am interested in "${selected.title}" and would love to know more about designs and custom stitching.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#1A1A1A] text-[#FFFDF9] hover:bg-[#B76E79] transition-colors py-3 px-4 text-xs tracking-[0.16em] uppercase font-medium"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" />
                  Enquire on WhatsApp
                </a>
                <Link
                  href={`/book?service=${encodeURIComponent(selected.title)}`}
                  onClick={() => setSelected(null)}
                  className="w-full inline-flex items-center justify-center gap-2 border border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#F5EFE7] transition-colors py-3 px-4 text-xs tracking-[0.16em] uppercase font-medium"
                >
                  <Calendar className="h-4 w-4 text-[#C8A96B]" />
                  Book Boutique Appointment
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

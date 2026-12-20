import React from "react";
import { Star, ArrowUpRight, MessageCircle, ExternalLink } from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";
import type { TestimonialItem } from "@/lib/db";
import type { GooglePlacesStatus } from "@/lib/google-places";

interface CustomerReviewsSectionProps {
  googleStatus: GooglePlacesStatus;
  manualTestimonials: TestimonialItem[];
}

export default function CustomerReviewsSection({
  googleStatus,
  manualTestimonials,
}: CustomerReviewsSectionProps) {
  const cache = googleStatus.cache;
  const hasGoogleReviews = Boolean(cache && cache.reviews.length > 0);
  const hasManualReviews = manualTestimonials.length > 0;
  const mapsListingUrl = cache?.google_maps_uri || BRAND.mapsSearchUrl;
  const writeReviewUrl = cache?.place_id
    ? `https://search.google.com/local/writereview?placeid=${encodeURIComponent(cache.place_id)}`
    : mapsListingUrl;

  return (
    <section
      id="reviews"
      className="py-16 sm:py-24 bg-[#F5EFE7]/60 border-y border-[#EAE1D7]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs tracking-[0.24em] uppercase text-[#C8A96B] font-medium">
            Verified Client Feedback
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1A1A1A] mt-2">
            What Our Customers Say
          </h2>
          <p className="text-sm text-[#77716D] mt-2">
            Real experiences from customers who trust Vaishakhi Boutique.
          </p>
        </div>

        {/* Google Rating Summary Bar (only shown when verified Place data has a rating) */}
        {cache && cache.rating !== null && (
          <div className="bg-[#FFFDF9] border border-[#EAE1D7] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="text-center px-5 py-3 bg-[#F5EFE7] border border-[#EAE1D7]">
                <p className="font-serif text-4xl text-[#1A1A1A]">
                  {cache.rating.toFixed(1)}
                </p>
                <div className="flex items-center justify-center gap-0.5 mt-1 text-[#C8A96B]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3.5 w-3.5 ${
                        i < Math.round(cache.rating || 0)
                          ? "fill-[#C8A96B]"
                          : "opacity-30"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold tracking-wider uppercase text-[#1A1A1A]">
                    Google Reviews
                  </span>
                  <span className="text-[10px] px-2 py-0.5 bg-[#F5EFE7] border border-[#EAE1D7] text-[#77716D]">
                    Powered by Google
                  </span>
                </div>
                <p className="text-sm text-[#77716D] mt-1">
                  Based on{" "}
                  <strong className="text-[#1A1A1A]">
                    {cache.user_rating_count ?? 0}
                  </strong>{" "}
                  Google ratings for {cache.business_name || BRAND.name}
                </p>
                <p className="text-[11px] text-[#77716D]/80 mt-0.5">
                  Showing up to 5 Google reviews as returned and ordered by Google Places API (New).
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <a
                href={mapsListingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#F5EFE7] px-4 py-2.5 text-xs tracking-[0.12em] uppercase font-medium transition-colors"
              >
                Read All Google Reviews
                <ArrowUpRight className="h-3.5 w-3.5 text-[#C8A96B]" />
              </a>
              <a
                href={writeReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#1A1A1A] text-[#FFFDF9] hover:bg-[#B76E79] px-4 py-2.5 text-xs tracking-[0.12em] uppercase font-medium transition-colors"
              >
                Write a Google Review
                <ExternalLink className="h-3.5 w-3.5 text-[#C8A96B]" />
              </a>
            </div>
          </div>
        )}

        {/* Google Review Cards */}
        {hasGoogleReviews && cache && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cache.reviews.map((rev, idx) => (
              <article
                key={rev.name || idx}
                className="bg-[#FFFDF9] border border-[#EAE1D7] p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5 text-[#C8A96B]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3.5 w-3.5 ${
                            i < rev.rating ? "fill-[#C8A96B]" : "opacity-25"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[10px] tracking-[0.14em] uppercase text-[#77716D]">
                      {rev.relativePublishTimeDescription}
                    </span>
                  </div>

                  {rev.text ? (
                    <p className="text-sm text-[#1A1A1A] leading-relaxed">
                      &ldquo;{rev.text}&rdquo;
                    </p>
                  ) : (
                    <p className="text-xs italic text-[#77716D]">
                      Rated {rev.rating} out of 5 stars on Google.
                    </p>
                  )}

                  {rev.translated && rev.originalTextLanguage && (
                    <p className="text-[10px] text-[#77716D]">
                      Translated from {rev.originalTextLanguage.toUpperCase()} by Google
                    </p>
                  )}
                </div>

                <div className="pt-4 border-t border-[#F5EFE7] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    {rev.authorPhotoUri ? (
                      <img
                        src={rev.authorPhotoUri}
                        alt={rev.authorName}
                        loading="lazy"
                        className="h-8 w-8 rounded-full object-cover border border-[#EAE1D7] shrink-0"
                      />
                    ) : (
                      <span className="h-8 w-8 rounded-full bg-[#F5EFE7] border border-[#EAE1D7] flex items-center justify-center text-xs font-medium text-[#1A1A1A] shrink-0">
                        {rev.authorName.charAt(0).toUpperCase()}
                      </span>
                    )}
                    <div className="min-w-0">
                      {rev.authorUri ? (
                        <a
                          href={rev.authorUri}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-medium text-[#1A1A1A] hover:text-[#B76E79] truncate block"
                        >
                          {rev.authorName}
                        </a>
                      ) : (
                        <p className="text-xs font-medium text-[#1A1A1A] truncate">
                          {rev.authorName}
                        </p>
                      )}
                      <p className="text-[10px] text-[#77716D]">Google Reviewer</p>
                    </div>
                  </div>

                  <a
                    href={rev.googleMapsUri || mapsListingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 text-[10px] tracking-[0.12em] uppercase text-[#C8A96B] hover:text-[#1A1A1A] font-medium"
                  >
                    Read on Google Maps
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Verified Boutique Testimonials (separate from Google Reviews) */}
        {hasManualReviews && (
          <div className="space-y-4">
            <p className="text-xs tracking-[0.2em] uppercase text-[#77716D] text-center">
              Boutique-Verified Client Notes
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {manualTestimonials.map((t) => (
                <article
                  key={t.id}
                  className="bg-[#FFFDF9] border border-[#EAE1D7] p-6 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-1 text-[#C8A96B]">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-[#C8A96B]" />
                      ))}
                    </div>
                    <p className="font-display italic text-lg text-[#1A1A1A] leading-relaxed">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#F5EFE7]">
                    <p className="text-sm font-medium text-[#1A1A1A]">{t.customer_name}</p>
                    <p className="text-[11px] text-[#77716D]">
                      {t.service ? `${t.service} • ` : ""}
                      {t.location}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Honest Empty State when neither Google nor manual reviews are available */}
        {!hasGoogleReviews && !hasManualReviews && (
          <div className="max-w-2xl mx-auto bg-[#FFFDF9] border border-[#EAE1D7] p-8 text-center space-y-4">
            <p className="font-serif text-xl text-[#1A1A1A]">
              Customer reviews will appear here once available.
            </p>
            <p className="text-xs sm:text-sm text-[#77716D] leading-relaxed">
              We connect directly to our verified Google Maps listing via Google Places API (New)
              and never display fabricated reviews or unverified ratings.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <a
                href={mapsListingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#F5EFE7] px-4 py-2.5 text-xs tracking-[0.14em] uppercase font-medium"
              >
                Read All Google Reviews
                <ArrowUpRight className="h-3.5 w-3.5 text-[#C8A96B]" />
              </a>
              <a
                href={writeReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#1A1A1A] text-[#FFFDF9] hover:bg-[#B76E79] px-4 py-2.5 text-xs tracking-[0.14em] uppercase font-medium"
              >
                Write a Google Review
                <ExternalLink className="h-3.5 w-3.5 text-[#C8A96B]" />
              </a>
              <a
                href={buildWhatsAppUrl(
                  "Hello Vaishakhi Boutique! I would like to share feedback on my recent outfit."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#EAE1D7] bg-[#F5EFE7] text-[#1A1A1A] hover:border-[#C8A96B] px-4 py-2.5 text-xs tracking-[0.14em] uppercase font-medium"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
                View on Google Maps / WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

import {
  getBusinessSettings,
  getGooglePlacesCache,
  saveGooglePlacesCache,
  updateBusinessSettings,
  type GooglePhotoData,
  type GooglePlacesCache,
  type GoogleReviewData,
} from "@/lib/db";

const PLACES_FIELD_MASK = [
  "id",
  "displayName",
  "formattedAddress",
  "nationalPhoneNumber",
  "internationalPhoneNumber",
  "rating",
  "userRatingCount",
  "googleMapsUri",
  "reviews",
  "photos",
].join(",");

const CACHE_TTL_MS = 1000 * 60 * 60 * 6; // 6 hours

export interface GooglePlacesStatus {
  configured: boolean;
  hasApiKey: boolean;
  hasPlaceId: boolean;
  placeId: string;
  cache: GooglePlacesCache | null;
}

export function getEffectivePlaceId(): string {
  const settings = getBusinessSettings();
  return (settings.google_place_id || process.env.GOOGLE_PLACE_ID || "").trim();
}

export function getGooglePlacesStatus(): GooglePlacesStatus {
  const hasApiKey = Boolean(process.env.GOOGLE_MAPS_API_KEY?.trim());
  const placeId = getEffectivePlaceId();
  const hasPlaceId = Boolean(placeId);
  const cache = getGooglePlacesCache();

  return {
    configured: hasApiKey && hasPlaceId,
    hasApiKey,
    hasPlaceId,
    placeId,
    cache,
  };
}

export async function getGooglePlacesData(forceRefresh = false): Promise<GooglePlacesStatus> {
  const status = getGooglePlacesStatus();
  if (!status.configured) {
    return status;
  }

  const cache = status.cache;
  if (
    !forceRefresh &&
    cache &&
    cache.place_id === status.placeId &&
    cache.last_synced_at &&
    Date.now() - new Date(cache.last_synced_at).getTime() < CACHE_TTL_MS
  ) {
    return status;
  }

  return await syncGooglePlacesData(status.placeId);
}

export async function syncGooglePlacesData(placeIdOverride?: string): Promise<GooglePlacesStatus> {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY?.trim() || "";
  if (typeof placeIdOverride === "string" && placeIdOverride.trim()) {
    updateBusinessSettings({ google_place_id: placeIdOverride.trim() });
  }

  const placeId = getEffectivePlaceId();
  if (!apiKey || !placeId) {
    return getGooglePlacesStatus();
  }

  const existing = getGooglePlacesCache();

  try {
    const endpoint = `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`;
    const res = await fetch(endpoint, {
      method: "GET",
      headers: {
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": PLACES_FIELD_MASK,
      },
      cache: "no-store",
    });

    const json = await res.json();
    if (!res.ok) {
      const errorMsg =
        json?.error?.message || `Google Places API (New) returned HTTP ${res.status}`;
      saveGooglePlacesCache({
        place_id: placeId,
        business_name: existing?.business_name || "",
        formatted_address: existing?.formatted_address || "",
        phone_number: existing?.phone_number || "",
        rating: existing?.rating ?? null,
        user_rating_count: existing?.user_rating_count ?? null,
        google_maps_uri: existing?.google_maps_uri || "",
        reviews: existing?.reviews || [],
        photos: existing?.photos || [],
        last_synced_at: new Date().toISOString(),
        last_error: errorMsg,
      });
      return getGooglePlacesStatus();
    }

    const rawReviews = Array.isArray(json.reviews) ? json.reviews : [];
    const reviews: GoogleReviewData[] = rawReviews.slice(0, 5).map((r: Record<string, unknown>) => {
      const textObj = (r.text as Record<string, unknown> | undefined) || {};
      const origObj = (r.originalText as Record<string, unknown> | undefined) || {};
      const authorObj = (r.authorAttribution as Record<string, unknown> | undefined) || {};
      const textLang = typeof textObj.languageCode === "string" ? textObj.languageCode : undefined;
      const origLang = typeof origObj.languageCode === "string" ? origObj.languageCode : undefined;

      return {
        name: String(r.name || ""),
        relativePublishTimeDescription: String(r.relativePublishTimeDescription || ""),
        rating: Number(r.rating || 5),
        text: String(textObj.text || origObj.text || ""),
        originalTextLanguage: origLang,
        translated: Boolean(origLang && textLang && origLang !== textLang),
        authorName: String(authorObj.displayName || "Google User"),
        authorUri: typeof authorObj.uri === "string" ? authorObj.uri : undefined,
        authorPhotoUri: typeof authorObj.photoUri === "string" ? authorObj.photoUri : undefined,
        publishTime: typeof r.publishTime === "string" ? r.publishTime : undefined,
        googleMapsUri: typeof r.googleMapsUri === "string" ? r.googleMapsUri : json.googleMapsUri,
      };
    });

    const rawPhotos = Array.isArray(json.photos) ? json.photos : [];
    const photos: GooglePhotoData[] = rawPhotos.slice(0, 12).map((p: Record<string, unknown>) => {
      const attrs = Array.isArray(p.authorAttributions)
        ? (p.authorAttributions as Array<Record<string, unknown>>).map((a) => ({
            displayName: String(a.displayName || "Google Maps Contributor"),
            uri: typeof a.uri === "string" ? a.uri : undefined,
            photoUri: typeof a.photoUri === "string" ? a.photoUri : undefined,
          }))
        : [];
      return {
        name: String(p.name || ""),
        widthPx: Number(p.widthPx || 1200),
        heightPx: Number(p.heightPx || 900),
        authorAttributions: attrs,
        googleMapsUri: typeof p.googleMapsUri === "string" ? p.googleMapsUri : json.googleMapsUri,
      };
    });

    const displayNameObj = (json.displayName as Record<string, unknown> | undefined) || {};
    saveGooglePlacesCache({
      place_id: String(json.id || placeId),
      business_name: String(displayNameObj.text || ""),
      formatted_address: String(json.formattedAddress || ""),
      phone_number: String(json.nationalPhoneNumber || json.internationalPhoneNumber || ""),
      rating: typeof json.rating === "number" ? json.rating : null,
      user_rating_count: typeof json.userRatingCount === "number" ? json.userRatingCount : null,
      google_maps_uri: String(json.googleMapsUri || ""),
      reviews,
      photos,
      last_synced_at: new Date().toISOString(),
      last_error: null,
    });

    return getGooglePlacesStatus();
  } catch (err) {
    saveGooglePlacesCache({
      place_id: placeId,
      business_name: existing?.business_name || "",
      formatted_address: existing?.formatted_address || "",
      phone_number: existing?.phone_number || "",
      rating: existing?.rating ?? null,
      user_rating_count: existing?.user_rating_count ?? null,
      google_maps_uri: existing?.google_maps_uri || "",
      reviews: existing?.reviews || [],
      photos: existing?.photos || [],
      last_synced_at: new Date().toISOString(),
      last_error: err instanceof Error ? err.message : "Network error syncing Google Places API.",
    });
    return getGooglePlacesStatus();
  }
}

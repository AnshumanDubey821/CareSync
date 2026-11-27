import api from './api';
import { findFacilityMeta } from '../constants/medicalFacilities';

const PHOTO_PROXY_BASE = '/api/places/photos/';

/** Appends/overrides the width hint on an existing proxy URL without touching other params. */
const withMaxWidth = (url, maxWidth) => {
  if (!maxWidth || !url.startsWith(PHOTO_PROXY_BASE)) return url;
  const [path, query = ''] = url.split('?');
  const params = new URLSearchParams(query);
  params.set('maxWidthPx', String(maxWidth));
  return `${path}?${params.toString()}`;
};


export const placeService = {
  /**
   * Safe status check to see if Google Places is enabled and its limits.
   */
  getStatus: async () => {
    const response = await api.get('/places/status');
    return response.data;
  },

  /**
   * Search Indian medical places (hospitals, clinics, pharmacies).
   * @param {Object} params { query, city, placeType, pageSize }
   */
  searchPlaces: async (params = {}) => {
    const response = await api.get('/places/search', { params });
    return response.data;
  },

  /**
   * Retrieve full place details by Place ID.
   * @param {string} placeId
   */
  getPlaceDetails: async (placeId) => {
    const response = await api.get(`/places/${encodeURIComponent(placeId)}`);
    return response.data;
  },

  /**
   * Build backend proxy URL for place photo (keeps API key secure).
   * @param {string} photoReference
   * @param {number} maxHeightPx
   * @param {number} maxWidthPx
   */
  getPhotoUrl: (photoReference, maxHeightPx = 400, maxWidthPx = 600) => {
    if (!photoReference) return null;
    return `/api/places/photos/${encodeURIComponent(photoReference)}?maxHeightPx=${maxHeightPx}&maxWidthPx=${maxWidthPx}`;
  },

  /**
   * Resolve a displayable photo URL for a place.
   * Accepts either a raw Google photo reference or a place object.
   *  - photo reference -> backend proxy (`/api/places/photos/...`, API key never leaves the server)
   *  - place with `photoUrls` (returned by the proxy-backed search) -> first entry, width-adjusted
   *  - place with `photoReference` -> proxy URL
   * Returns null when no live photo exists (e.g. GOOGLE_PLACES_ENABLED=false); callers then use
   * `getFacilityImage` / `<ClinicalImage fallbackSrc>` for the next fallback tier.
   */
  getPlacePhotoUrl: (placeOrPhotoRef, maxWidth = 600) => {
    if (!placeOrPhotoRef) return null;
    if (typeof placeOrPhotoRef === 'string') {
      const ref = placeOrPhotoRef.trim();
      if (!ref) return null;
      if (/^https?:\/\//i.test(ref)) return ref;
      if (ref.startsWith(PHOTO_PROXY_BASE)) return withMaxWidth(ref, maxWidth);
      return placeService.getPhotoUrl(ref, Math.round(maxWidth * 0.66), maxWidth);
    }
    const first = Array.isArray(placeOrPhotoRef.photoUrls) ? placeOrPhotoRef.photoUrls[0] : null;
    if (first) return placeService.getPlacePhotoUrl(first, maxWidth);
    if (placeOrPhotoRef.photoReference) return placeService.getPlacePhotoUrl(placeOrPhotoRef.photoReference, maxWidth);
    return null;
  },

  /**
   * Image tiers for a facility: { src, fallbackSrc }.
   *  1. live Google Places photo via the proxy
   *  2. curated `exteriorImageUrl` (null unless a verified URL has been added)
   * `fallbackSrc` is always null here: there is no photo of the exact building to fall back to, so
   * <ClinicalImage> ends on the initials tile rather than implying a stock image is the hospital.
   */
  getFacilityImage: (place, maxWidth = 600) => {
    const live = placeService.getPlacePhotoUrl(place, maxWidth);
    const meta = findFacilityMeta(place);
    const curated = place?.exteriorImageUrl || meta?.exteriorImageUrl || null;
    return live ? { src: live, fallbackSrc: curated } : { src: curated, fallbackSrc: null };
  },

  /**
   * Admin-only: Retrieve persistent monthly quota and cost usage.
   */
  getAdminUsage: async () => {
    const response = await api.get('/places/admin/usage');
    return response.data;
  },

  /**
   * Admin-only: Reset monthly usage counter.
   */
  resetAdminUsage: async () => {
    const response = await api.post('/places/admin/usage/reset');
    return response.data;
  },
};

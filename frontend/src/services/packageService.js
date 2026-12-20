import { PACKAGES_CATALOG } from '../data/packagesCatalog'
import { FALLBACK_BY_REGION } from '../data/mediaAssets'
import { apiClient, isBackendUnavailable, extractApiErrorMessage } from './apiClient'

/**
 * Normalize a Django REST package object into our unified frontend shape.
 */
function normalizePackage(pkg) {
  if (!pkg) return null
  const fallback = PACKAGES_CATALOG.find(
    (item) =>
      String(item.id) === String(pkg.id) ||
      item.slug === pkg.slug ||
      item.name.toLowerCase() === String(pkg.package_name || pkg.name || '').toLowerCase(),
  )

  return {
    id: String(pkg.id ?? pkg.package_id ?? fallback?.id ?? ''),
    slug: pkg.slug || fallback?.slug || String(pkg.id ?? ''),
    name: pkg.package_name || pkg.name || fallback?.name || 'Curated Journey',
    destination: pkg.destination || fallback?.destination || 'India',
    countryTags: pkg.country_tags || fallback?.countryTags || [],
    locationLabel: pkg.location_label || fallback?.locationLabel || pkg.destination || 'India',
    region: pkg.region || fallback?.region || 'india',
    category: pkg.category || fallback?.category || 'Curated Journey',
    epithet: pkg.epithet || fallback?.epithet || '',
    description: pkg.description || fallback?.description || '',
    price: Number(pkg.price ?? fallback?.price ?? 0),
    duration: pkg.duration || fallback?.duration || '5 Days / 4 Nights',
    durationDays: Number(pkg.duration_days ?? fallback?.durationDays ?? 5),
    available_slots: Number(pkg.available_slots ?? fallback?.available_slots ?? 8),
    season: pkg.season || fallback?.season || 'October to March',
    departureCities:
      pkg.departure_cities || fallback?.departureCities || ['Kolkata', 'New Delhi', 'Mumbai'],
    image: pkg.package_image || pkg.image || fallback?.image || PACKAGES_CATALOG[0].image,
    fallbackImage: fallback?.fallbackImage || FALLBACK_BY_REGION.india,
    gallery: pkg.gallery || fallback?.gallery || [],
    alt: pkg.alt || fallback?.alt || pkg.package_name || pkg.name || 'Travel destination',
    is_active: pkg.active_status ?? pkg.is_active ?? true,
    featured: pkg.featured ?? fallback?.featured ?? false,
    mealPlan:
      pkg.meal_plan || fallback?.mealPlan || 'Daily Breakfast, Evening Snacks & Dinner',
    pricingNote:
      pkg.pricing_note ||
      fallback?.pricingNote ||
      'Per person on twin-sharing basis · Excludes 5% GST',
    highlights: pkg.highlights || fallback?.highlights || [],
    itinerary: pkg.itinerary || fallback?.itinerary || [],
    inclusions: pkg.inclusions || fallback?.inclusions || [],
    exclusions: pkg.exclusions || fallback?.exclusions || [],
  }
}

/**
 * Fetch all active tourism packages (W2 Django GET /packages/ with catalog fallback).
 */
export async function fetchPackages(params = {}) {
  try {
    const response = await apiClient.get('/packages/', { params })
    const rawList = Array.isArray(response.data)
      ? response.data
      : response.data?.results || []
    const items = rawList.map(normalizePackage).filter((item) => item && item.is_active)
    return { items, mode: 'api' }
  } catch (error) {
    if (!isBackendUnavailable(error)) {
      throw new Error(extractApiErrorMessage(error, 'Unable to load packages right now.'), {
        cause: error,
      })
    }
    return {
      items: PACKAGES_CATALOG.filter((item) => item.is_active),
      mode: 'local-preview',
    }
  }
}

const LEGACY_SLUG_ALIASES = {
  'meghalaya-living-roots': 'meghalaya-shillong-cherrapunji-dawki',
  'kashmir-dal-shikara': 'kashmir-srinagar-pahalgam-gulmarg',
  'kerala-backwaters-munnar': 'kerala-munnar-alleppey-backwaters',
  'rajasthan-thar-jaisalmer': 'rajasthan-jaipur-jaisalmer-desert',
  'himachal-kinnaur-cedar': 'himachal-shimla-manali-pine',
  'kyoto-autumn-slow-journey': 'japan-tokyo-hakone-kyoto-nara',
}

export function findCatalogPackage(idOrSlug) {
  const rawKey = decodeURIComponent(String(idOrSlug || '')).trim().toLowerCase()
  const lookupKey = LEGACY_SLUG_ALIASES[rawKey] || rawKey
  return (
    PACKAGES_CATALOG.find(
      (item) =>
        String(item.id).toLowerCase() === lookupKey ||
        item.slug.toLowerCase() === lookupKey,
    ) || null
  )
}

/**
 * Fetch single package details by ID or slug (W2 Django GET /packages/:id/).
 */
export async function fetchPackageById(idOrSlug) {
  const rawKey = decodeURIComponent(String(idOrSlug || '')).trim().toLowerCase()
  const lookupKey = LEGACY_SLUG_ALIASES[rawKey] || rawKey

  try {
    const response = await apiClient.get(`/packages/${lookupKey}/`)
    const normalized = normalizePackage(response.data)
    if (!normalized) throw new Error('Package not found.')
    return { item: normalized, mode: 'api' }
  } catch (error) {
    if (!isBackendUnavailable(error)) {
      throw new Error(extractApiErrorMessage(error, 'Unable to load this package.'), {
        cause: error,
      })
    }
    const found = findCatalogPackage(idOrSlug)
    if (!found) {
      throw new Error('The requested journey package could not be found.', { cause: error })
    }
    return { item: found, mode: 'local-preview' }
  }
}

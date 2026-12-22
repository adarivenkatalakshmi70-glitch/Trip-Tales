import { DESTINATIONS_CATALOG } from '../data/destinationsCatalog'
import { PACKAGES_CATALOG } from '../data/packagesCatalog'
import { FALLBACK_BY_REGION, MEDIA } from '../data/mediaAssets'
import { apiClient, extractApiErrorMessage, STORAGE_KEYS } from './apiClient'

const INTERNATIONAL_KEYWORDS = [
  'switzerland',
  'france',
  'italy',
  'paris',
  'rome',
  'amalfi',
  'germany',
  'netherlands',
  'amsterdam',
  'austria',
  'greece',
  'santorini',
  'spain',
  'barcelona',
  'united kingdom',
  'london',
  'edinburgh',
  'czech',
  'prague',
  'europe',
  'japan',
  'tokyo',
  'kyoto',
  'dubai',
  'abu dhabi',
  'singapore',
  'malaysia',
  'vietnam',
  'bali',
  'indonesia',
  'thailand',
  'krabi',
  'bangkok',
]

function inferPackageRegion(destination = '', title = '') {
  const hay = `${destination} ${title}`.toLowerCase()
  return INTERNATIONAL_KEYWORDS.some((word) => hay.includes(word))
    ? 'international'
    : 'india'
}

function resolvePackageMedia(destination = '', title = '', region = 'india') {
  const needle = String(destination || title || '').trim().toLowerCase()
  const matchedDest = DESTINATIONS_CATALOG.find(
    (d) =>
      d.name.toLowerCase() === needle ||
      needle.includes(d.name.toLowerCase()) ||
      d.name.toLowerCase().includes(needle) ||
      d.stateOrCountry.toLowerCase().includes(needle),
  )

  if (matchedDest) {
    return {
      image: matchedDest.heroImage,
      fallbackImage: matchedDest.fallbackImage,
      locationLabel: `${matchedDest.name} · ${matchedDest.stateOrCountry}`,
    }
  }

  return {
    image: region === 'international' ? MEDIA.kyoto : MEDIA.udaipur,
    fallbackImage:
      region === 'international' ? FALLBACK_BY_REGION.international : FALLBACK_BY_REGION.india,
    locationLabel: destination || (region === 'international' ? 'International' : 'India'),
  }
}

export function catalogExtras(name) {
  return PACKAGES_CATALOG.find((item) => item.name === name)
}

// Keep the website's curated order; packages added later go at the end.
function catalogOrder(name) {
  const index = PACKAGES_CATALOG.findIndex((item) => item.name === name)
  return index < 0 ? PACKAGES_CATALOG.length : index
}

/**
 * Normalize a W2 API package object into Trip Tales card & detail shape.
 * Supports documented W2 schema:
 * { package_id, title, destination, duration_days, price, description, created_at }
 */
export function normalizePackage(raw) {
  if (!raw || typeof raw !== 'object') return null

  const packageId = raw.package_id
  if (packageId === undefined || packageId === null || packageId === '') return null

  const title = String(raw.title || '').trim()
  const destination = String(raw.destination || '').trim()
  const durationDays = Number(raw.duration_days)
  const price = Number(raw.price)
  if (!title || !destination || !Number.isFinite(durationDays) || durationDays < 1) return null
  if (!Number.isFinite(price) || price <= 0) return null

  const duration =
    durationDays === 1
      ? '1 Day'
      : `${durationDays} Days / ${durationDays - 1} Nights`

  const region = inferPackageRegion(destination, title)

  const presentation = resolvePackageMedia(destination, title, region)

  const base = {
    // Documented W2 schema fields preserved directly
    package_id: packageId,
    title,
    destination,
    duration_days: durationDays,
    price,
    description: String(raw.description || '').trim(),
    created_at: String(raw.created_at || ''),

    // Normalized UI fields
    id: String(packageId),
    slug: String(packageId),
    name: title,
    countryTags: [],
    locationLabel: destination || presentation.locationLabel,
    region,
    category: region === 'international' ? 'International Journey' : 'India Journey',
    epithet: '',
    duration,
    durationDays,
    available_slots: null,
    season: raw.season || 'Year-round / Seasonal weather permitting',
    departureCities: [],
    image: presentation.image,
    fallbackImage: presentation.fallbackImage,
    gallery: [{ src: presentation.image, caption: title }],
    alt: `${title} — ${destination}`,
    is_active: true,
    featured: false,
    mealPlan: 'As per selected itinerary',
    pricingNote:
      raw.pricing_note ||
      'Per person base package tariff · Excludes 5% GST & optional activities',
    highlights: Array.isArray(raw.highlights) ? raw.highlights : [],
    itinerary: Array.isArray(raw.itinerary) ? raw.itinerary : [],
    inclusions: Array.isArray(raw.inclusions) ? raw.inclusions : [],
    exclusions: Array.isArray(raw.exclusions) ? raw.exclusions : [],
  }

  const extras = catalogExtras(title)
  if (!extras) return base

  // The database decides the name, destination, duration, price and description.
  return {
    ...base,
    ...extras,
    package_id: base.package_id,
    id: base.id,
    title,
    name: title,
    destination,
    locationLabel:
      extras.destination === destination ? extras.locationLabel : base.locationLabel,
    description: base.description,
    price,
    duration_days: durationDays,
    durationDays,
    duration,
    created_at: base.created_at,
    available_slots: null,
    is_active: true,
  }
}

function buildApiError(error, fallback) {
  const err = new Error(extractApiErrorMessage(error, fallback), { cause: error })
  err.status = error?.response?.status ?? null
  return err
}

function readCachedRawPackages() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.packagesCache)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || !Array.isArray(parsed.items)) return null
    return parsed
  } catch {
    return null
  }
}

function writeCachedRawPackages(rawList) {
  try {
    localStorage.setItem(
      STORAGE_KEYS.packagesCache,
      JSON.stringify({
        items: Array.isArray(rawList) ? rawList : [],
        cachedAt: new Date().toISOString(),
      }),
    )
  } catch {
    // Ignore storage quota errors safely
  }
}

/**
 * Return the last successfully fetched and normalized W2 package records from local cache.
 * Never invents unverified dummy packages.
 */
export function getCachedConfirmedPackages() {
  const cached = readCachedRawPackages()
  if (!cached || !Array.isArray(cached.items)) return []
  return cached.items.map(normalizePackage).filter((item) => item && item.is_active)
}

/**
 * Fetch all active packages from W2 API:
 * GET /api/packages -> { packages: [...] }
 * Does NOT fall back to dummy data on 404, HTTP errors, network failures, or empty arrays.
 */
export async function fetchPackages(params = {}) {
  try {
    const response = await apiClient.get('/api/packages', { params })
    const rawList = response.data?.data?.packages

    if (!rawList) {
      throw new Error('Unexpected response format from packages API.')
    }
    if (!Array.isArray(rawList)) {
      throw new Error('Packages API response data.packages must be an array.')
    }

    const hasFilterParams = Object.keys(params || {}).length > 0
    if (!hasFilterParams) {
      writeCachedRawPackages(rawList)
    }

    const items = rawList.map(normalizePackage).filter((item) => item && item.is_active)
    items.sort((a, b) => catalogOrder(a.name) - catalogOrder(b.name))
    return { items, mode: 'api' }
  } catch (error) {
    throw buildApiError(
      error,
      'Package availability is temporarily unavailable. You can still explore destinations and plan your trip.',
    )
  }
}

/**
 * Resilient availability checker used by Discovery, Explore, and Listing UIs.
 * Separates destination discovery from server uptime without inventing fake packages:
 * - Returns live W2 packages when reachable
 * - Falls back ONLY to the last confirmed server cache if previously stored
 * - Otherwise returns an empty confirmed list with a calm, non-blocking message
 */
export async function fetchPackagesWithAvailability(params = {}) {
  try {
    const result = await fetchPackages(params)
    return {
      items: result.items,
      mode: 'api',
      isCached: false,
      unavailable: false,
      message: '',
    }
  } catch (error) {
    const cached = getCachedConfirmedPackages()
    const isTransientOutage = !error?.status || error.status >= 500 || error.status === 404
    if (cached.length > 0 && isTransientOutage) {
      return {
        items: cached,
        mode: 'cache',
        isCached: true,
        unavailable: true,
        message:
          'Showing your last confirmed packages while live package availability refreshes. You can still explore destinations and plan your trip.',
        error,
      }
    }
    return {
      items: [],
      mode: 'unavailable',
      isCached: false,
      unavailable: true,
      message:
        error?.message && !/401|403|localhost/i.test(error.message)
          ? error.message
          : 'Package availability is temporarily unavailable. You can still explore destinations and plan your trip.',
      error,
    }
  }
}

/**
 * Fetch a single package by database id or readable slug:
 * GET /api/packages/{id} -> { package: {...} }
 * Does NOT fall back to dummy data on 404 or network errors.
 */
export async function fetchPackageById(id) {
  const cleanId = encodeURIComponent(String(id || '').trim())
  if (!cleanId) {
    const invalidErr = new Error('Package ID is required.')
    invalidErr.status = 400
    throw invalidErr
  }

  if (!/^\d+$/.test(cleanId)) {
    const { items } = await fetchPackages()
    const bySlug = items.find((pkg) => pkg.slug === String(id).trim().toLowerCase())
    if (bySlug) return { item: bySlug, mode: 'api' }
    const missing = new Error('Requested travel package was not found.')
    missing.status = 404
    throw missing
  }

  try {
    const response = await apiClient.get(`/api/packages/${cleanId}`)
    const rawPkg = response.data?.data?.package
    const normalized = normalizePackage(rawPkg)

    if (!normalized) {
      const notFoundErr = new Error('Requested travel package was not found.')
      notFoundErr.status = 404
      throw notFoundErr
    }

    return { item: normalized, mode: 'api' }
  } catch (error) {
    throw buildApiError(error, 'Unable to load package details.')
  }
}

/**
 * W2 Admin Create Package API (requires admin Token):
 * POST /api/packages { title, destination, duration_days, price, description } -> { package }
 */
export async function createPackage({ title, destination, duration_days, price, description }) {
  try {
    const response = await apiClient.post('/api/packages', {
      title: String(title || '').trim(),
      destination: String(destination || '').trim(),
      duration_days: Number(duration_days),
      price: Number(price),
      description: String(description || '').trim(),
    })
    const normalized = normalizePackage(response.data?.data?.package)
    if (!normalized) throw new Error('Package create response did not include data.package.')
    return { item: normalized, mode: 'api' }
  } catch (error) {
    throw buildApiError(error, 'Unable to create package.')
  }
}

/**
 * W2 Admin Update Package API (requires admin Token):
 * PUT /api/packages/{id} { title, destination, duration_days, price, description } -> { package }
 */
export async function updatePackage(id, { title, destination, duration_days, price, description }) {
  const cleanId = encodeURIComponent(String(id || '').trim())
  try {
    const response = await apiClient.put(`/api/packages/${cleanId}`, {
      title: String(title || '').trim(),
      destination: String(destination || '').trim(),
      duration_days: Number(duration_days),
      price: Number(price),
      description: String(description || '').trim(),
    })
    const normalized = normalizePackage(response.data?.data?.package)
    if (!normalized) throw new Error('Package update response did not include data.package.')
    return { item: normalized, mode: 'api' }
  } catch (error) {
    throw buildApiError(error, 'Unable to update package.')
  }
}

/**
 * W2 Admin Delete Package API (requires admin Token):
 * DELETE /api/packages/{id}
 */
export async function deletePackage(id) {
  const cleanId = encodeURIComponent(String(id || '').trim())
  try {
    await apiClient.delete(`/api/packages/${cleanId}`)
    return { deletedId: String(id), mode: 'api' }
  } catch (error) {
    throw buildApiError(error, 'Unable to delete package.')
  }
}

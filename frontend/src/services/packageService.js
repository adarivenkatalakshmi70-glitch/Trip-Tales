import { PACKAGES_CATALOG } from '../data/packagesCatalog'
import { FALLBACK_BY_REGION } from '../data/mediaAssets'
import { apiClient, toApiError } from './apiClient'

// Used for packages that an admin adds, which have no photos or itinerary.
const PLAIN_EXTRAS = {
  region: 'india',
  category: 'Curated Journey',
  epithet: '',
  season: 'All year',
  departureCities: [],
  image: FALLBACK_BY_REGION.india,
  fallbackImage: FALLBACK_BY_REGION.india,
  gallery: [],
  featured: false,
  mealPlan: '',
  pricingNote: 'Per person',
  highlights: [],
  itinerary: [],
  inclusions: [],
  exclusions: [],
}

export function catalogExtras(name) {
  return PACKAGES_CATALOG.find((item) => item.name === name)
}

/**
 * The database decides which packages exist and their name, destination,
 * duration, price and description. The built-in catalog only adds photos and
 * itinerary to packages with the same name.
 */
function normalizePackage(pkg) {
  const extras = catalogExtras(pkg.title)
  const days = pkg.duration_days
  return {
    ...PLAIN_EXTRAS,
    alt: pkg.title,
    ...extras,
    id: String(pkg.package_id),
    slug: extras?.slug || String(pkg.package_id),
    name: pkg.title,
    destination: pkg.destination,
    locationLabel:
      extras && extras.destination === pkg.destination ? extras.locationLabel : pkg.destination,
    description: pkg.description,
    price: pkg.price,
    durationDays: days,
    duration: `${days} ${days === 1 ? 'Day' : 'Days'} / ${days - 1} ${days === 2 ? 'Night' : 'Nights'}`,
  }
}

// Keep the website's curated order; packages added later go at the end.
function catalogOrder(name) {
  const index = PACKAGES_CATALOG.findIndex((item) => item.name === name)
  return index < 0 ? PACKAGES_CATALOG.length : index
}

export async function fetchPackages() {
  try {
    const response = await apiClient.get('/packages')
    const items = response.data.data.packages.map(normalizePackage)
    items.sort((a, b) => catalogOrder(a.name) - catalogOrder(b.name))
    return { items }
  } catch (error) {
    throw toApiError(error, 'Unable to load packages right now.')
  }
}

/** Find one package by its database id or its readable slug. */
export async function fetchPackageById(idOrSlug) {
  const key = String(idOrSlug || '').trim().toLowerCase()
  if (/^\d+$/.test(key)) {
    try {
      const response = await apiClient.get(`/packages/${key}`)
      return { item: normalizePackage(response.data.data.package) }
    } catch (error) {
      throw toApiError(error, 'Unable to load this package.')
    }
  }
  const { items } = await fetchPackages()
  const item = items.find((pkg) => pkg.slug === key)
  if (!item) throw new Error('The requested journey package could not be found.')
  return { item }
}

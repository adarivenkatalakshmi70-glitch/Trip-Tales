import { ATTRACTIONS_CATALOG } from '../data/attractionsCatalog'
import { DESTINATION_GATEWAY_COORDS, haversineDistanceKm } from '../data/attractionCoordinates'
import { DESTINATIONS_CATALOG } from '../data/destinationsCatalog'
import {
  PARENT_CHILDREN_MAP,
  PARENT_DESTINATION_MAP,
  SUB_LOCATIONS_CATALOG,
} from '../data/subLocationsCatalog'

const LEGACY_DESTINATION_ALIASES = {
  'andaman-islands': 'andaman',
  'guwahati-kaziranga': 'kaziranga',
  'arunachal-tawang': 'tawang',
  'andhra-araku': 'vizag',
}

/**
 * Genuine spelling/official-name variants ONLY for the exact same destination.
 * Never lists sub-locations or cities under a parent destination (e.g. Srinagar is NOT an alias
 * of Kashmir; Jaipur/Jaisalmer are NOT aliases of Rajasthan; Munnar/Alleppey/Coorg are NOT aliases of Kerala).
 */
const STRICT_DESTINATION_ALIASES = {
  udaipur: ['udaipur'],
  jaipur: ['jaipur'],
  jaisalmer: ['jaisalmer'],
  jodhpur: ['jodhpur'],
  rajasthan: ['rajasthan'],
  kashmir: ['kashmir', 'kashmir valley', 'jammu and kashmir', 'jammu kashmir'],
  srinagar: ['srinagar'],
  gulmarg: ['gulmarg'],
  pahalgam: ['pahalgam'],
  sonamarg: ['sonamarg'],
  kochi: ['kochi', 'fort kochi', 'cochin'],
  manali: ['manali'],
  shimla: ['shimla'],
  ladakh: ['ladakh'],
  nainital: ['nainital'],
  mussoorie: ['mussoorie'],
  rishikesh: ['rishikesh'],
  dharamshala: ['dharamshala', 'dharamsala'],
  goa: ['goa'],
  mumbai: ['mumbai', 'bombay'],
  lonavala: ['lonavala'],
  kerala: ['kerala'],
  munnar: ['munnar'],
  alleppey: ['alleppey', 'alappuzha'],
  wayanad: ['wayanad'],
  ooty: ['ooty', 'udhagamandalam'],
  kodaikanal: ['kodaikanal'],
  coorg: ['coorg', 'kodagu', 'madikeri'],
  gokarna: ['gokarna'],
  hampi: ['hampi'],
  hyderabad: ['hyderabad'],
  vizag: ['vizag', 'visakhapatnam'],
  darjeeling: ['darjeeling'],
  sikkim: ['sikkim'],
  kolkata: ['kolkata', 'calcutta'],
  dooars: ['dooars'],
  sundarbans: ['sundarbans', 'sundarban'],
  digha: ['digha'],
  puri: ['puri'],
  meghalaya: ['meghalaya'],
  shillong: ['shillong'],
  kaziranga: ['kaziranga'],
  tawang: ['tawang'],
  andaman: ['andaman', 'andaman islands', 'andaman and nicobar'],
  lakshadweep: ['lakshadweep'],
  'sikkim-darjeeling': ['sikkim and darjeeling', 'darjeeling and sikkim', 'sikkim darjeeling'],
  'jaipur-jaisalmer': ['jaipur and jaisalmer', 'jaipur jaisalmer'],
  'himachal-spiti': ['himachal and spiti', 'himachal and spiti valley', 'himachal pradesh'],
  uttarakhand: ['uttarakhand'],
  varanasi: ['varanasi', 'kashi', 'banaras'],
  lucknow: ['lucknow'],
  delhi: ['delhi', 'new delhi'],
  pune: ['pune'],
  bengaluru: ['bengaluru', 'bangalore'],
  mysuru: ['mysuru', 'mysore'],
  chennai: ['chennai'],
  amritsar: ['amritsar'],
  'gujarat-kutch': ['gujarat and kutch', 'gujarat', 'kutch', 'rann of kutch'],
  'madhya-pradesh': ['madhya pradesh'],
  'odisha-konark': ['odisha and konark', 'odisha'],
  'bihar-bodhgaya': ['bodh gaya', 'bodhgaya', 'bihar'],
  'jharkhand-ranchi': ['jharkhand', 'ranchi'],
  'chhattisgarh-bastar': ['chhattisgarh', 'bastar'],
  'nagaland-kohima': ['nagaland', 'kohima'],
  'manipur-loktak': ['manipur', 'imphal'],
  'mizoram-aizawl': ['mizoram', 'aizawl'],
  'tripura-unakoti': ['tripura', 'agartala'],
  'haryana-kurukshetra': ['haryana', 'kurukshetra'],
  chandigarh: ['chandigarh'],
  puducherry: ['puducherry', 'pondicherry'],
  'daman-diu': ['daman and diu', 'diu'],
  japan: ['japan'],
  switzerland: ['switzerland'],
  'france-italy': ['france and italy', 'france italy'],
  'greece-spain': ['greece and spain', 'greece spain'],
  'central-europe': ['central europe'],
  'united-kingdom': ['united kingdom', 'uk', 'great britain'],
  dubai: ['dubai', 'dubai and abu dhabi', 'uae'],
  'singapore-malaysia': ['singapore and malaysia', 'singapore malaysia'],
  vietnam: ['vietnam'],
  bali: ['bali', 'bali indonesia'],
  thailand: ['thailand'],
}

function normalizePhrase(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function getDestinationMatchTerms(destination) {
  if (!destination) return []
  const baseName = normalizePhrase(destination.name)
  const slugTerms = STRICT_DESTINATION_ALIASES[destination.slug] || []
  return Array.from(new Set([baseName, ...slugTerms.map(normalizePhrase)])).filter(Boolean)
}

/**
 * Strict exact destination-to-package check against real W2 API packages.
 * Only checks the package's normalized `destination` against exact spelling variants of the same destination.
 * Never infers package availability via fuzzy/substring matching or parent-child inheritance.
 */
export function doesPackageMatchDestination(pkg, destination) {
  if (!pkg || !destination) return false
  if (pkg.region && destination.region && pkg.region !== destination.region) {
    return false
  }

  const pkgDest = normalizePhrase(pkg.destination)
  if (!pkgDest) return false

  const terms = getDestinationMatchTerms(destination)
  return terms.includes(pkgDest)
}

export function matchPackagesForDestination(destination, packages = []) {
  if (!destination || !Array.isArray(packages) || packages.length === 0) return []
  return packages.filter((pkg) => doesPackageMatchDestination(pkg, destination))
}

export function findDestinationForPackage(pkg) {
  if (!pkg) return null
  const allEntries = [...DESTINATIONS_CATALOG, ...SUB_LOCATIONS_CATALOG]
  const regionDests = allEntries.filter((d) => !pkg.region || d.region === pkg.region)

  const pkgDest = normalizePhrase(pkg.destination)
  const exact = regionDests.find((d) => normalizePhrase(d.name) === pkgDest)
  if (exact) return exact

  return regionDests.find((d) => doesPackageMatchDestination(pkg, d)) || null
}

function findRawDestinationBySlug(slug) {
  if (!slug) return null
  const normalized = String(slug).trim().toLowerCase()
  const resolved = LEGACY_DESTINATION_ALIASES[normalized] || normalized
  return (
    DESTINATIONS_CATALOG.find((d) => d.slug === resolved || d.id === resolved) ||
    SUB_LOCATIONS_CATALOG.find((d) => d.slug === resolved || d.id === resolved) ||
    null
  )
}

/**
 * Resolve any destination or sub-location slug with explicit parent/child hierarchy context.
 */
export function getDestinationBySlug(slug) {
  const raw = findRawDestinationBySlug(slug)
  if (!raw) return null

  const parentSlug = raw.parentSlug || PARENT_DESTINATION_MAP[raw.slug] || null
  const parentRaw = parentSlug ? findRawDestinationBySlug(parentSlug) : null

  return {
    ...raw,
    parentSlug,
    parentName: raw.parentName || parentRaw?.name || null,
    isSubLocation: Boolean(raw.isSubLocation || parentSlug),
  }
}

export function getChildSubLocations(parentSlug) {
  if (!parentSlug) return []
  const normalized = String(parentSlug).trim().toLowerCase()
  const childSlugs = PARENT_CHILDREN_MAP[normalized] || []
  return childSlugs.map((childSlug) => getDestinationBySlug(childSlug)).filter(Boolean)
}

/**
 * Pure query & filtering helpers across static destinations/attractions.
 * Note: Returns DESTINATIONS_CATALOG (preserving the 40 featured India destinations cleanly).
 */
export function getDestinations({ query = '', region = 'all', interest = 'All' } = {}) {
  const needle = query.trim().toLowerCase()

  return DESTINATIONS_CATALOG.filter((dest) => {
    if (region !== 'all' && dest.region !== region) return false
    if (interest && interest !== 'All' && !dest.travelInterests.includes(interest)) return false

    if (needle) {
      const childNames = (PARENT_CHILDREN_MAP[dest.slug] || [])
        .map((c) => findRawDestinationBySlug(c)?.name || c)
        .join(' ')
      const haystack = [
        dest.name,
        dest.stateOrCountry,
        dest.featuredGroupLabel || '',
        dest.epithet,
        dest.summary,
        dest.bestSeason,
        childNames,
        ...dest.travelInterests,
        ...dest.highlights,
      ]
        .join(' ')
        .toLowerCase()

      if (!haystack.includes(needle)) return false
    }

    return true
  })
}

export function getAttractions({
  query = '',
  region = 'all',
  interest = 'All',
  destinationSlug = 'all',
} = {}) {
  const needle = query.trim().toLowerCase()
  const resolvedSlug =
    destinationSlug && destinationSlug !== 'all'
      ? LEGACY_DESTINATION_ALIASES[destinationSlug.toLowerCase()] || destinationSlug
      : destinationSlug

  const targetDest = resolvedSlug && resolvedSlug !== 'all' ? findRawDestinationBySlug(resolvedSlug) : null

  return ATTRACTIONS_CATALOG.filter((attr) => {
    if (region !== 'all' && attr.region !== region) return false

    if (resolvedSlug && resolvedSlug !== 'all') {
      if (targetDest?.isSubLocation && Array.isArray(targetDest.linkedAttractions)) {
        const linked = targetDest.linkedAttractions
        const inLinked = linked.includes(attr.slug)
        const directMatch = attr.destinationSlug === resolvedSlug
        if (!inLinked && !directMatch) return false
      } else if (attr.destinationSlug !== resolvedSlug) {
        return false
      }
    }

    if (interest && interest !== 'All' && attr.interest !== interest) return false

    if (needle) {
      const haystack = [
        attr.name,
        attr.destinationName,
        attr.category,
        attr.interest,
        attr.shortSummary,
        attr.description,
        ...attr.highlights,
      ]
        .join(' ')
        .toLowerCase()

      if (!haystack.includes(needle)) return false
    }

    return true
  })
}

export function getAttractionBySlug(slug) {
  if (!slug) return null
  const normalized = String(slug).trim().toLowerCase()
  return ATTRACTIONS_CATALOG.find((a) => a.slug === normalized || a.id === normalized) || null
}

/**
 * Derive geographically nearby destinations strictly inside the SAME region (india vs international).
 */
export function getNearbyDestinations(destination, limit = 4) {
  if (!destination) return []
  const originSlug = destination.parentSlug || destination.slug
  const origin = DESTINATION_GATEWAY_COORDS[destination.slug] || DESTINATION_GATEWAY_COORDS[originSlug]

  if (!origin) {
    return DESTINATIONS_CATALOG.filter(
      (d) => d.slug !== destination.slug && d.region === destination.region,
    ).slice(0, limit)
  }

  return DESTINATIONS_CATALOG.filter(
    (d) =>
      d.slug !== destination.slug &&
      d.slug !== destination.parentSlug &&
      d.region === destination.region,
  )
    .map((candidate) => {
      const coord = DESTINATION_GATEWAY_COORDS[candidate.slug]
      const distKm = coord ? haversineDistanceKm(origin, coord) : 9999
      return {
        ...candidate,
        approxDistanceKm: distKm ? Math.round(distKm * 1.15) : null,
      }
    })
    .sort((a, b) => (a.approxDistanceKm ?? 9999) - (b.approxDistanceKm ?? 9999))
    .slice(0, limit)
}

/**
 * Instant autocomplete search across curated destinations, explicit sub-locations,
 * attractions, and confirmed live/cached W2 backend packages — strictly scoped to active region.
 */
export function searchTravelAutocomplete(query, { region = 'all', livePackages = [] } = {}) {
  const needle = String(query || '').trim().toLowerCase()

  const regionPkgs = Array.isArray(livePackages)
    ? livePackages.filter((p) => region === 'all' || p.region === region)
    : []

  const allPlacesRaw = [...DESTINATIONS_CATALOG, ...SUB_LOCATIONS_CATALOG]
  const seenSlugs = new Set()
  const uniquePlaces = allPlacesRaw.filter((d) => {
    if (seenSlugs.has(d.slug)) return false
    seenSlugs.add(d.slug)
    return region === 'all' || d.region === region
  })

  const enrichedPlaces = uniquePlaces.map((rawPlace) => {
    const parentSlug = rawPlace.parentSlug || PARENT_DESTINATION_MAP[rawPlace.slug] || null
    const parentObj = parentSlug ? findRawDestinationBySlug(parentSlug) : null
    const hasDedicatedPackage = matchPackagesForDestination(rawPlace, regionPkgs).length > 0
    const parentHasPackage = parentObj
      ? matchPackagesForDestination(parentObj, regionPkgs).length > 0
      : false

    return {
      ...rawPlace,
      parentSlug,
      parentName: rawPlace.parentName || parentObj?.name || null,
      isSubLocation: Boolean(rawPlace.isSubLocation || parentSlug),
      hasDedicatedPackage,
      parentHasPackage,
    }
  })

  const regionAttrs = ATTRACTIONS_CATALOG.filter(
    (a) => region === 'all' || a.region === region,
  )

  if (needle.length < 1) {
    const withPackages = enrichedPlaces.filter((d) => d.hasDedicatedPackage)
    const fallbackStarters =
      region === 'international'
        ? enrichedPlaces.slice(0, 5)
        : [
            enrichedPlaces.find((d) => d.slug === 'kashmir'),
            enrichedPlaces.find((d) => d.slug === 'hyderabad'),
            enrichedPlaces.find((d) => d.slug === 'goa'),
            enrichedPlaces.find((d) => d.slug === 'kerala'),
            enrichedPlaces.find((d) => d.slug === 'rajasthan'),
            enrichedPlaces.find((d) => d.slug === 'kolkata'),
          ].filter(Boolean)

    const starters =
      withPackages.length >= 3 ? withPackages.slice(0, 6) : fallbackStarters.slice(0, 6)

    return {
      destinations: starters,
      attractions: [],
      packages: regionPkgs.slice(0, 3),
    }
  }

  const packages = regionPkgs
    .filter((p) =>
      `${p.title || p.name} ${p.destination} ${p.locationLabel || ''} ${p.description || ''}`
        .toLowerCase()
        .includes(needle),
    )
    .slice(0, 4)

  const destinations = enrichedPlaces
    .filter((d) => {
      const aliases = (STRICT_DESTINATION_ALIASES[d.slug] || []).join(' ')
      const parentText = d.parentName || ''
      return `${d.name} ${d.stateOrCountry} ${aliases} ${parentText} ${d.featuredGroupLabel || ''} ${d.epithet}`
        .toLowerCase()
        .includes(needle)
    })
    .sort((a, b) => {
      const aNameStart = a.name.toLowerCase().startsWith(needle) ? 3 : a.name.toLowerCase().includes(needle) ? 2 : 0
      const bNameStart = b.name.toLowerCase().startsWith(needle) ? 3 : b.name.toLowerCase().includes(needle) ? 2 : 0
      if (bNameStart !== aNameStart) return bNameStart - aNameStart
      const pkgDiff = Number(b.hasDedicatedPackage) - Number(a.hasDedicatedPackage)
      if (pkgDiff !== 0) return pkgDiff
      return Number(Boolean(b.isFeaturedIndia)) - Number(Boolean(a.isFeaturedIndia))
    })
    .slice(0, 6)

  const attractions = regionAttrs
    .filter((a) => `${a.name} ${a.destinationName} ${a.category}`.toLowerCase().includes(needle))
    .slice(0, 4)

  return { destinations, attractions, packages }
}

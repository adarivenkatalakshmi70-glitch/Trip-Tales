import { ATTRACTIONS_CATALOG } from '../data/attractionsCatalog'
import {
  ATTRACTION_COORDS,
  DESTINATION_GATEWAY_COORDS,
  estimateStopTransit,
} from '../data/attractionCoordinates'
import { DESTINATIONS_CATALOG } from '../data/destinationsCatalog'
import { FALLBACK_BY_REGION, MEDIA } from '../data/mediaAssets'
import {
  SUB_LOCATION_COORDS,
  SUB_LOCATIONS_CATALOG,
} from '../data/subLocationsCatalog'
import { apiClient, extractApiErrorMessage, isBackendUnavailable, STORAGE_KEYS } from './apiClient'

const ALL_PLANNER_DESTINATIONS = [...DESTINATIONS_CATALOG, ...SUB_LOCATIONS_CATALOG]
const ALL_GATEWAY_COORDS = { ...DESTINATION_GATEWAY_COORDS, ...SUB_LOCATION_COORDS }

export const BUDGET_TIERS = [
  {
    id: 'value',
    label: 'Value Explorer',
    subtitle: 'Clean guesthouses, shared transfers & local cafés',
    dailyStayInr: { india: 3200, international: 8500 },
    dailyTransportInr: { india: 1100, international: 2400 },
    dailyMealInr: { india: 950, international: 2600 },
    activityMultiplier: 0.85,
  },
  {
    id: 'comfort',
    label: 'Balanced Heritage',
    subtitle: 'Boutique 3–4★ stays, private day cab & guided walks',
    dailyStayInr: { india: 6400, international: 15500 },
    dailyTransportInr: { india: 2100, international: 4200 },
    dailyMealInr: { india: 1650, international: 4100 },
    activityMultiplier: 1.0,
  },
  {
    id: 'luxury',
    label: 'Boutique Luxury',
    subtitle: 'Heritage palaces/resorts, dedicated chauffeured vehicle & curator guides',
    dailyStayInr: { india: 14500, international: 29500 },
    dailyTransportInr: { india: 3800, international: 7800 },
    dailyMealInr: { india: 2900, international: 6800 },
    activityMultiplier: 1.3,
  },
]

export const PACE_OPTIONS = [
  { id: 'relaxed', label: 'Unhurried (2 stops/day)', stopsPerFullDay: 2 },
  { id: 'balanced', label: 'Balanced (3 stops/day)', stopsPerFullDay: 3 },
  { id: 'discovery', label: 'Full Discovery (3–4 stops/day)', stopsPerFullDay: 4 },
]

function readSavedTripsLocal() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.tripsDb)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeSavedTripsLocal(list) {
  try {
    localStorage.setItem(STORAGE_KEYS.tripsDb, JSON.stringify(list))
  } catch {
    // Ignore storage quota issues safely
  }
}

function offsetCoord(base, dLat, dLng) {
  return {
    lat: Number((base.lat + dLat).toFixed(4)),
    lng: Number((base.lng + dLng).toFixed(4)),
  }
}

function makeCatalogStop(attr, slot, destination, multiplier, isIndia) {
  const coord = ATTRACTION_COORDS[attr.slug] ||
    DESTINATION_GATEWAY_COORDS[destination.slug] || { lat: 24.5854, lng: 73.6835 }
  const baseTicket = isIndia ? 850 : 3200
  const estimatedCostInr = Math.round((baseTicket * multiplier) / 50) * 50

  return {
    id: `stop-${attr.slug}-${Math.random().toString(36).slice(2, 7)}`,
    attractionSlug: attr.slug,
    title: attr.name,
    areaLabel: coord.areaLabel || destination.name,
    slot,
    interest: attr.interest,
    category: attr.category,
    description: attr.shortSummary,
    visitDuration: attr.visitDuration,
    bestTimeOfDay: attr.bestTimeOfDay,
    estimatedCostInr,
    image: attr.image,
    fallbackImage: attr.fallbackImage,
    coordinates: { lat: coord.lat, lng: coord.lng },
    isCatalogAttraction: true,
  }
}

/**
 * Curated supplemental day experiences built transparently from destination metadata
 * so multi-day (2–10 day) routes feel realistic without inventing fake catalog items.
 */
function buildSupplementalStopPool(destination, gateway, multiplier) {
  const isIndia = destination.region === 'india'
  const basePhoto = destination.gallery?.[1]?.src || destination.heroImage || MEDIA.udaipur
  const altPhoto = destination.gallery?.[2]?.src || destination.heroImage || MEDIA.jaipur

  const rawPool = [
    {
      key: 'craft-walk',
      title: `${destination.name} Artisanal Craft & Old Quarter Walk`,
      areaLabel: `Historic Quarter, ${destination.name}`,
      slot: 'Morning',
      interest: 'Culinary & Craft',
      category: 'Neighbourhood Walk',
      description: `Guided two-hour walk through historic guild alleys, neighbourhood bakeries, and craft studios shaped by ${destination.stateOrCountry}.`,
      visitDuration: '2 to 2.5 hours',
      bestTimeOfDay: '8:30 AM – 11:00 AM',
      estimatedCostInr: Math.round(((isIndia ? 650 : 2100) * multiplier) / 50) * 50,
      image: basePhoto,
      coordinates: offsetCoord(gateway, 0.018, -0.022),
    },
    {
      key: 'culinary-evening',
      title: `Regional Kitchen Tasting & Evening Bazaar`,
      areaLabel: `Old Town Promenade, ${destination.name}`,
      slot: 'Evening',
      interest: 'Culinary & Craft',
      category: 'Local Culinary Stop',
      description: `Sample seasonal regional specialities and traditional tea/coffee spots away from highway tourist strips.`,
      visitDuration: '2 hours',
      bestTimeOfDay: '6:00 PM – 8:30 PM',
      estimatedCostInr: Math.round(((isIndia ? 900 : 2800) * multiplier) / 50) * 50,
      image: altPhoto,
      coordinates: offsetCoord(gateway, -0.014, 0.019),
    },
    {
      key: 'sunrise-viewpoint',
      title: `Quiet Dawn Overlook & Morning Tea Stop`,
      areaLabel: `${destination.name} Scenic Outskirts`,
      slot: 'Morning',
      interest: destination.travelInterests[0] || 'Heritage & Culture',
      category: 'Scenic Panorama',
      description: `Early-morning vantage point timed for soft golden light ahead of midday coach traffic. Seasonal weather notes: ${destination.climateNotes}`,
      visitDuration: '1.5 to 2 hours',
      bestTimeOfDay: '6:30 AM – 8:30 AM',
      estimatedCostInr: Math.round(((isIndia ? 400 : 1400) * multiplier) / 50) * 50,
      image: destination.heroImage,
      coordinates: offsetCoord(gateway, 0.036, 0.028),
    },
    {
      key: 'museum-archive',
      title: `${destination.name} Civic Museum & Architectural Walk`,
      areaLabel: `Cultural District, ${destination.name}`,
      slot: 'Afternoon',
      interest: 'City & Architecture',
      category: 'Museum & Archive',
      description: `Cool indoor afternoon circuit covering local textile history, civic architecture, and curated archival galleries.`,
      visitDuration: '2 hours',
      bestTimeOfDay: '1:30 PM – 4:00 PM',
      estimatedCostInr: Math.round(((isIndia ? 500 : 2200) * multiplier) / 50) * 50,
      image: basePhoto,
      coordinates: offsetCoord(gateway, -0.024, -0.015),
    },
    {
      key: 'highlights-excursion',
      title: `Full-Afternoon Loop: ${destination.name} Hinterlands`,
      areaLabel: `Surrounding Valley / Coast`,
      slot: 'Afternoon',
      interest: destination.travelInterests[1] || 'Mountains & Treks',
      category: 'Regional Excursion',
      description:
        destination.highlights[2] ||
        destination.highlights[0] ||
        `Half-day scenic countryside detour outside central ${destination.name}.`,
      visitDuration: '3.5 hours',
      bestTimeOfDay: '1:00 PM – 5:00 PM',
      estimatedCostInr: Math.round(((isIndia ? 1400 : 3900) * multiplier) / 50) * 50,
      image: altPhoto,
      coordinates: offsetCoord(gateway, 0.052, -0.041),
    },
    {
      key: 'slow-wellness',
      title: `Botanical Gardens, Waterfront Bench & Slow Reading Hour`,
      areaLabel: `${destination.name} Quiet Zone`,
      slot: 'Afternoon',
      interest: 'Spiritual & Wellness',
      category: 'Unhurried Pause',
      description: `Intentional unhurried pause in calm greenery to avoid itinerary fatigue, with nearby artisan bookshop and tea house stops.`,
      visitDuration: '2 hours',
      bestTimeOfDay: '3:30 PM – 5:30 PM',
      estimatedCostInr: Math.round(((isIndia ? 350 : 1200) * multiplier) / 50) * 50,
      image: destination.heroImage,
      coordinates: offsetCoord(gateway, -0.009, 0.031),
    },
    {
      key: 'highlight-feature',
      title: `Signature Focus: ${destination.highlights[0]?.split('(')[0]?.trim() || destination.name}`,
      areaLabel: `Core Precinct, ${destination.name}`,
      slot: 'Morning',
      interest: destination.travelInterests[0] || 'Heritage & Culture',
      category: 'Curated Focus',
      description: destination.highlights[0] || destination.description,
      visitDuration: '2.5 to 3 hours',
      bestTimeOfDay: '8:00 AM – 11:30 AM',
      estimatedCostInr: Math.round(((isIndia ? 950 : 3100) * multiplier) / 50) * 50,
      image: basePhoto,
      coordinates: offsetCoord(gateway, 0.021, 0.011),
    },
  ]

  return rawPool.map((item) => ({
    ...item,
    id: `stop-${item.key}-${Math.random().toString(36).slice(2, 7)}`,
    attractionSlug: null,
    fallbackImage: destination.fallbackImage,
    isCatalogAttraction: false,
  }))
}

function attachTransitBetweenStops(days, terrain) {
  let globalIndex = 1
  return days.map((day) => {
    const stopsWithTransit = day.stops.map((stop, idx) => {
      const nextStop = day.stops[idx + 1]
      const transitToNext = nextStop
        ? estimateStopTransit(stop.coordinates, nextStop.coordinates, terrain)
        : null

      const numberedStop = {
        ...stop,
        markerNumber: globalIndex,
        transitToNext,
      }
      globalIndex += 1
      return numberedStop
    })

    const estimatedDayActivitiesInr = stopsWithTransit.reduce(
      (sum, item) => sum + (Number(item.estimatedCostInr) || 0),
      0,
    )

    return {
      ...day,
      stops: stopsWithTransit,
      estimatedDayActivitiesInr,
    }
  })
}

export function computeTripBudgetBreakdown(trip) {
  const destination = ALL_PLANNER_DESTINATIONS.find((d) => d.slug === trip.destinationSlug)
  const isIndia = trip.region ? trip.region === 'india' : destination ? destination.region === 'india' : true
  const regionKey = isIndia ? 'india' : 'international'
  const tier = BUDGET_TIERS.find((b) => b.id === trip.budgetTier) || BUDGET_TIERS[1]
  const nights = Math.max(1, trip.durationDays - 1)

  const stayPerPerson = tier.dailyStayInr[regionKey] * nights
  const transportPerPerson = tier.dailyTransportInr[regionKey] * trip.durationDays
  const mealsPerPerson = tier.dailyMealInr[regionKey] * trip.durationDays
  const activitiesPerPerson = trip.days.reduce(
    (sum, d) => sum + d.stops.reduce((s, stop) => s + (Number(stop.estimatedCostInr) || 0), 0),
    0,
  )

  const indicativeTotalPerPerson =
    stayPerPerson + transportPerPerson + mealsPerPerson + activitiesPerPerson

  return {
    currency: 'INR',
    stayPerPerson,
    transportPerPerson,
    mealsPerPerson,
    activitiesPerPerson,
    indicativeTotalPerPerson,
    indicativeGroupTotal: indicativeTotalPerPerson * trip.travelers,
  }
}

const EXTRA_CITY_COORDS = {
  ziro: { lat: 27.5449, lng: 93.8196, state: 'Arunachal Pradesh, India' },
  lonavala: { lat: 18.7557, lng: 73.4091, state: 'Maharashtra, India' },
  mahabaleshwar: { lat: 17.9307, lng: 73.6477, state: 'Maharashtra, India' },
  coorg: { lat: 12.3375, lng: 75.8069, state: 'Karnataka, India' },
  chikmagalur: { lat: 13.3161, lng: 75.772, state: 'Karnataka, India' },
  kodaikanal: { lat: 10.2381, lng: 77.4892, state: 'Tamil Nadu, India' },
  kanyakumari: { lat: 8.0883, lng: 77.5385, state: 'Tamil Nadu, India' },
  madurai: { lat: 9.9252, lng: 78.1198, state: 'Tamil Nadu, India' },
  mount: { lat: 24.5926, lng: 72.7156, state: 'Rajasthan, India' },
  pushkar: { lat: 26.4899, lng: 74.5511, state: 'Rajasthan, India' },
  nainital: { lat: 29.3919, lng: 79.4542, state: 'Uttarakhand, India' },
  mussoorie: { lat: 30.4598, lng: 78.0644, state: 'Uttarakhand, India' },
  auli: { lat: 30.528, lng: 79.566, state: 'Uttarakhand, India' },
  kasol: { lat: 32.01, lng: 77.315, state: 'Himachal Pradesh, India' },
  dharamshala: { lat: 32.219, lng: 76.3234, state: 'Himachal Pradesh, India' },
  dalhousie: { lat: 32.5387, lng: 75.971, state: 'Himachal Pradesh, India' },
  mahabalipuram: { lat: 12.6208, lng: 80.1945, state: 'Tamil Nadu, India' },
  hampi: { lat: 15.335, lng: 76.46, state: 'Karnataka, India' },
  indore: { lat: 22.7196, lng: 75.8577, state: 'Madhya Pradesh, India' },
  bhopal: { lat: 23.2599, lng: 77.4126, state: 'Madhya Pradesh, India' },
  puri: { lat: 19.8135, lng: 85.8312, state: 'Odisha, India' },
  shantiniketan: { lat: 23.6795, lng: 87.6845, state: 'West Bengal, India' },
  kalimpong: { lat: 27.0594, lng: 88.4695, state: 'West Bengal, India' },
  digha: { lat: 21.6266, lng: 87.5074, state: 'West Bengal, India' },
  sundarbans: { lat: 21.9497, lng: 89.1833, state: 'West Bengal, India' },
}

export function resolvePlannerDestination(input) {
  const customQuery = String(input.customDestination || '').trim()
  if (customQuery) {
    const q = customQuery.toLowerCase()
    const matchedDest = ALL_PLANNER_DESTINATIONS.find(
      (d) =>
        d.slug.toLowerCase() === q ||
        d.name.toLowerCase() === q ||
        d.name.toLowerCase().includes(q) ||
        d.stateOrCountry.toLowerCase().includes(q),
    )
    if (matchedDest) return { destination: matchedDest, isCustom: false }

    const coordMatchKey = Object.keys(EXTRA_CITY_COORDS).find((k) => q.includes(k))
    const coordInfo = coordMatchKey ? EXTRA_CITY_COORDS[coordMatchKey] : null
    const region = input.customRegion === 'international' ? 'international' : 'india'
    const fallbackImg = FALLBACK_BY_REGION[region] || MEDIA.udaipur

    return {
      isCustom: true,
      destination: {
        slug: `custom-${q.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'spot'}`,
        name: customQuery,
        stateOrCountry: coordInfo?.state || (region === 'india' ? 'India · Custom Destination' : 'International · Custom Destination'),
        region,
        travelInterests:
          Array.isArray(input.interests) && input.interests.length > 0
            ? input.interests
            : ['Heritage & Culture', 'Culinary & Craft', 'Mountains & Treks'],
        epithet: `Custom route tailored around ${customQuery}`,
        description: `Bespoke local day plan anchored around ${customQuery} with balanced morning, afternoon, and culinary evening stops.`,
        bestSeason: 'October to April (check local regional monsoons)',
        climateNotes: 'Verify seasonal local road access & weather advisories ahead of departure.',
        idealDuration: `${input.durationDays || 4} Days`,
        departureHubs: ['Kolkata', 'New Delhi', 'Mumbai', 'Bengaluru', 'Hyderabad'],
        heroImage: fallbackImg,
        fallbackImage: fallbackImg,
        gallery: [
          { src: fallbackImg, caption: `${customQuery} travel atmosphere` },
          { src: MEDIA.jaipur, caption: 'Regional heritage walk' },
          { src: MEDIA.kerala, caption: 'Evening landscape unwind' },
        ],
        highlights: [
          `Early-morning landmark orientation around central ${customQuery}`,
          `Local artisan quarter, heritage lanes & regional culinary trail`,
          `Unhurried afternoon scenic loop around ${customQuery} outskirts`,
        ],
      },
      customGateway: {
        lat: coordInfo?.lat ?? 22.5726,
        lng: coordInfo?.lng ?? 78.9629,
        hubLabel: `${customQuery} Central Hub`,
        terrain: 'urban',
      },
    }
  }

  const catalogDest =
    ALL_PLANNER_DESTINATIONS.find((d) => d.slug === input.destinationSlug) || DESTINATIONS_CATALOG[0]
  return { destination: catalogDest, isCustom: false }
}

/**
 * Deterministic Trip Planner generator backed cleanly by curated destination, sub-location & attraction catalogs
 * plus flexible support for custom user-entered destinations.
 */
export function buildSimulatedItinerary(input) {
  const { destination, customGateway } = resolvePlannerDestination(input)
  const gateway =
    customGateway ||
    ALL_GATEWAY_COORDS[destination.slug] || {
      lat: 24.5854,
      lng: 73.6835,
      hubLabel: `${destination.name} Hub`,
      terrain: 'urban',
    }

  const isIndia = destination.region === 'india'
  const durationDays = Math.min(10, Math.max(2, Number(input.durationDays) || 4))
  const travelers = Math.min(12, Math.max(1, Number(input.travelers) || 2))
  const selectedInterests =
    Array.isArray(input.interests) && input.interests.length > 0
      ? input.interests
      : destination.travelInterests
  const tier = BUDGET_TIERS.find((b) => b.id === input.budgetTier) || BUDGET_TIERS[1]
  const paceObj = PACE_OPTIONS.find((p) => p.id === input.pace) || PACE_OPTIONS[1]
  const multiplier = tier.activityMultiplier

  // Prioritize destination or linked sub-location catalog attractions scored by selected interests
  const linkedSet = new Set(destination.linkedAttractions || [])
  const destAttractions = ATTRACTIONS_CATALOG.filter(
    (a) =>
      a.destinationSlug === destination.slug ||
      (destination.isSubLocation &&
        (linkedSet.has(a.slug) || a.destinationSlug === destination.parentSlug)),
  ).sort((a, b) => {
    const linkedDiff = Number(linkedSet.has(b.slug)) - Number(linkedSet.has(a.slug))
    if (linkedDiff !== 0) return linkedDiff
    const scoreA = selectedInterests.includes(a.interest) ? 2 : 0
    const scoreB = selectedInterests.includes(b.interest) ? 2 : 0
    return scoreB - scoreA
  })

  // Neighboring catalog recommendations in same region + matching interest
  const relatedRecommendations = ATTRACTIONS_CATALOG.filter(
    (a) =>
      a.destinationSlug !== destination.slug &&
      a.region === destination.region &&
      selectedInterests.includes(a.interest),
  ).slice(0, 4)

  const supplementalPool = buildSupplementalStopPool(destination, gateway, multiplier)
  let catalogCursor = 0
  let suppCursor = 0

  const nextCatalogStop = (slot) => {
    if (catalogCursor >= destAttractions.length) return null
    const attr = destAttractions[catalogCursor]
    catalogCursor += 1
    return makeCatalogStop(attr, slot, destination, multiplier, isIndia)
  }

  const nextSupplementalStop = (slotOverride) => {
    const item = supplementalPool[suppCursor % supplementalPool.length]
    suppCursor += 1
    return {
      ...item,
      id: `stop-${item.key}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      slot: slotOverride || item.slot,
    }
  }

  const rawDays = []

  for (let d = 1; d <= durationDays; d += 1) {
    const stops = []

    if (d === 1) {
      stops.push({
        id: `stop-arrival-${d}-${Math.random().toString(36).slice(2, 6)}`,
        attractionSlug: null,
        title: `Arrival & Check-In via ${gateway.hubLabel}`,
        areaLabel: gateway.hubLabel,
        slot: 'Morning / Midday',
        interest: 'Orientation',
        category: 'Arrival & Settling In',
        description: `Private transfer from arrival terminal in ${destination.departureHubs[0] || 'hub'} axis to boutique accommodation in ${destination.name}. Unwind and hydrate before afternoon sightseeing.`,
        visitDuration: '1.5 hours check-in buffer',
        bestTimeOfDay: '12:00 PM – 2:30 PM',
        estimatedCostInr: Math.round(((isIndia ? 600 : 1900) * multiplier) / 50) * 50,
        image: destination.heroImage,
        fallbackImage: destination.fallbackImage,
        coordinates: { lat: gateway.lat, lng: gateway.lng },
        isCatalogAttraction: false,
      })

      const afternoonPick = nextCatalogStop('Late Afternoon') || nextSupplementalStop('Late Afternoon')
      stops.push(afternoonPick)

      if (paceObj.stopsPerFullDay >= 3) {
        stops.push(nextSupplementalStop('Evening'))
      }
    } else if (d === durationDays) {
      const morningFinal =
        nextCatalogStop('Morning') || nextSupplementalStop('Morning')
      stops.push(morningFinal)

      stops.push({
        id: `stop-depart-${d}-${Math.random().toString(36).slice(2, 6)}`,
        attractionSlug: null,
        title: `Local Market Stop & Departure Transfer`,
        areaLabel: `${destination.name} Terminal Link`,
        slot: 'Afternoon',
        interest: 'Departure',
        category: 'Check-Out & Transfer',
        description: `Unhurried breakfast, packing buffer, and private transfer onward for return journey (${destination.departureHubs.slice(0, 3).join(' / ')} routes).`,
        visitDuration: '2 hours',
        bestTimeOfDay: '1:00 PM – 4:00 PM',
        estimatedCostInr: Math.round(((isIndia ? 550 : 1800) * multiplier) / 50) * 50,
        image: destination.gallery?.[0]?.src || destination.heroImage,
        fallbackImage: destination.fallbackImage,
        coordinates: offsetCoord(gateway, -0.008, -0.011),
        isCatalogAttraction: false,
      })
    } else {
      const slots =
        paceObj.stopsPerFullDay === 2
          ? ['Morning', 'Late Afternoon']
          : paceObj.stopsPerFullDay === 3
            ? ['Morning', 'Afternoon', 'Evening']
            : ['Early Morning', 'Midday', 'Late Afternoon', 'Evening']

      for (const slot of slots) {
        const stop = nextCatalogStop(slot) || nextSupplementalStop(slot)
        stops.push(stop)
      }
    }

    const dayThemes = [
      `Arrival & First Light in ${destination.name}`,
      `${selectedInterests[0] || 'Signature Landscapes'} Immersion`,
      `Heritage, Craft & Off-Hour Rhythm`,
      `Scenic Detours & Slower Horizons`,
      `Unhurried Trails & Local Flavours`,
      `Deep Valley / Coastal Loop`,
      `Hidden Corners & Artisan Studios`,
      `Panoramic Ridges & Quiet Evenings`,
      `Flexible Rest & Sunset Promenade`,
      `Morning Keepsakes & Departure`,
    ]

    rawDays.push({
      dayNumber: d,
      theme:
        d === durationDays
          ? `Morning Farewell & Departure`
          : dayThemes[(d - 1) % dayThemes.length],
      stops,
    })
  }

  const daysWithTransit = attachTransitBetweenStops(rawDays, gateway.terrain)

  const trip = {
    id: `trip-sim-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: `${durationDays}-Day ${destination.name} ${
      selectedInterests[0]?.split('&')[0]?.trim() || 'Discovery'
    } Plan`,
    destinationSlug: destination.slug,
    destinationName: destination.name,
    stateOrCountry: destination.stateOrCountry,
    region: destination.region,
    terrain: gateway.terrain,
    bestSeason: destination.bestSeason,
    heroImage: destination.heroImage,
    fallbackImage: destination.fallbackImage,
    durationDays,
    travelers,
    budgetTier: tier.id,
    budgetLabel: tier.label,
    pace: paceObj.id,
    paceLabel: paceObj.label,
    interests: selectedInterests,
    preferencesNote: String(input.preferencesNote || '').trim(),
    recommendedCatalogAttractions: [...destAttractions, ...relatedRecommendations].map((a) => ({
      slug: a.slug,
      name: a.name,
      destinationName: a.destinationName,
      interest: a.interest,
      category: a.category,
      visitDuration: a.visitDuration,
      shortSummary: a.shortSummary,
      image: a.image,
      fallbackImage: a.fallbackImage,
    })),
    days: daysWithTransit,
    isSimulatedDemo: true,
    generatorMode: 'simulated-demo',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  trip.budgetSummary = computeTripBudgetBreakdown(trip)
  return trip
}

/**
 * Clean async Trip Generation service interface ready for future Django AI endpoint (/planner/generate/).
 * Falls back cleanly to buildSimulatedItinerary when backend AI service is unavailable.
 */
export async function generateItinerary(tripInput) {
  try {
    const response = await apiClient.post('/planner/generate/', tripInput)
    return {
      trip: response.data,
      mode: 'api',
      disclaimer: 'Generated via connected Trip Tales AI planning service.',
    }
  } catch (error) {
    if (!isBackendUnavailable(error)) {
      throw new Error(extractApiErrorMessage(error, 'Unable to generate itinerary.'), {
        cause: error,
      })
    }

    const trip = buildSimulatedItinerary(tripInput)
    return {
      trip,
      mode: 'simulated-demo',
      disclaimer:
        'Generated locally from Trip Tales destination catalogs and route distances (no external AI API connected).',
    }
  }
}

export function applyItineraryMutation(trip, nextDays) {
  const withTransit = attachTransitBetweenStops(nextDays, trip.terrain || 'urban')
  const updatedTrip = {
    ...trip,
    days: withTransit,
    updatedAt: new Date().toISOString(),
  }
  updatedTrip.budgetSummary = computeTripBudgetBreakdown(updatedTrip)
  return updatedTrip
}

export function reorderStopInDay(trip, dayIndex, stopIndex, direction) {
  const targetIdx = direction === 'up' ? stopIndex - 1 : stopIndex + 1
  const day = trip.days[dayIndex]
  if (!day || targetIdx < 0 || targetIdx >= day.stops.length) return trip

  const nextDays = trip.days.map((d, dIdx) => {
    if (dIdx !== dayIndex) return d
    const stopsCopy = [...d.stops]
    const [moved] = stopsCopy.splice(stopIndex, 1)
    stopsCopy.splice(targetIdx, 0, moved)
    return { ...d, stops: stopsCopy }
  })

  return applyItineraryMutation(trip, nextDays)
}

export function removeStopFromDay(trip, dayIndex, stopIndex) {
  const day = trip.days[dayIndex]
  if (!day || day.stops.length <= 1) return trip

  const nextDays = trip.days.map((d, dIdx) => {
    if (dIdx !== dayIndex) return d
    return {
      ...d,
      stops: d.stops.filter((_, idx) => idx !== stopIndex),
    }
  })

  return applyItineraryMutation(trip, nextDays)
}

export function addCatalogAttractionToDay(trip, attractionSlug, dayIndex) {
  const attr = ATTRACTIONS_CATALOG.find((a) => a.slug === attractionSlug)
  const destination =
    ALL_PLANNER_DESTINATIONS.find((d) => d.slug === trip.destinationSlug) || DESTINATIONS_CATALOG[0]
  if (!attr || !trip.days[dayIndex]) return trip

  const tier = BUDGET_TIERS.find((b) => b.id === trip.budgetTier) || BUDGET_TIERS[1]
  const newStop = makeCatalogStop(
    attr,
    'Custom Addition',
    destination,
    tier.activityMultiplier,
    destination.region === 'india',
  )
  const nextDays = trip.days.map((d, idx) =>
    idx === dayIndex ? { ...d, stops: [...d.stops, newStop] } : d,
  )
  return applyItineraryMutation(trip, nextDays)
}

export function addSubLocationToDay(trip, subLocationSlug, dayIndex) {
  const sub = ALL_PLANNER_DESTINATIONS.find((d) => d.slug === subLocationSlug)
  if (!sub || !trip.days[dayIndex]) return trip

  const coord =
    ALL_GATEWAY_COORDS[sub.slug] ||
    ALL_GATEWAY_COORDS[trip.destinationSlug] || { lat: 34.0837, lng: 74.7973 }
  const isIndia = (sub.region || trip.region || 'india') === 'india'
  const tier = BUDGET_TIERS.find((b) => b.id === trip.budgetTier) || BUDGET_TIERS[1]

  const newStop = {
    id: `stop-sub-${sub.slug}-${Math.random().toString(36).slice(2, 7)}`,
    attractionSlug: sub.linkedAttractions?.[0] || null,
    subLocationSlug: sub.slug,
    title: `${sub.name} — Exploration & Scenic Stop`,
    areaLabel: sub.parentName ? `${sub.name} (${sub.parentName})` : sub.stateOrCountry,
    slot: 'Custom Sub-Location',
    interest: sub.travelInterests?.[0] || 'Heritage & Culture',
    category: sub.isSubLocation ? `Sub-location of ${sub.parentName || 'Region'}` : 'Day Excursion',
    description: sub.summary,
    visitDuration: 'Half Day / Flexible',
    bestTimeOfDay: '9:00 AM – 2:00 PM',
    estimatedCostInr: Math.round(((isIndia ? 950 : 2800) * tier.activityMultiplier) / 50) * 50,
    image: sub.heroImage,
    fallbackImage: sub.fallbackImage,
    coordinates: { lat: coord.lat, lng: coord.lng },
    isCatalogAttraction: false,
  }

  const nextDays = trip.days.map((d, idx) =>
    idx === dayIndex ? { ...d, stops: [...d.stops, newStop] } : d,
  )
  return applyItineraryMutation(trip, nextDays)
}

export function regenerateStopInDay(trip, dayIndex, stopIndex) {
  const { destination, customGateway } = resolvePlannerDestination({
    destinationSlug: trip.destinationSlug,
    customDestination: trip.destinationSlug?.startsWith('custom-') ? trip.destinationName : '',
    customRegion: trip.region,
  })
  const gateway =
    customGateway ||
    DESTINATION_GATEWAY_COORDS[destination.slug] || {
      lat: 24.5854,
      lng: 73.6835,
      hubLabel: `${destination.name} Hub`,
      terrain: 'urban',
    }
  const tier = BUDGET_TIERS.find((b) => b.id === trip.budgetTier) || BUDGET_TIERS[1]
  const existingTitles = new Set(trip.days.flatMap((d) => d.stops.map((s) => s.title)))

  const catalogCandidates = ATTRACTIONS_CATALOG.filter(
    (a) => a.destinationSlug === destination.slug && !existingTitles.has(a.name),
  ).map((a) =>
    makeCatalogStop(
      a,
      trip.days[dayIndex].stops[stopIndex]?.slot || 'Afternoon',
      destination,
      tier.activityMultiplier,
      destination.region === 'india',
    ),
  )

  const suppCandidates = buildSupplementalStopPool(
    destination,
    gateway,
    tier.activityMultiplier,
  ).filter((s) => !existingTitles.has(s.title))

  const allCandidates = [...catalogCandidates, ...suppCandidates]
  const replacement =
    allCandidates[Math.floor(Math.random() * allCandidates.length)] ||
    buildSupplementalStopPool(destination, gateway, tier.activityMultiplier)[0]

  const originalSlot = trip.days[dayIndex]?.stops[stopIndex]?.slot || replacement.slot
  const updatedStop = {
    ...replacement,
    id: `stop-regen-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    slot: originalSlot,
  }

  const nextDays = trip.days.map((d, dIdx) => {
    if (dIdx !== dayIndex) return d
    return {
      ...d,
      stops: d.stops.map((s, sIdx) => (sIdx === stopIndex ? updatedStop : s)),
    }
  })

  return applyItineraryMutation(trip, nextDays)
}

export function regenerateWholeDay(trip, dayIndex) {
  const { destination, customGateway } = resolvePlannerDestination({
    destinationSlug: trip.destinationSlug,
    customDestination: trip.destinationSlug?.startsWith('custom-') ? trip.destinationName : '',
    customRegion: trip.region,
  })
  const gateway =
    customGateway ||
    DESTINATION_GATEWAY_COORDS[destination.slug] || {
      lat: 24.5854,
      lng: 73.6835,
      hubLabel: `${destination.name} Hub`,
      terrain: 'urban',
    }
  const tier = BUDGET_TIERS.find((b) => b.id === trip.budgetTier) || BUDGET_TIERS[1]
  const targetDay = trip.days[dayIndex]
  if (!targetDay) return trip

  const destCatalog = ATTRACTIONS_CATALOG.filter((a) => a.destinationSlug === destination.slug)
  const suppPool = buildSupplementalStopPool(destination, gateway, tier.activityMultiplier)
  const stopCount = Math.max(2, targetDay.stops.length)

  const rebuiltStops = Array.from({ length: stopCount }, (_, idx) => {
    const slotLabel = idx === 0 ? 'Morning' : idx === 1 ? 'Afternoon' : 'Evening'
    if (idx === 0 && destCatalog.length > 0) {
      const picked = destCatalog[(dayIndex + idx) % destCatalog.length]
      return makeCatalogStop(
        picked,
        slotLabel,
        destination,
        tier.activityMultiplier,
        destination.region === 'india',
      )
    }
    const supp = suppPool[(dayIndex * 2 + idx + Math.floor(Math.random() * 2)) % suppPool.length]
    return {
      ...supp,
      id: `stop-dayregen-${Date.now().toString(36)}-${idx}`,
      slot: slotLabel,
    }
  })

  const nextDays = trip.days.map((d, idx) =>
    idx === dayIndex ? { ...d, stops: rebuiltStops } : d,
  )

  return applyItineraryMutation(trip, nextDays)
}

/**
 * Fetch saved demo trips (Django GET /planner/trips/ with localStorage fallback).
 */
export async function fetchSavedTrips() {
  try {
    const response = await apiClient.get('/planner/trips/')
    const items = Array.isArray(response.data) ? response.data : response.data?.results || []
    return { items, mode: 'api' }
  } catch (error) {
    if (!isBackendUnavailable(error)) {
      throw new Error(extractApiErrorMessage(error, 'Unable to load saved trips.'), {
        cause: error,
      })
    }
    return { items: readSavedTripsLocal(), mode: 'local-preview' }
  }
}

export async function saveGeneratedTrip(trip) {
  const existing = readSavedTripsLocal()
  const filtered = existing.filter((t) => t.id !== trip.id)
  const timestamped = {
    ...trip,
    savedAt: new Date().toISOString(),
  }
  const updated = [timestamped, ...filtered]
  writeSavedTripsLocal(updated)

  try {
    await apiClient.post('/planner/trips/', timestamped)
    return { trip: timestamped, items: updated, mode: 'api' }
  } catch (error) {
    if (!isBackendUnavailable(error)) {
      throw new Error(extractApiErrorMessage(error, 'Unable to save trip.'), {
        cause: error,
      })
    }
    return { trip: timestamped, items: updated, mode: 'local-preview' }
  }
}

export async function deleteSavedTrip(tripId) {
  const existing = readSavedTripsLocal()
  const updated = existing.filter((t) => t.id !== tripId)
  writeSavedTripsLocal(updated)

  try {
    await apiClient.delete(`/planner/trips/${tripId}/`)
    return { items: updated, mode: 'api' }
  } catch (error) {
    if (!isBackendUnavailable(error)) {
      throw new Error(extractApiErrorMessage(error, 'Unable to remove saved trip.'), {
        cause: error,
      })
    }
    return { items: updated, mode: 'local-preview' }
  }
}

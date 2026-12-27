/**
 * Transparent pricing, hotel category, room-sharing, cancellation policy,
 * and travel-interest classification helpers for Trip Tales India.
 * Base tariffs remain anchored in Indian Rupees (INR).
 */

export const HOTEL_CATEGORIES = [
  {
    id: 'standard',
    label: '3-Star Boutique & Heritage',
    shortLabel: 'Boutique 3★',
    multiplier: 1.0,
    note: 'Verified locally owned heritage stays & boutique lodges included in base fare.',
  },
  {
    id: 'deluxe',
    label: '4-Star Regional Select',
    shortLabel: 'Select 4★ (+18%)',
    multiplier: 1.18,
    note: 'Upgraded view rooms, central waterfront/mountain locations & resort facilities.',
  },
  {
    id: 'luxury',
    label: '5-Star Palace / Luxury Retreat',
    shortLabel: 'Luxury 5★ (+42%)',
    multiplier: 1.42,
    note: 'Flagship palace hotels, planter bungalows & premier resorts where available.',
  },
]

export const ROOM_SHARING_OPTIONS = [
  {
    id: 'twin',
    label: 'Twin / Double Sharing',
    multiplier: 1.0,
    note: 'Standard two-guests-per-room tariff.',
  },
  {
    id: 'triple',
    label: 'Triple Sharing / Family Room',
    multiplier: 0.92,
    note: 'Three guests sharing an extra-bed family room (-8% stay efficiency).',
  },
  {
    id: 'single',
    label: 'Single Room Occupancy',
    multiplier: 1.28,
    note: 'Dedicated private room per guest (+28% single supplement).',
  },
]

export const PACKAGE_INTEREST_FILTERS = [
  'All Interests',
  'Heritage & Culture',
  'Mountains & Treks',
  'Lakes & Backwaters',
  'Islands & Beaches',
  'Alpine & Rail',
  'City & Architecture',
]

export const DEFAULT_CANCELLATION_POLICY = [
  {
    window: '30+ days before departure',
    terms: '95% refundable or one complimentary date shift (non-refundable permits/ferries excluded).',
  },
  {
    window: '15–29 days before departure',
    terms: '75% refundable on land components after supplier check with partner properties.',
  },
  {
    window: '7–14 days before departure',
    terms: '50% refundable on land services; high-season peak surcharges follow hotel rules.',
  },
  {
    window: 'Under 7 days / No-show',
    terms: 'Non-refundable for locked rooms, mountain union cabs & pre-issued ferry/rail passes.',
  },
]

export function getHotelCategoryMeta(id = 'standard') {
  return HOTEL_CATEGORIES.find((h) => h.id === id) || HOTEL_CATEGORIES[0]
}

export function getRoomSharingMeta(id = 'twin') {
  return ROOM_SHARING_OPTIONS.find((r) => r.id === id) || ROOM_SHARING_OPTIONS[0]
}

/**
 * Compute detailed INR pricing breakdown for a package considering hotel category,
 * room sharing configuration, and small-group transport efficiencies.
 */
export function computePackageBreakdown(
  pkg,
  { hotelCategory = 'standard', roomSharing = 'twin', travelers = 2 } = {},
) {
  const basePackagePrice = Number(pkg?.price ?? 0)
  const numTravelers = Math.max(1, Number(travelers) || 1)
  const hotel = getHotelCategoryMeta(hotelCategory)
  const room = getRoomSharingMeta(roomSharing)

  // Shared-vehicle savings apply cleanly for 4+ guests (excluding single-occupancy rooms)
  const qualifiesGroupEfficiency = numTravelers >= 4 && room.id !== 'single'
  const groupDiscountPct = qualifiesGroupEfficiency ? (numTravelers >= 6 ? 7 : 4) : 0
  const groupFactor = 1 - groupDiscountPct / 100

  const adjustedUnitInr =
    Math.round((basePackagePrice * hotel.multiplier * room.multiplier * groupFactor) / 50) * 50

  const groupBaseTotalInr = adjustedUnitInr * numTravelers
  const standardGroupTotalInr = basePackagePrice * numTravelers
  const configurationDeltaInr = groupBaseTotalInr - standardGroupTotalInr

  // Component allocation summing cleanly to groupBaseTotalInr
  const accommodationInr = Math.round(groupBaseTotalInr * 0.44)
  const transportInr = Math.round(groupBaseTotalInr * 0.22)
  const mealsInr = Math.round(groupBaseTotalInr * 0.16)
  const activitiesInr = Math.round(groupBaseTotalInr * 0.11)
  const operationsInr =
    groupBaseTotalInr - (accommodationInr + transportInr + mealsInr + activitiesInr)

  const gstInr = Math.round(groupBaseTotalInr * 0.05)
  const grandTotalInr = groupBaseTotalInr + gstInr
  const perPersonInclusiveInr = Math.round(grandTotalInr / numTravelers)

  return {
    basePackagePrice,
    adjustedUnitInr,
    numTravelers,
    hotel,
    room,
    groupDiscountPct,
    configurationDeltaInr,
    components: {
      accommodationInr,
      transportInr,
      mealsInr,
      activitiesInr,
      operationsInr,
    },
    groupBaseTotalInr,
    gstInr,
    grandTotalInr,
    perPersonInclusiveInr,
  }
}

export function getPackageInterestTags(pkg) {
  const haystack = [
    pkg.category,
    pkg.destination,
    pkg.name,
    pkg.description,
    ...(pkg.highlights || []),
  ]
    .join(' ')
    .toLowerCase()

  const tags = new Set()
  if (/palace|fort|heritage|haveli|temple|monastery|latin|kyoto|museum|rome|athens/.test(haystack)) {
    tags.add('Heritage & Culture')
  }
  if (/himalaya|valley|pass|spiti|ladakh|manali|shimla|munnar|sikkim|kashmir|trail|mountain/.test(haystack)) {
    tags.add('Mountains & Treks')
  }
  if (/lake|backwater|houseboat|canal|shikara|dawki|pangong|ha long/.test(haystack)) {
    tags.add('Lakes & Backwaters')
  }
  if (/island|beach|coral|goa|andaman|bali|krabi|santorini|amalfi/.test(haystack)) {
    tags.add('Islands & Beaches')
  }
  if (/rail|shinkansen|swiss|eurostar|jungfrau|gornergrat|marina|paris|london|prague|amsterdam|dubai|singapore/.test(haystack)) {
    if (/rail|shinkansen|swiss|eurostar|jungfrau|cogwheel/.test(haystack)) {
      tags.add('Alpine & Rail')
    }
    if (/marina|paris|london|prague|amsterdam|dubai|singapore|barcelona|kuala lumpur/.test(haystack)) {
      tags.add('City & Architecture')
    }
  }
  return Array.from(tags)
}

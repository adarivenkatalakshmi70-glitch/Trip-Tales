import { DESTINATIONS_CATALOG } from '../data/destinationsCatalog'
import { SUB_LOCATIONS_CATALOG } from '../data/subLocationsCatalog'
import { formatINR } from '../utils/formatters'
import { generateItinerary, resolvePlannerDestination } from './tripPlannerService'

const NUMBER_WORDS = {
  one: 1,
  a: 1,
  solo: 1,
  two: 2,
  couple: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
  ten: 10,
}

const INTEREST_KEYWORDS = [
  { interest: 'Heritage & Culture', words: ['heritage', 'fort', 'palace', 'history', 'museum', 'monument', 'royal', 'mughal'] },
  { interest: 'Mountains & Treks', words: ['mountain', 'hill', 'trek', 'hike', 'snow', 'valley', 'pass', 'glacier', 'alps'] },
  { interest: 'Lakes & Backwaters', words: ['lake', 'backwater', 'houseboat', 'shikara', 'river', 'boat', 'canal', 'waterfall'] },
  { interest: 'Islands & Beaches', words: ['beach', 'island', 'coast', 'sea', 'snorkeling', 'lagoon', 'cove'] },
  { interest: 'Spiritual & Wellness', words: ['spiritual', 'temple', 'monastery', 'ashram', 'yoga', 'meditation', 'ghat', 'wellness', 'ayurveda', 'slow'] },
  { interest: 'City & Architecture', words: ['architecture', 'city', 'urban', 'skyline', 'art', 'design', 'colonial'] },
  { interest: 'Culinary & Craft', words: ['food', 'culinary', 'street food', 'biryani', 'tea', 'coffee', 'spice', 'craft', 'market', 'shopping'] },
  { interest: 'Alpine & Rail', words: ['train', 'rail', 'scenic rail', 'cable car', 'gondola'] },
]

function parseNumberToken(token) {
  const clean = String(token || '').trim().toLowerCase()
  if (/^\d+$/.test(clean)) return Number(clean)
  return NUMBER_WORDS[clean] || null
}

function extractDestinationFromText(rawText) {
  const lower = rawText.toLowerCase()

  // Match explicit sub-locations first (e.g. Srinagar, Gulmarg, Pahalgam, Sonamarg, Kochi)
  // before falling back to broader parent regions (e.g. Kashmir, Kerala)
  const sortedSubLocations = [...SUB_LOCATIONS_CATALOG].sort((a, b) => b.name.length - a.name.length)
  for (const sub of sortedSubLocations) {
    const cleanSubName = sub.name.toLowerCase().replace(/\s*\(.*?\)\s*/g, '').trim()
    if (
      new RegExp(`\\b${cleanSubName}\\b`, 'i').test(lower) ||
      lower.includes(sub.slug.replace(/-/g, ' '))
    ) {
      return { destinationSlug: sub.slug, customDestination: '', matchedName: sub.name }
    }
  }

  // Direct match against catalog destination name, slug, or state
  const sortedCatalog = [...DESTINATIONS_CATALOG].sort((a, b) => b.name.length - a.name.length)
  for (const dest of sortedCatalog) {
    const cleanName = dest.name.toLowerCase().replace(/\s*\(.*?\)\s*/g, '').trim()
    const baseState = dest.stateOrCountry.split(',')[0].trim().toLowerCase()
    const nameTokens = cleanName.split(/[&,/]/).map((s) => s.trim()).filter((s) => s.length >= 3)

    if (
      lower.includes(cleanName) ||
      lower.includes(dest.slug.replace(/-/g, ' ')) ||
      nameTokens.some((tok) => new RegExp(`\\b${tok}\\b`, 'i').test(lower)) ||
      (baseState.length >= 4 && new RegExp(`\\b${baseState}\\b`, 'i').test(lower))
    ) {
      return { destinationSlug: dest.slug, customDestination: '', matchedName: dest.name }
    }
  }

  // Fallback extraction for custom places after prepositions ("to Ziro Valley", "in Coorg", "visit Lonavala")
  const prepMatch = rawText.match(
    /(?:trip\s+to|visit(?:ing)?|explore|travel\s+to|going\s+to|plan\s+(?:a|for)\s+(?:\d+\s*[-\s]?days?\s+)?(?:trip\s+to\s+)?|in)\s+([A-Za-z][A-Za-z\s-]{2,32}?)(?=\s+(?:for|with|within|under|budget|in\s+(?:₹|rs|inr|\d)|during|on)\b|[,.!?]|$)/i,
  )
  if (prepMatch?.[1]) {
    const candidate = prepMatch[1].trim()
    if (!/^(two|three|four|five|six|seven|\d+|me|us|family|couple|india)$/i.test(candidate)) {
      const resolved = resolvePlannerDestination({ customDestination: candidate })
      return {
        destinationSlug: resolved.isCustom ? '__custom__' : resolved.destination.slug,
        customDestination: resolved.isCustom ? candidate : '',
        matchedName: resolved.destination.name,
      }
    }
  }

  // Pattern like "5-day <Place> trip"
  const adjMatch = rawText.match(/\b\d+\s*[-\s]?days?\s+([A-Za-z][A-Za-z\s-]{2,26}?)\s+(?:trip|itinerary|holiday|tour|vacation|plan)\b/i)
  if (adjMatch?.[1]) {
    const candidate = adjMatch[1].trim()
    const resolved = resolvePlannerDestination({ customDestination: candidate })
    return {
      destinationSlug: resolved.isCustom ? '__custom__' : resolved.destination.slug,
      customDestination: resolved.isCustom ? candidate : '',
      matchedName: resolved.destination.name,
    }
  }

  return null
}

function extractDurationDays(rawText) {
  const lower = rawText.toLowerCase()
  if (/\ba\s+week\b|\bone\s+week\b/i.test(lower)) return 7
  if (/\blong\s+weekend\b|\bweekend\b/i.test(lower)) return 3

  const dayMatch = lower.match(/\b(\d+|one|two|three|four|five|six|seven|eight|nine|ten)\s*[-\s]?(?:days?|nights?)\b/i)
  if (dayMatch?.[1]) {
    const val = parseNumberToken(dayMatch[1])
    if (val) return Math.min(10, Math.max(2, val))
  }
  return null
}

function extractTravelersCount(rawText) {
  const lower = rawText.toLowerCase()
  if (/\bsolo\b|\bjust\s+me\b|\balone\b/i.test(lower)) return 1
  if (/\bcouple\b|\bhoneymoon\b/i.test(lower)) return 2

  const match = lower.match(
    /\b(?:for\s+)?(\d+|one|two|three|four|five|six|seven|eight)\s*(?:people|persons|travellers|travelers|adults|guests|friends|of\s+us)\b/i,
  )
  if (match?.[1]) {
    const count = parseNumberToken(match[1])
    if (count) return Math.min(12, Math.max(1, count))
  }
  return null
}

function extractBudgetInr(rawText) {
  const lakhMatch = rawText.match(/(\d+(?:\.\d+)?)\s*(?:lakh|lac)s?/i)
  if (lakhMatch?.[1]) {
    return Math.round(Number(lakhMatch[1]) * 100000)
  }

  const kMatch = rawText.match(/(?:₹|rs\.?|inr)?\s*(\d+(?:\.\d+)?)\s*k\b/i)
  if (kMatch?.[1]) {
    return Math.round(Number(kMatch[1]) * 1000)
  }

  const currMatch = rawText.match(/(?:₹|rs\.?|inr|within|under|budget(?:\s+of)?)\s*[:-]?\s*₹?\s*([\d,]{4,8})/i)
  if (currMatch?.[1]) {
    const parsed = Number(currMatch[1].replace(/,/g, ''))
    if (!Number.isNaN(parsed) && parsed >= 3000) return parsed
  }

  return null
}

function extractInterests(rawText) {
  const lower = rawText.toLowerCase()
  const found = []
  for (const group of INTEREST_KEYWORDS) {
    if (group.words.some((w) => lower.includes(w))) {
      found.push(group.interest)
    }
  }
  return found
}

function extractPace(rawText) {
  const lower = rawText.toLowerCase()
  if (/\b(relaxed|slow|unhurried|easy|chill|senior|leisurely|less\s+crowded)\b/.test(lower)) {
    return 'relaxed'
  }
  if (/\b(packed|fast|full|everything|maximize|adventure|intensive)\b/.test(lower)) {
    return 'discovery'
  }
  if (/\bbalanced\b/.test(lower)) return 'balanced'
  return null
}

function inferBudgetTier({ budgetInr, durationDays, travelers, region }) {
  if (!budgetInr) return null
  const perPersonPerDay = budgetInr / Math.max(1, durationDays || 4) / Math.max(1, travelers || 2)
  const isIntl = region === 'international'
  if (perPersonPerDay >= (isIntl ? 26000 : 12500)) return 'luxury'
  if (perPersonPerDay >= (isIntl ? 15000 : 6200)) return 'comfort'
  return 'value'
}

/**
 * Parse natural language message + merge with ongoing conversation draft.
 */
export function parseNaturalTripPrompt(userText, currentDraft = {}) {
  const text = String(userText || '').trim()
  const destMatch = extractDestinationFromText(text)
  const durationDays = extractDurationDays(text)
  const travelers = extractTravelersCount(text)
  const budgetInr = extractBudgetInr(text)
  const parsedInterests = extractInterests(text)
  const pace = extractPace(text)

  const nextDraft = {
    destinationSlug: destMatch ? destMatch.destinationSlug : currentDraft.destinationSlug || '',
    customDestination: destMatch ? destMatch.customDestination : currentDraft.customDestination || '',
    destinationLabel: destMatch ? destMatch.matchedName : currentDraft.destinationLabel || '',
    durationDays: durationDays ?? currentDraft.durationDays ?? null,
    travelers: travelers ?? currentDraft.travelers ?? null,
    targetBudgetInr: budgetInr ?? currentDraft.targetBudgetInr ?? null,
    pace: pace ?? currentDraft.pace ?? 'balanced',
    interests:
      parsedInterests.length > 0
        ? Array.from(new Set([...(currentDraft.interests || []), ...parsedInterests])).slice(0, 4)
        : currentDraft.interests || [],
    preferencesNote: currentDraft.preferencesNote
      ? `${currentDraft.preferencesNote}; ${text}`.slice(0, 260)
      : text.slice(0, 260),
  }

  // Also capture explicit tier keywords
  if (/\bluxury|5[-\s]?star|boutique\s+luxury|palace\b/i.test(text)) {
    nextDraft.budgetTier = 'luxury'
  } else if (/\bbudget|cheap|economical|backpack|value\b/i.test(text)) {
    nextDraft.budgetTier = 'value'
  } else if (/\bcomfort|mid[-\s]?range|standard|boutique\b/i.test(text)) {
    nextDraft.budgetTier = 'comfort'
  } else if (nextDraft.targetBudgetInr) {
    const resolved = nextDraft.destinationLabel
      ? resolvePlannerDestination({
          destinationSlug: nextDraft.destinationSlug,
          customDestination: nextDraft.customDestination,
        })
      : null
    nextDraft.budgetTier = inferBudgetTier({
      budgetInr: nextDraft.targetBudgetInr,
      durationDays: nextDraft.durationDays || 4,
      travelers: nextDraft.travelers || 2,
      region: resolved?.destination?.region || 'india',
    })
  } else if (!nextDraft.budgetTier) {
    nextDraft.budgetTier = currentDraft.budgetTier || 'comfort'
  }

  return {
    nextDraft,
    hadNewDetails: Boolean(
      destMatch ||
        durationDays ||
        travelers ||
        budgetInr ||
        parsedInterests.length > 0 ||
        pace ||
        /\bluxury|budget|comfort|value\b/i.test(text),
    ),
  }
}

/**
 * Frontend conversational trip engine (integration-ready for future /planner/chat/ endpoint).
 * Collects missing core slots naturally and returns structured itineraries backed by Trip Tales catalogs.
 */
export async function processPlannerChatTurn(userText, currentDraft = {}, currentTrip = null) {
  const { nextDraft, hadNewDetails } = parseNaturalTripPrompt(userText, currentDraft)

  if (!nextDraft.destinationLabel && !nextDraft.destinationSlug && !nextDraft.customDestination) {
    return {
      draft: nextDraft,
      trip: currentTrip,
      assistantMessage:
        'Where would you like to travel? Mention any Indian city, state (such as Kashmir, Hyderabad, Kerala, Ladakh, or Meghalaya), international spot, or your own custom destination.',
      quickReplies: [
        'Plan a 5-day Kashmir trip for two people within ₹35,000',
        '3-day Hyderabad heritage & food getaway for 2',
        '6-day Meghalaya valley escape for 4 travellers',
        '4 days in Coorg with calm nature walks',
      ],
    }
  }

  const destDisplay = nextDraft.destinationLabel || nextDraft.customDestination

  // Ask follow-up if duration isn't known yet on initial turn
  if (!nextDraft.durationDays && !currentTrip) {
    return {
      draft: nextDraft,
      trip: currentTrip,
      assistantMessage: `Lovely choice — ${destDisplay}. How many days are you planning for, how many travellers are joining, and what comfort style do you prefer?`,
      quickReplies: [
        `4 days for 2 people in ${destDisplay}`,
        `5 days relaxed pace within ₹45,000`,
        `6 days for 4 family members`,
      ],
    }
  }

  // Fill sensible defaults if a user asks to refine an existing trip or omits group size
  const resolvedDuration = nextDraft.durationDays || 4
  const resolvedTravelers = nextDraft.travelers || 2
  const resolvedDest = resolvePlannerDestination({
    destinationSlug: nextDraft.destinationSlug,
    customDestination: nextDraft.customDestination,
    interests: nextDraft.interests,
    durationDays: resolvedDuration,
  })
  const finalInterests =
    nextDraft.interests.length > 0
      ? nextDraft.interests
      : resolvedDest.destination.travelInterests.slice(0, 2)

  const { trip, disclaimer } = await generateItinerary({
    destinationSlug: nextDraft.destinationSlug,
    customDestination: nextDraft.customDestination,
    customRegion: resolvedDest.destination.region,
    durationDays: resolvedDuration,
    travelers: resolvedTravelers,
    interests: finalInterests,
    budgetTier: nextDraft.budgetTier || 'comfort',
    pace: nextDraft.pace || 'balanced',
    preferencesNote: nextDraft.preferencesNote || '',
  })

  const estGroupInr = trip.budgetSummary?.indicativeGroupTotal || 0
  let budgetAdvisory = ''
  if (nextDraft.targetBudgetInr) {
    if (estGroupInr > nextDraft.targetBudgetInr * 1.08) {
      budgetAdvisory = ` Note on budget: based on realistic seasonal rates, ${resolvedDuration} days for ${resolvedTravelers} in ${trip.destinationName} comes to roughly ${formatINR(estGroupInr)} total on the ground (Value Explorer tier). To stay closer to ${formatINR(nextDraft.targetBudgetInr)}, consider shortening by 1 day or choosing Value stays.`
    } else {
      budgetAdvisory = ` Your target of ${formatINR(nextDraft.targetBudgetInr)} aligns comfortably with our indicative land estimate of ${formatINR(estGroupInr)}.`
    }
  }

  const introVerb = currentTrip && hadNewDetails ? 'Updated your plan' : 'Composed a starter plan'
  const summaryLines = trip.days.map(
    (d) => `Day ${d.dayNumber}: ${d.theme} (${d.stops.map((s) => s.title.split('(')[0].trim()).slice(0, 2).join(' · ')})`,
  )

  return {
    draft: {
      ...nextDraft,
      durationDays: resolvedDuration,
      travelers: resolvedTravelers,
      interests: finalInterests,
    },
    trip,
    disclaimer,
    assistantMessage: `${introVerb} for a ${resolvedDuration}-day ${trip.destinationName} journey for ${resolvedTravelers} traveller${resolvedTravelers === 1 ? '' : 's'} (${trip.budgetLabel} · ${trip.paceLabel}).${budgetAdvisory}\n\nYour day-by-day stops and interactive map are now loaded below for full editing.`,
    itineraryDigest: summaryLines,
    quickReplies: [
      'Make the pace more relaxed',
      `Extend trip to ${Math.min(10, resolvedDuration + 1)} days`,
      'Focus more on Heritage & Culinary',
      'Upgrade to Boutique Luxury stays',
    ],
  }
}

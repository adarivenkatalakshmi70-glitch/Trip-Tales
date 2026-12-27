import { MEDIA } from '../mediaAssets'
import { INDIA_CIRCUIT_GUIDES } from './indiaCircuitGuides'
import { INDIA_CITIES_AND_STATES_GUIDES } from './indiaCitiesAndStatesGuides'
import { INTERNATIONAL_GUIDES } from './internationalGuides'

export const ALL_DESTINATION_GUIDES = {
  ...INDIA_CIRCUIT_GUIDES,
  ...INDIA_CITIES_AND_STATES_GUIDES,
  ...INTERNATIONAL_GUIDES,
}

const DEFAULT_DISCLOSURE =
  'Curated editorial travel guide referencing official regional tourism sources. Stay tiers, kitchens, and markets are editorial highlights — never unverified live rates, opening hours, or partnerships.'

/**
 * Resolve rich destination guide data for ANY destination or sub-location in the platform.
 * Every destination slug maps cleanly to its individually researched entry, backed by
 * safe catalog attributes and regional media attribution if an unexpected slug is passed.
 */
export function getDestinationGuide(destination) {
  if (!destination) return null

  const direct = ALL_DESTINATION_GUIDES[destination.slug]
  const parentFallback = destination.parentSlug ? ALL_DESTINATION_GUIDES[destination.parentSlug] : null
  const guide = direct || parentFallback || {}

  const regionFallbackSources =
    destination.region === 'international'
      ? ['National & Regional Tourism Boards']
      : ['Incredible India & State Tourism Departments']

  return {
    slug: destination.slug,
    whyVisit: guide.whyVisit || destination.summary,
    specialNote: guide.specialNote || destination.epithet,
    stays: Array.isArray(guide.stays) ? guide.stays : [],
    dining: Array.isArray(guide.dining) ? guide.dining : [],
    parksOutdoor: Array.isArray(guide.parksOutdoor) ? guide.parksOutdoor : [],
    shopping: Array.isArray(guide.shopping) ? guide.shopping : [],
    routes: Array.isArray(guide.routes) ? guide.routes : [],
    practicalTips: Array.isArray(guide.practicalTips)
      ? guide.practicalTips
      : [destination.climateNotes].filter(Boolean),
    sourceReferences:
      Array.isArray(guide.sourceReferences) && guide.sourceReferences.length > 0
        ? guide.sourceReferences
        : regionFallbackSources,
    imageCreditNote:
      'Destination visuals pair Trip Tales editorial photography with properly attributed Wikimedia Commons public-license imagery.',
    editorialDisclaimer: DEFAULT_DISCLOSURE,
    defaultFallbackImage: destination.fallbackImage || MEDIA.udaipur,
  }
}

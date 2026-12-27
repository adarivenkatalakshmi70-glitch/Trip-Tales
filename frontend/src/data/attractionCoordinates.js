import { EXPANDED_INDIA_ATTRACTIONS } from './expandedIndiaAttractions'
import {
  FEATURED_ATTRACTION_COORDS,
  FEATURED_DESTINATION_COORDS,
} from './featuredIndiaCatalog'

/**
 * Geographic coordinate reference (decimal degrees) for destinations and catalog attractions.
 * Enables numbered route mapping and honest coordinate-based distance/time estimation.
 */

export const DESTINATION_GATEWAY_COORDS = {
  udaipur: { lat: 24.5854, lng: 73.6835, hubLabel: 'Udaipur Arrival & Lake Quarter', terrain: 'urban' },
  'jaipur-jaisalmer': { lat: 26.9124, lng: 75.7873, hubLabel: 'Jaipur Heritage Hub', terrain: 'desert-rail' },
  kashmir: { lat: 34.0837, lng: 74.7973, hubLabel: 'Srinagar Valley Gateway', terrain: 'mountain' },
  'himachal-spiti': { lat: 32.2432, lng: 77.1892, hubLabel: 'Manali Valley Hub', terrain: 'mountain' },
  ladakh: { lat: 34.1526, lng: 77.5771, hubLabel: 'Leh Acclimatisation Base', terrain: 'mountain' },
  meghalaya: { lat: 25.5788, lng: 91.8933, hubLabel: 'Shillong Plateau Hub', terrain: 'mountain' },
  kerala: { lat: 9.9312, lng: 76.2673, hubLabel: 'Kochi Coastal Arrival', terrain: 'hills' },
  goa: { lat: 15.4909, lng: 73.8278, hubLabel: 'Panaji / Mandovi Quarter', terrain: 'coastal' },
  'sikkim-darjeeling': { lat: 27.041, lng: 88.2663, hubLabel: 'Darjeeling / Gangtok Hub', terrain: 'mountain' },
  'andaman-islands': { lat: 11.6234, lng: 92.7265, hubLabel: 'Port Blair Jetty Gateway', terrain: 'island' },
  uttarakhand: { lat: 30.0869, lng: 78.2676, hubLabel: 'Rishikesh / Dehradun Axis', terrain: 'mountain' },
  varanasi: { lat: 25.3176, lng: 82.9739, hubLabel: 'Varanasi Old Quarter', terrain: 'urban' },
  hampi: { lat: 15.335, lng: 76.46, hubLabel: 'Hospet / Hampi Bazaar', terrain: 'urban' },
  japan: { lat: 35.0116, lng: 135.7681, hubLabel: 'Kyoto Central Hub', terrain: 'urban-rail' },
  switzerland: { lat: 46.6863, lng: 7.8632, hubLabel: 'Interlaken / Zermatt Rail Axis', terrain: 'alpine-rail' },
  'france-italy': { lat: 48.8566, lng: 2.3522, hubLabel: 'Paris / European Axis', terrain: 'urban-rail' },
  'greece-spain': { lat: 36.4166, lng: 25.4324, hubLabel: 'Santorini / Barcelona Circuit', terrain: 'mediterranean' },
  'central-europe': { lat: 50.0755, lng: 14.4378, hubLabel: 'Prague / Salzburg Axis', terrain: 'urban-rail' },
  'united-kingdom': { lat: 51.5072, lng: -0.1276, hubLabel: 'Central London Rail Axis', terrain: 'urban-rail' },
  dubai: { lat: 25.2631, lng: 55.2972, hubLabel: 'Dubai Creek & Downtown Axis', terrain: 'urban' },
  'singapore-malaysia': { lat: 1.2834, lng: 103.8607, hubLabel: 'Singapore Marina Precinct', terrain: 'urban-rail' },
  vietnam: { lat: 21.0285, lng: 105.8542, hubLabel: 'Hanoi / Central Vietnam Link', terrain: 'coastal' },
  bali: { lat: 8.5069, lng: 115.2625, hubLabel: 'Ubud Cultural Uplands', terrain: 'island' },
  thailand: { lat: 8.0863, lng: 98.9063, hubLabel: 'Krabi / Northern Axis', terrain: 'coastal' },
  hyderabad: { lat: 17.385, lng: 78.4867, hubLabel: 'Hyderabad Deccan Hub', terrain: 'urban' },
  kolkata: { lat: 22.5726, lng: 88.3639, hubLabel: 'Kolkata Hooghly Hub', terrain: 'urban' },
  jodhpur: { lat: 26.2389, lng: 73.0243, hubLabel: 'Jodhpur Marwar Hub', terrain: 'urban' },
  munnar: { lat: 10.0889, lng: 77.0595, hubLabel: 'Munnar Tea Highlands', terrain: 'hills' },
  lucknow: { lat: 26.8467, lng: 80.9462, hubLabel: 'Lucknow Gomti Quarter', terrain: 'urban' },
  delhi: { lat: 28.6139, lng: 77.209, hubLabel: 'New Delhi Central Hub', terrain: 'urban' },
  mumbai: { lat: 18.922, lng: 72.8347, hubLabel: 'South Mumbai Harbour Axis', terrain: 'coastal' },
  pune: { lat: 18.5204, lng: 73.8567, hubLabel: 'Pune Deccan Hub', terrain: 'urban' },
  bengaluru: { lat: 12.9716, lng: 77.5946, hubLabel: 'Bengaluru Plateau Hub', terrain: 'urban' },
  mysuru: { lat: 12.2958, lng: 76.6394, hubLabel: 'Mysuru Heritage Core', terrain: 'urban' },
  chennai: { lat: 13.0827, lng: 80.2707, hubLabel: 'Chennai Coromandel Hub', terrain: 'coastal' },
  ooty: { lat: 11.4102, lng: 76.695, hubLabel: 'Ooty Nilgiri Ridge', terrain: 'mountain' },
  amritsar: { lat: 31.634, lng: 74.8723, hubLabel: 'Amritsar Golden Precinct', terrain: 'urban' },
  'guwahati-kaziranga': { lat: 26.5775, lng: 93.1711, hubLabel: 'Guwahati / Kaziranga Axis', terrain: 'urban' },
  'gujarat-kutch': { lat: 23.7337, lng: 69.8597, hubLabel: 'Bhuj & Rann Gateway', terrain: 'desert-rail' },
  'madhya-pradesh': { lat: 24.8318, lng: 79.9199, hubLabel: 'Khajuraho Bundelkhand Axis', terrain: 'urban' },
  'odisha-konark': { lat: 19.8876, lng: 86.0945, hubLabel: 'Puri / Konark Coastal Hub', terrain: 'coastal' },
  'bihar-bodhgaya': { lat: 24.6961, lng: 84.9912, hubLabel: 'Bodh Gaya Sanctuary Hub', terrain: 'urban' },
  'jharkhand-ranchi': { lat: 23.3441, lng: 85.3096, hubLabel: 'Ranchi Plateau Hub', terrain: 'hills' },
  'chhattisgarh-bastar': { lat: 19.2072, lng: 81.7001, hubLabel: 'Jagdalpur / Chitrakote Axis', terrain: 'hills' },
  'arunachal-tawang': { lat: 27.5861, lng: 91.8594, hubLabel: 'Tawang Mountain Hub', terrain: 'mountain' },
  'nagaland-kohima': { lat: 25.6751, lng: 94.1086, hubLabel: 'Kohima Hillside Hub', terrain: 'mountain' },
  'manipur-loktak': { lat: 24.5597, lng: 93.8142, hubLabel: 'Imphal / Loktak Axis', terrain: 'hills' },
  'mizoram-aizawl': { lat: 23.7271, lng: 92.7176, hubLabel: 'Aizawl Ridge Hub', terrain: 'mountain' },
  'tripura-unakoti': { lat: 24.3164, lng: 92.0672, hubLabel: 'Agartala / Kailashahar Axis', terrain: 'hills' },
  'andhra-araku': { lat: 18.3273, lng: 82.8775, hubLabel: 'Visakhapatnam / Araku Axis', terrain: 'hills' },
  'haryana-kurukshetra': { lat: 29.9695, lng: 76.8783, hubLabel: 'Kurukshetra Plains Hub', terrain: 'urban' },
  chandigarh: { lat: 30.7333, lng: 76.7794, hubLabel: 'Chandigarh Capitol Sector', terrain: 'urban' },
  puducherry: { lat: 11.9416, lng: 79.8083, hubLabel: 'Puducherry White Town', terrain: 'coastal' },
  lakshadweep: { lat: 10.5667, lng: 72.6417, hubLabel: 'Agatti / Kalpeni Atoll', terrain: 'island' },
  'daman-diu': { lat: 20.7144, lng: 70.9874, hubLabel: 'Diu Harbour Island', terrain: 'coastal' },
  ...FEATURED_DESTINATION_COORDS,
}

const EXPANDED_COORDS_MAP = Object.fromEntries(
  EXPANDED_INDIA_ATTRACTIONS.map((a) => [
    a.slug,
    { lat: a.lat, lng: a.lng, areaLabel: a.destinationName },
  ]),
)

export const ATTRACTION_COORDS = {
  // 1. Udaipur
  'lake-pichola-city-palace-precinct': { lat: 24.5764, lng: 73.6835, areaLabel: 'Lake Pichola East Bank' },
  'sajjangarh-monsoon-palace-ridge': { lat: 24.5936, lng: 73.6392, areaLabel: 'Bansdara Ridge' },
  // 2. Jaipur & Jaisalmer
  'amber-fort-maota-lake-courtyards': { lat: 26.9855, lng: 75.8513, areaLabel: 'Amer Foothills, Jaipur' },
  'sonar-quila-living-fort-havelis': { lat: 26.9128, lng: 70.9128, areaLabel: 'Trikuta Hill, Jaisalmer' },
  // 3. Kashmir
  'dal-lake-shikara-nishat-bagh': { lat: 34.1243, lng: 74.8812, areaLabel: 'Boulevard Rd, Srinagar' },
  'betaab-valley-lidder-riverside': { lat: 34.0457, lng: 75.3574, areaLabel: 'Pahalgam Sector' },
  // 4. Himachal & Spiti
  'key-gompa-spiti-river-panorama': { lat: 32.2977, lng: 78.0119, areaLabel: 'Key Village, Spiti' },
  'hidimba-cedar-sanctuary-old-manali': { lat: 32.2484, lng: 77.1806, areaLabel: 'Dhungri Forest, Manali' },
  // 5. Ladakh
  'pangong-tso-high-altitude-lake': { lat: 33.7595, lng: 78.6674, areaLabel: 'Spangmik Shore' },
  'thiksey-monastery-morning-chants': { lat: 34.0566, lng: 77.6672, areaLabel: 'Indus Valley East' },
  // 6. Meghalaya
  'nongriat-double-decker-living-root-bridge': { lat: 25.2512, lng: 91.6713, areaLabel: 'Nongriat Gorge, Sohra' },
  'umngot-river-dawn-waters-dawki': { lat: 25.1972, lng: 92.0124, areaLabel: 'Shnongpdeng / Dawki' },
  // 7. Kerala
  'alleppey-backwater-canals-kettuvallam': { lat: 9.5004, lng: 76.3728, areaLabel: 'Kuttanad Canals, Alleppey' },
  'tea-estate-ridges-munnar': { lat: 10.0889, lng: 77.0595, areaLabel: 'Kannan Devan Hills, Munnar' },
  // 8. Goa
  'palolem-crescent-backwater-kayaks': { lat: 15.01, lng: 74.0232, areaLabel: 'Canacona Coast, South Goa' },
  'fontainhas-latin-quarter-reis-magos': { lat: 15.4959, lng: 73.8308, areaLabel: 'Panaji Old Quarter' },
  // 9. Sikkim & Darjeeling
  'himalayan-tea-estates-batasia-loop': { lat: 27.0185, lng: 88.2486, areaLabel: 'Batasia Ridge, Darjeeling' },
  'rumtek-tsomgo-high-ridge': { lat: 27.3753, lng: 88.7634, areaLabel: 'East Sikkim Corridor' },
  // 10. Andaman
  'radhanagar-shoreline-elephant-coral-reef': { lat: 11.9844, lng: 92.9508, areaLabel: 'Swaraj Dweep (Havelock)' },
  'neil-island-natural-coral-bridge': { lat: 11.8384, lng: 93.0355, areaLabel: 'Shaheed Dweep (Neil Island)' },
  // 11. Uttarakhand
  'valley-of-flowers-alpine-meadow-trails': { lat: 30.728, lng: 79.6053, areaLabel: 'Chamoli Sanctuary' },
  'ganga-aarti-rishikesh-cedar-ridges': { lat: 30.1235, lng: 78.3168, areaLabel: 'Tapovan & Triveni, Rishikesh' },
  // 12. Varanasi
  'dashashwamedh-ghat-sunrise-boat-procession': { lat: 25.3068, lng: 83.0104, areaLabel: 'Central Riverfront Ghats' },
  'sarnath-stupa-banarasi-weaving-quarter': { lat: 25.3811, lng: 83.0214, areaLabel: 'Sarnath Precinct' },
  // 13. Hampi
  'vittala-temple-complex-stone-chariot': { lat: 15.3422, lng: 76.4754, areaLabel: 'Tungabhadra South Bank' },
  'matanga-hill-boulder-sunrise-tungabhadra': { lat: 15.3358, lng: 76.4646, areaLabel: 'Central Hampi Ridge' },
  // 14. Japan
  'higashiyama-wooden-alleys-kiyomizudera': { lat: 34.9949, lng: 135.785, areaLabel: 'East Kyoto Hills' },
  'arashiyama-bamboo-grove-uji-tea': { lat: 35.0168, lng: 135.6713, areaLabel: 'West Kyoto Gorge' },
  // 15. Switzerland
  'gornergrat-ridge-matterhorn-panorama': { lat: 45.9834, lng: 7.785, areaLabel: 'Zermatt Cogwheel Crest' },
  'jungfraujoch-high-alpine-rail-pass': { lat: 46.5475, lng: 7.9851, areaLabel: 'Bernese Oberland Summit' },
  // 16. France & Italy
  'seine-river-promenade-louvre-courtyards': { lat: 48.8606, lng: 2.3376, areaLabel: '1st Arrondissement, Paris' },
  'amalfi-coastal-cliff-towns-positano': { lat: 40.6281, lng: 14.485, areaLabel: 'Positano & Amalfi Cliff Coast' },
  // 17. Greece & Spain
  'oia-caldera-steps-aegean-sunset': { lat: 36.4618, lng: 25.3753, areaLabel: 'Oia North Caldera, Santorini' },
  'sagrada-familia-gothic-quarter-walks': { lat: 41.4036, lng: 2.1744, areaLabel: 'Eixample, Barcelona' },
  // 18. Central Europe
  'charles-bridge-dawn-old-town-prague': { lat: 50.0865, lng: 14.4114, areaLabel: 'Vltava Crossing, Prague' },
  'hallstatt-lakefront-salzburg-old-quarter': { lat: 47.5622, lng: 13.6493, areaLabel: 'Hallstätter See, Austria' },
  // 19. United Kingdom
  'tower-bridge-thames-cultural-walk': { lat: 51.5055, lng: -0.0754, areaLabel: 'Thames Southwark, London' },
  'royal-mile-edinburgh-castle-esplanade': { lat: 55.9486, lng: -3.1999, areaLabel: 'Old Town Spine, Edinburgh' },
  // 20. Dubai
  'al-fahidi-heritage-wind-tower-quarter': { lat: 25.2634, lng: 55.2974, areaLabel: 'Dubai Creek South Bank' },
  'dubai-marina-waterfront-desert-reserve': { lat: 25.0805, lng: 55.1403, areaLabel: 'Marina Waterfront' },
  // 21. Singapore & Malaysia
  'supertree-grove-marina-bay-waterfront': { lat: 1.2816, lng: 103.8636, areaLabel: 'Marina Bay South, Singapore' },
  'petronas-precinct-georgetown-heritage': { lat: 3.1579, lng: 101.7116, areaLabel: 'KLCC Precinct & Penang Link' },
  // 22. Vietnam
  'ha-long-limestone-karst-bay': { lat: 20.9101, lng: 107.1839, areaLabel: 'Gulf of Tonkin Karsts' },
  'hoi-an-ancient-lantern-quarter': { lat: 15.8801, lng: 108.338, areaLabel: 'Thu Bon Old Town, Central Coast' },
  // 23. Bali
  'tegalalang-emerald-rice-terraces': { lat: 8.4317, lng: 115.2793, areaLabel: 'North of Ubud' },
  'uluwatu-cliffside-temple-coastal-trails': { lat: 8.8291, lng: 115.0849, areaLabel: 'Bukit Peninsula' },
  // 24. Thailand
  'railay-limestone-cliffs-andaman-lagoons': { lat: 8.0119, lng: 98.8394, areaLabel: 'Railay Peninsula, Krabi' },
  'doi-suthep-foothills-chiang-mai-craft': { lat: 18.8049, lng: 98.9215, areaLabel: 'Doi Suthep, Chiang Mai' },
  ...EXPANDED_COORDS_MAP,
  ...FEATURED_ATTRACTION_COORDS,
}

const EARTH_RADIUS_KM = 6371

/**
 * Compute straight-line Haversine distance in km between two coordinate points.
 */
export function haversineDistanceKm(a, b) {
  if (!a || !b || typeof a.lat !== 'number' || typeof b.lat !== 'number') return null
  const toRad = (deg) => (deg * Math.PI) / 180
  const dLat = toRad(b.lat - a.lat)
  const dLng = toRad(b.lng - a.lng)
  const lat1 = toRad(a.lat)
  const lat2 = toRad(b.lat)

  const sinDLat = Math.sin(dLat / 2)
  const sinDLng = Math.sin(dLng / 2)
  const h = sinDLat * sinDLat + Math.cos(lat1) * Math.cos(lat2) * sinDLng * sinDLng
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(h))
}

/**
 * Derive realistic road/rail/ferry travel distance & duration guidance between stops.
 */
export function estimateStopTransit(fromCoord, toCoord, terrain = 'urban') {
  const straightKm = haversineDistanceKm(fromCoord, toCoord)
  if (straightKm === null) return null

  if (straightKm < 0.7) {
    return {
      distanceLabel: 'Under 1 km',
      durationLabel: '~5–10 min walk',
      mode: 'On foot',
    }
  }

  // Mountain winding factor vs plain/rail factor
  const routeMultiplier =
    terrain === 'mountain' ? 1.52 : terrain === 'island' ? 1.25 : terrain === 'alpine-rail' ? 1.28 : 1.22
  const estKm = Math.round(straightKm * routeMultiplier)

  if (estKm > 320) {
    const flightHours = Math.max(1, Number((estKm / 550 + 0.7).toFixed(1)))
    return {
      distanceLabel: `~${estKm.toLocaleString('en-IN')} km intercity sector`,
      durationLabel: `~${flightHours} hrs rail / short flight`,
      mode: 'Intercity link',
    }
  }

  let speedKmh = 38
  let mode = 'Private cab'

  if (terrain === 'mountain') {
    speedKmh = 26
    mode = 'Hill drive'
  } else if (terrain === 'island') {
    speedKmh = 28
    mode = estKm > 15 ? 'Ferry + transfer' : 'Island transfer'
  } else if (terrain === 'alpine-rail' || terrain === 'urban-rail') {
    speedKmh = 58
    mode = estKm > 25 ? 'Scenic rail' : 'Local transit'
  } else if (terrain === 'coastal' && estKm > 90) {
    speedKmh = 52
    mode = 'Coastal highway / hop'
  }

  const totalMinutes = Math.max(10, Math.round((estKm / speedKmh) * 60))
  const hours = Math.floor(totalMinutes / 60)
  const mins = totalMinutes % 60

  const durationLabel =
    hours === 0
      ? `~${mins} min`
      : mins === 0
        ? `~${hours} hr${hours > 1 ? 's' : ''}`
        : `~${hours}h ${mins}m`

  return {
    distanceLabel: `~${estKm.toLocaleString('en-IN')} km`,
    durationLabel: `${durationLabel} (${mode})`,
    mode,
  }
}

/**
 * Look up lat/lng coordinates for an attraction slug with gateway fallback.
 */
export function getAttractionCoordinates(attractionSlug, destinationSlug) {
  const entry =
    ATTRACTION_COORDS[attractionSlug] ||
    DESTINATION_GATEWAY_COORDS[destinationSlug] || { lat: 24.5854, lng: 73.6835 }
  return { lat: entry.lat, lng: entry.lng }
}

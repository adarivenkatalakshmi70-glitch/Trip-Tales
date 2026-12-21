import { FALLBACK_BY_REGION, MEDIA } from './mediaAssets'

/**
 * Explicit parent-child destination hierarchy.
 * Sub-locations belong to a broader regional destination and must NEVER become independently bookable
 * merely because the parent destination has a package.
 */
export const PARENT_DESTINATION_MAP = {
  // Children of Kashmir
  srinagar: 'kashmir',
  gulmarg: 'kashmir',
  pahalgam: 'kashmir',
  sonamarg: 'kashmir',
  // Children of Rajasthan
  jaipur: 'rajasthan',
  udaipur: 'rajasthan',
  jaisalmer: 'rajasthan',
  jodhpur: 'rajasthan',
  // Children of Kerala
  munnar: 'kerala',
  alleppey: 'kerala',
  wayanad: 'kerala',
  kochi: 'kerala',
  // Children of Meghalaya
  shillong: 'meghalaya',
  // Children of Himachal & Spiti Valley
  manali: 'himachal-spiti',
  shimla: 'himachal-spiti',
  dharamshala: 'himachal-spiti',
  // Children of Uttarakhand
  nainital: 'uttarakhand',
  mussoorie: 'uttarakhand',
  rishikesh: 'uttarakhand',
}

export const PARENT_CHILDREN_MAP = {
  kashmir: ['srinagar', 'gulmarg', 'pahalgam', 'sonamarg'],
  rajasthan: ['jaipur', 'udaipur', 'jaisalmer', 'jodhpur'],
  kerala: ['munnar', 'alleppey', 'wayanad', 'kochi'],
  meghalaya: ['shillong'],
  'himachal-spiti': ['manali', 'shimla', 'dharamshala'],
  uttarakhand: ['nainital', 'mussoorie', 'rishikesh'],
}

export const SUB_LOCATION_COORDS = {
  srinagar: { lat: 34.0837, lng: 74.7973, hubLabel: 'Dal Lake & Old City, Srinagar', terrain: 'mountain' },
  gulmarg: { lat: 34.0484, lng: 74.3805, hubLabel: 'Gulmarg Bowl & Gondola Base', terrain: 'mountain' },
  pahalgam: { lat: 34.0161, lng: 75.315, hubLabel: 'Lidder Valley, Pahalgam', terrain: 'mountain' },
  sonamarg: { lat: 34.3032, lng: 75.2932, hubLabel: 'Thajiwas Approach, Sonamarg', terrain: 'mountain' },
  kochi: { lat: 9.9658, lng: 76.2421, hubLabel: 'Fort Kochi & Mattancherry Harbour', terrain: 'coastal' },
}

/**
 * Rich guide profiles for sub-locations that live inside a parent destination circuit
 * (separate from the 40 featured destinations showcase so counts stay clean).
 */
export const SUB_LOCATIONS_CATALOG = [
  {
    id: 'sub-srinagar',
    slug: 'srinagar',
    name: 'Srinagar',
    stateOrCountry: 'Kashmir Valley, Jammu & Kashmir',
    region: 'india',
    isSubLocation: true,
    parentSlug: 'kashmir',
    parentName: 'Kashmir Valley',
    travelInterests: ['Lakes & Backwaters', 'Heritage & Culture', 'Culinary & Craft'],
    epithet: 'Lotus houseboats, Zabarwan Mughal terraces & cedar craft quarters',
    summary:
      'Anchored along Dal and Nigeen lakes at the heart of Kashmir, Srinagar pairs dawn shikara markets with centuries-old Mughal gardens and walnut-woodcraft bazaars.',
    description:
      'Srinagar serves as the cultural and geographical gateway to the Kashmir Valley. Mornings open silently on floating lotus and vegetable markets across Dal Lake, afternoons follow terraced fountains at Nishat and Shalimar Bagh under ancient chinar canopies, and evenings belong to traditional Kashmiri wazwan hospitality along calm willow canals.',
    bestSeason: 'March to November (Snow ambiance Dec–Feb)',
    climateNotes: 'Cool lakeside dawns throughout spring and autumn (8°C–24°C); winter nights drop below freezing.',
    idealDuration: '2 to 3 Days (within Kashmir Valley itinerary)',
    departureHubs: ['New Delhi', 'Kolkata', 'Mumbai', 'Chandigarh'],
    coordinates: '34.0837° N, 74.7973° E',
    heroImage: MEDIA.kashmir,
    fallbackImage: FALLBACK_BY_REGION.kashmir,
    gallery: [
      { src: MEDIA.kashmir, caption: 'Dawn wooden shikara glide across calm Dal Lake waters, Srinagar' },
      { src: MEDIA.himachal, caption: 'Pine slopes and hillside meadows around the valley rim' },
    ],
    highlights: [
      'Sunrise shikara circuit through Dal Lake’s floating vegetable market and Char Chinar island',
      'Terraced Mughal architecture at Nishat Bagh, Shalimar Bagh, and Pari Mahal',
      'Heritage cedar-wood & papier-mâché workshops around Downtown and Nigeen Lake',
    ],
    linkedAttractions: ['dal-lake-shikara-nishat-bagh'],
  },
  {
    id: 'sub-gulmarg',
    slug: 'gulmarg',
    name: 'Gulmarg',
    stateOrCountry: 'Kashmir Valley, Jammu & Kashmir',
    region: 'india',
    isSubLocation: true,
    parentSlug: 'kashmir',
    parentName: 'Kashmir Valley',
    travelInterests: ['Mountains & Treks', 'Alpine & Rail'],
    epithet: 'Sub-alpine flower meadows & Apharwat high-ridge cableway',
    summary:
      'High above the Baramulla slopes in western Kashmir, Gulmarg shifts from rolling summer buttercup meadows to deep winter pine snowfields.',
    description:
      'Framed by silver fir forests and the 4,390-metre Apharwat Peak, Gulmarg is Kashmir’s premier high-mountain meadow retreat. Travellers ascend via the two-stage Gulmarg Gondola to Kongdoori Bowl and Apharwat ridge, walk gentle circular pine trails, and warm up around stone fireplaces overlooking Pir Panjal clouds.',
    bestSeason: 'April to June (Meadows) & December to March (Snow)',
    climateNotes: 'Crisp high-altitude wind atop Kongdoori/Apharwat even in June; Phase II gondola operations depend on summit wind weather.',
    idealDuration: '1 to 2 Days (within Kashmir Valley itinerary)',
    departureHubs: ['Srinagar', 'New Delhi', 'Kolkata'],
    coordinates: '34.0484° N, 74.3805° E',
    heroImage: MEDIA.himachal,
    fallbackImage: FALLBACK_BY_REGION.mountains,
    gallery: [
      { src: MEDIA.himachal, caption: 'Fir-rimmed slopes and high meadow vistas around Gulmarg' },
      { src: MEDIA.kashmir, caption: 'Clear mountain waterways descending toward the valley floor' },
    ],
    highlights: [
      'Two-phase Gulmarg Gondola ascent to Kongdoori & Apharwat ridge viewpoints',
      'Easy pine-forest walk around St. Mary’s stone church and outer circular loop',
      'Tea overlooking Pir Panjal snow bowls after soft morning snow or summer hikes',
    ],
    linkedAttractions: ['gulmarg-apharwat-gondola'],
  },
  {
    id: 'sub-pahalgam',
    slug: 'pahalgam',
    name: 'Pahalgam',
    stateOrCountry: 'Kashmir Valley, Jammu & Kashmir',
    region: 'india',
    isSubLocation: true,
    parentSlug: 'kashmir',
    parentName: 'Kashmir Valley',
    travelInterests: ['Mountains & Treks', 'Spiritual & Wellness'],
    epithet: 'Glacial Lidder River boulders & deodar pine valleys',
    summary:
      'Where the milky-blue Lidder River carves through quiet forested gorges into the meadowed side valleys of Aru and Betaab.',
    description:
      'Set at the confluence of streams flowing from Sheshnag and Kolahoi glaciers, Pahalgam feels markedly calmer and leafier than city hubs. Spend full mornings walking grassy riverbanks in Aru Village, photographing golden autumn chinars in Betaab Valley, and browsing roadside saffron and dry-fruit orchards at Pampore along the highway.',
    bestSeason: 'March to November',
    climateNotes: 'Cool riverside breezes by day; union shuttle vehicles regulate entry into Aru, Betaab, and Chandanwari.',
    idealDuration: '2 Days (within Kashmir Valley itinerary)',
    departureHubs: ['Srinagar', 'New Delhi', 'Mumbai'],
    coordinates: '34.0161° N, 75.3150° E',
    heroImage: MEDIA.uttarakhand,
    fallbackImage: FALLBACK_BY_REGION.mountains,
    gallery: [
      { src: MEDIA.uttarakhand, caption: 'Emerald mountain rivers winding beneath Himalayan fir hillsides' },
      { src: MEDIA.kashmir, caption: 'Clear glacier-fed waters flowing through Kashmir valleys' },
    ],
    highlights: [
      'Betaab Valley timber bridges across Lidder glacier streams',
      'Quiet pasture trails upward through Aru Village hamlet',
      'Pampore autumn saffron plots along the approach corridor from Srinagar',
    ],
    linkedAttractions: ['betaab-valley-lidder-riverside'],
  },
  {
    id: 'sub-sonamarg',
    slug: 'sonamarg',
    name: 'Sonamarg',
    stateOrCountry: 'Kashmir Valley, Jammu & Kashmir',
    region: 'india',
    isSubLocation: true,
    parentSlug: 'kashmir',
    parentName: 'Kashmir Valley',
    travelInterests: ['Mountains & Treks', 'Lakes & Backwaters'],
    epithet: 'The Meadow of Gold beside Sindh River & Thajiwas glaciers',
    summary:
      'An open high-mountain bowl along the Sindh Valley leading toward Thajiwas glacial streams and the dramatic Zoji La pass road.',
    description:
      'Translating to “Meadow of Gold,” Sonamarg sits at 2,800 metres beneath steep limestone spurs and seasonal snow tongues. Day excursions from Srinagar follow the roaring Sindh River up to birchwoods, pony or foot tracks toward Thajiwas Glacier, and high alpine lakes scattered above Baltal.',
    bestSeason: 'May to October (Zoji La opens seasonally May–Nov)',
    climateNotes: 'Heavy winter snow closes upper access between December and March; carry sunblock and fleece in summer.',
    idealDuration: '1 Full Day Excursion or 1 Night (within Kashmir Valley itinerary)',
    departureHubs: ['Srinagar', 'New Delhi'],
    coordinates: '34.3032° N, 75.2932° E',
    heroImage: MEDIA.spiti,
    fallbackImage: FALLBACK_BY_REGION.mountains,
    gallery: [
      { src: MEDIA.spiti, caption: 'Dramatic trans-Himalayan valleys and high river corridors' },
      { src: MEDIA.kashmir, caption: 'Crystal snowmelt streams along the Sindh corridor' },
    ],
    highlights: [
      'Walk or union pony ascent along maple & silver-birch paths to Thajiwas Glacier rim',
      'Sindh River rapids picnic beside snow-sprinkled gravel banks',
      'Zero Point Zoji La seasonal viewpoint (when highway pass is open)',
    ],
    linkedAttractions: ['sonamarg-thajiwas-glacier-trail'],
  },
  {
    id: 'sub-kochi',
    slug: 'kochi',
    name: 'Kochi (Fort Kochi)',
    stateOrCountry: 'Kerala, India',
    region: 'india',
    isSubLocation: true,
    parentSlug: 'kerala',
    parentName: 'Kerala',
    travelInterests: ['Heritage & Culture', 'Culinary & Craft', 'Islands & Beaches'],
    epithet: 'Cantilevered harbour nets, spice godowns & tiled Jew Town lanes',
    summary:
      'A storied Arabian Sea spice port linking Kerala’s cultural arts, timber warehouses in Mattancherry, and quiet seafront promenades.',
    description:
      'Serving as Kerala’s most evocative cultural gateway, Fort Kochi weaves colonial-era Portuguese, Dutch, and Malabar architecture around leafy rain-tree squares. Explore spice auction yards in Mattancherry, watch fishermen haul cantilevered teak nets at dusk along Mahatma Gandhi Beach, and catch an evening Kathakali performance before ascending into Munnar or Alleppey.',
    bestSeason: 'September to March',
    climateNotes: 'Warm maritime breeze year-round (24°C–32°C); monsoon showers bring dramatic harbour skies Jun–Aug.',
    idealDuration: '1 to 2 Days (within Kerala itinerary)',
    departureHubs: ['Mumbai', 'Bengaluru', 'Chennai', 'Kolkata'],
    coordinates: '9.9658° N, 76.2421° E',
    heroImage: MEDIA.kerala,
    fallbackImage: FALLBACK_BY_REGION.kerala,
    gallery: [
      { src: MEDIA.kerala, caption: 'Historic Kerala waterfront & backwater timber vessels' },
      { src: MEDIA.munnar, caption: 'Gateway route climbing from Kochi into Western Ghats tea ridges' },
    ],
    highlights: [
      'Chinese cantilevered fishing nets at Fort Kochi Vasco da Gama Square at dusk',
      'Mattancherry Palace murals & Paradesi Synagogue lane in Jew Town',
      'Pepper, cardamom, and ginger heritage warehouses along Bazaar Road',
    ],
    linkedAttractions: ['fort-kochi-chinese-fishing-nets', 'mattancherry-palace-jew-town-spices'],
  },
]

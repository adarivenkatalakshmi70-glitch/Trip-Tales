import { EXPANDED_INDIA_ATTRACTIONS } from './expandedIndiaAttractions'
import { FEATURED_INDIA_NEW_ATTRACTIONS } from './featuredIndiaCatalog'
import { FALLBACK_BY_REGION, MEDIA } from './mediaAssets'

/**
 * Curated attraction catalog mapped to DESTINATIONS_CATALOG slugs.
 * Every record uses grounded descriptive guidance with zero fabricated reviews, ratings, or live prices.
 */
export const ATTRACTIONS_CATALOG = [
  // 1. Udaipur
  {
    id: 'attr-udaipur-pichola',
    slug: 'lake-pichola-city-palace-precinct',
    destinationSlug: 'udaipur',
    destinationName: 'Udaipur',
    region: 'india',
    name: 'Lake Pichola & City Palace Precinct',
    interest: 'Lakes & Backwaters',
    category: 'Historic Waterfront',
    shortSummary: 'Mewari sandstone courtyards overlooking calm Aravalli waters and the marble pavilions of Jag Mandir.',
    description:
      'Anchoring Udaipur’s old quarter, the City Palace complex rises directly from the eastern edge of Lake Pichola in a layered sequence of jharokhas, peacock mosaic courtyards, and museum galleries. Late-afternoon wooden boat circuits cross calm water past Lake Palace toward Jag Mandir as Aravalli hills soften into warm amber light.',
    bestTimeOfDay: 'Sunrise walk (7:00–9:30 AM) or sunset boat crossing (4:30–6:30 PM)',
    visitDuration: '3 to 4 hours',
    visitorGuidance:
      'Palace entry and lake boat tickets are issued separately at official counters; light walking shoes help across marble and cobblestone ramps.',
    highlights: [
      'Mor Chowk glass inlays and Amar Vilas raised courtyard garden',
      'Gangaur Ghat stone steps quietest just after dawn',
      'View of Jag Niwas and Monsoon Palace across the lake basin',
    ],
    image: MEDIA.udaipur,
    fallbackImage: FALLBACK_BY_REGION.india,
    gallery: [
      { src: MEDIA.udaipur, caption: 'Carved sandstone jharokha overlooking Lake Pichola' },
      { src: MEDIA.jaipur, caption: 'Mewari & Rajputana architectural detailing' },
    ],
  },
  {
    id: 'attr-udaipur-sajjangarh',
    slug: 'sajjangarh-monsoon-palace-ridge',
    destinationSlug: 'udaipur',
    destinationName: 'Udaipur',
    region: 'india',
    name: 'Sajjangarh Monsoon Ridge & Craft Lanes',
    interest: 'Heritage & Culture',
    category: 'Hilltop Overlook & Craft',
    shortSummary: 'An elevated Aravalli crest paired with old-city Pichwai and miniature painting workshops.',
    description:
      'Perched atop Bansdara Peak above Fateh Sagar Lake, the 19th-century Sajjangarh Pavilion frames panoramic views across Udaipur’s linked lakes and wildlife sanctuary slopes. Pair the ridge ascent with unhurried visits to family-run miniature-painting ateliers tucked near Jagdish Temple.',
    bestTimeOfDay: 'Late afternoon before sunset',
    visitDuration: '2.5 hours including ascent',
    visitorGuidance:
      'Sanctuary shuttle vehicles operate from the foothills gate; afternoons carry strong sun between March and June, so carry water and sun protection.',
    highlights: [
      '360-degree view across Fateh Sagar, Pichola, and the Aravalli folds',
      'Stone-pigment brushwork demonstrations in old-city studios',
      'Cooler ridge breezes in late evening hours',
    ],
    image: MEDIA.rajasthan,
    fallbackImage: FALLBACK_BY_REGION.india,
    gallery: [
      { src: MEDIA.rajasthan, caption: 'Golden-hour stone heritage and Aravalli light' },
      { src: MEDIA.udaipur, caption: 'Courtyard arches looking toward Udaipur lakes' },
    ],
  },

  // 2. Jaipur & Jaisalmer
  {
    id: 'attr-amber-fort',
    slug: 'amber-fort-maota-lake-courtyards',
    destinationSlug: 'jaipur-jaisalmer',
    destinationName: 'Jaipur & Jaisalmer',
    region: 'india',
    name: 'Amber Fort & Maota Lake Courtyards',
    interest: 'Heritage & Culture',
    category: 'Hill Fort Complex',
    shortSummary: 'Honey-toned sandstone ramparts rising above Maota Lake with mirrored chambers and stepped gardens.',
    description:
      'Eleven kilometres north of Jaipur’s walled bazaar, Amber Fort blends Rajput fortification with Mughal-era courtyard geometry. Walk past Suraj Pol into Jaleb Chowk, trace the saffron beds of Kesar Kyari floating on Maota Lake below, and linger inside Sheesh Mahal’s hand-cut convex mirrors.',
    bestTimeOfDay: 'Opening hour at 8:00 AM before midday coach arrivals',
    visitDuration: '3 hours',
    visitorGuidance:
      'Ascend on foot via the cobbled Suraj Pol ramp or use regulated fort jeeps; paved inner courtyards stay cooler under morning shade.',
    highlights: [
      'Sheesh Mahal convex mirrorwork & Ganesh Pol frescoes',
      'Maota Lake geometric garden terrace',
      'View along the fortified ridge toward Jaigarh’s watchtowers',
    ],
    image: MEDIA.jaipur,
    fallbackImage: FALLBACK_BY_REGION.india,
    gallery: [
      { src: MEDIA.jaipur, caption: 'Jaipur sandstone arches overlooking terraced gardens' },
      { src: MEDIA.udaipur, caption: 'Classical Rajasthani courtyard stonework' },
    ],
  },
  {
    id: 'attr-sonar-quila',
    slug: 'sonar-quila-living-fort-havelis',
    destinationSlug: 'jaipur-jaisalmer',
    destinationName: 'Jaipur & Jaisalmer',
    region: 'india',
    name: 'Sonar Quila Living Fort & Havelis',
    interest: 'City & Architecture',
    category: 'Living Citadel',
    shortSummary: 'Honey-gold Jurassic sandstone bastions and carved merchant havelis overlooking the Thar horizon.',
    description:
      'Unlike abandoned museum forts, Jaisalmer’s 12th-century Sonar Quila remains home to resident families, Jain temple courtyards, and spice merchants inside tight curving lanes. Outside the fort walls, Patwon Ki Haveli showcases intricate filigree jali screens designed to filter desert heat.',
    bestTimeOfDay: 'Morning haveli walk & cannon-point sunset',
    visitDuration: 'Half day',
    visitorGuidance:
      'Stay mindful of water conservation inside the living fort heritage structure; hire an accredited local walker to locate centuries-old Jain manuscript libraries.',
    highlights: [
      'Carved yellow sandstone facades at Patwon Ki Haveli',
      'Intricately sculpted Dilwara-style pillars inside Fort Jain temples',
      'Thar Desert horizon views from Western Bastion walkways',
    ],
    image: MEDIA.rajasthan,
    fallbackImage: FALLBACK_BY_REGION.india,
    gallery: [
      { src: MEDIA.rajasthan, caption: 'Warm Thar desert horizons beside golden sandstone' },
      { src: MEDIA.jaipur, caption: 'Ornate Rajasthani arched balconies' },
    ],
  },

  // 3. Kashmir Valley
  {
    id: 'attr-dal-lake',
    slug: 'dal-lake-shikara-nishat-bagh',
    destinationSlug: 'kashmir',
    destinationName: 'Kashmir Valley',
    region: 'india',
    name: 'Dal Lake Shikara & Nishat Bagh',
    interest: 'Lakes & Backwaters',
    category: 'Lake & Mughal Garden',
    shortSummary: 'Dawn wooden shikara circuits past floating vegetable markets and terraced Zabarwan hillside gardens.',
    description:
      'Srinagar wakes quietly before daybreak on Dal Lake, when long-tail wooden boats trade produce beside willow groves and carved cedar houseboats. Later in the morning, terraced Mughal gardens—Nishat Bagh and Shalimar—frame twelve levels of fountains and ancient chinar trees below Zabarwan peaks.',
    bestTimeOfDay: '5:30 AM for floating market; 9:30 AM for Mughal terraces',
    visitDuration: '3 to 4 hours',
    visitorGuidance:
      'Dress in warm outer layers even in summer mornings on open water; agree official union shikara route rates at the ghat board beforehand.',
    highlights: [
      'Char Chinar willow island & Hazratbal shoreline vistas',
      'Twelve-terrace Nishat Bagh facing snow-dusted ridges',
      'Artisan walnut-wood and papier-mache craft stops along Nigeen canal',
    ],
    image: MEDIA.kashmir,
    fallbackImage: FALLBACK_BY_REGION.mountains,
    gallery: [
      { src: MEDIA.kashmir, caption: 'Dawn shikara glide across calm Dal Lake waters' },
      { src: MEDIA.himachal, caption: 'Alpine coniferous slopes of the western Himalaya' },
    ],
  },
  {
    id: 'attr-pahalgam-valleys',
    slug: 'betaab-valley-lidder-riverside',
    destinationSlug: 'kashmir',
    destinationName: 'Kashmir Valley',
    region: 'india',
    name: 'Betaab Valley & Lidder Riverside',
    interest: 'Mountains & Treks',
    category: 'Alpine Valley',
    shortSummary: 'Glacial emerald streams lined by deodar forests and open grazing meadows outside Pahalgam.',
    description:
      'Carved by the snow-fed Lidder River as it descends from Sheshnag and Kolahoi glaciers, Pahalgam’s side valleys—Betaab and Aru—offer gentle riverside footpaths framed by towering fir trees. Autumn washes the poplar rows in burnt saffron, while summer brings shepherds down high pastures.',
    bestTimeOfDay: 'Morning light between 8:30 AM and 1:00 PM',
    visitDuration: 'Half day excursion from Pahalgam',
    visitorGuidance:
      'Local Pahalgam union cabs are mandatory for Betaab, Aru, and Chandanwari circuits beyond main town; snow clearance determines winter road access.',
    highlights: [
      'Timber footbridges across clear glacial Lidder rapids',
      'Meadow trails connecting Aru Village to pine ridge lookouts',
      'Optional pony tracks regulated at union counters',
    ],
    image: MEDIA.himachal,
    fallbackImage: FALLBACK_BY_REGION.mountains,
    gallery: [
      { src: MEDIA.himachal, caption: 'Cedar and fir hillsides across Himalayan valleys' },
      { src: MEDIA.kashmir, caption: 'Clear mountain waterways of Kashmir' },
    ],
  },

  // 4. Himachal & Spiti
  {
    id: 'attr-key-gompa',
    slug: 'key-gompa-spiti-river-panorama',
    destinationSlug: 'himachal-spiti',
    destinationName: 'Himachal & Spiti',
    region: 'india',
    name: 'Key Gompa & Spiti River Panorama',
    interest: 'Spiritual & Wellness',
    category: 'High-Altitude Monastery',
    shortSummary: 'A thousand-year-old whitewashed Tibetan Buddhist fortress monastery stacked atop a 4,166 m cone.',
    description:
      'Rising like a honeycombed citadel above the braided grey channels of the Spiti River near Kaza, Key Gompa is the largest Buddhist learning centre in Spiti Valley. Climb past prayer-wheel corridors into butter-lamp assembly halls, then sip salted butter tea overlooking wind-sculpted trans-Himalayan ridges.',
    bestTimeOfDay: 'Morning prayer hours (8:00–11:00 AM)',
    visitDuration: '2 hours',
    visitorGuidance:
      'Acclimatise gradually via Kinnaur or Shimla rather than rushing over Kunzum Pass; carry sunscreen, windproof fleece, and remove footwear before shrine halls.',
    highlights: [
      'Elevated lookout bend capturing all levels of the fortified monastery',
      'Centuries-old thangka scrolls and musical instruments room',
      'Short onward drive to Kibber and Chicham suspension bridge',
    ],
    image: MEDIA.spiti,
    fallbackImage: FALLBACK_BY_REGION.mountains,
    gallery: [
      { src: MEDIA.spiti, caption: 'Whitewashed Key Monastery overlooking the Spiti riverbed' },
      { src: MEDIA.ladakh, caption: 'Trans-Himalayan ridge monasteries' },
    ],
  },
  {
    id: 'attr-old-manali',
    slug: 'hidimba-cedar-sanctuary-old-manali',
    destinationSlug: 'himachal-spiti',
    destinationName: 'Himachal & Spiti',
    region: 'india',
    name: 'Hidimba Cedar Sanctuary & Old Manali',
    interest: 'Mountains & Treks',
    category: 'Heritage Grove & Ridge Trail',
    shortSummary: 'Pagoda-roofed deodar woodwork in Dhungri forest linked to orchard trails across Manalsu Nallah.',
    description:
      'Dating back to 1553, the four-tiered Hidimba Devi Temple rests inside Dhungri Van Vihar beneath towering Himalayan cedars. From the temple grove, follow stone footpaths toward Old Manali’s apple orchards, traditional kath-kuni timber homes, and riverfront cafés humming beside mountain rapids.',
    bestTimeOfDay: 'Early morning quiet under forest canopy',
    visitDuration: '2 to 3 hours on foot',
    visitorGuidance:
      'Walkable via quiet forest lanes from Mall Road; wear grip shoes in monsoon or winter frost when cedar needle paths grow slick.',
    highlights: [
      'Hand-carved wooden reliefs framing Hidimba’s pagoda doorway',
      'Tall deodar forest walks connecting Dhungri to Manu Temple',
      'Kath-kuni stone-and-timber architecture in Old Manali',
    ],
    image: MEDIA.himachal,
    fallbackImage: FALLBACK_BY_REGION.mountains,
    gallery: [
      { src: MEDIA.himachal, caption: 'Timber lodge and cedar ridges in Himachal Pradesh' },
      { src: MEDIA.spiti, caption: 'Higher Himalayan valleys north of Rohtang' },
    ],
  },

  // 5. Ladakh
  {
    id: 'attr-pangong-tso',
    slug: 'pangong-tso-high-altitude-lake',
    destinationSlug: 'ladakh',
    destinationName: 'Ladakh',
    region: 'india',
    name: 'Pangong Tso High-Altitude Lake',
    interest: 'Lakes & Backwaters',
    category: 'Endorheic Alpine Lake',
    shortSummary: 'Mineral-rich turquoise waters stretching 134 km at 4,225 m beneath bare saffron mountains.',
    description:
      'Reached via Chang La pass after two full days acclimatising in Leh, Pangong Tso shifts through cerulean, cobalt, and slate within minutes as high-altitude clouds drift past. Dawn turns the still eastern shoreline mirror-flat before brisk afternoon mountain winds raise whitecaps.',
    bestTimeOfDay: 'Sunrise along Merak or Spangmik shoreline',
    visitDuration: 'Overnight stay or full-day loop from Leh',
    visitorGuidance:
      'Inner Line Permit (or registered Ladakh pass declaration) is required; hydrate steadily, avoid strenuous exertion at 4,225 m, and carry thermals year-round.',
    highlights: [
      'Ever-changing azure gradients framed by Changchenmo peaks',
      'Seasonal migratory Brahminy ducks along quiet bays near Man and Merak',
      'Dark-sky stargazing once evening winds calm',
    ],
    image: MEDIA.pangong,
    fallbackImage: FALLBACK_BY_REGION.mountains,
    gallery: [
      { src: MEDIA.pangong, caption: 'Pangong Tso turquoise expanse framed by Ladakh peaks' },
      { src: MEDIA.ladakh, caption: 'Ladakhi monastery overlooking upper Indus ridges' },
    ],
  },
  {
    id: 'attr-thiksey-monastery',
    slug: 'thiksey-monastery-morning-chants',
    destinationSlug: 'ladakh',
    destinationName: 'Ladakh',
    region: 'india',
    name: 'Thiksey Monastery Morning Chants',
    interest: 'Spiritual & Wellness',
    category: 'Indus Valley Gompa',
    shortSummary: 'Twelve-storey Gelugpa monastery overlooking Leh valley fields, famed for its Maitreya shrine.',
    description:
      'Stepping up a rocky bluff eighteen kilometres east of Leh, Thiksey’s red and white walls echo the silhouette of Lhasa’s Potala Palace. Visitors arriving shortly after sunrise can witness monks chanting morning prayers accompanied by long brass dungchen horns across the Indus plain.',
    bestTimeOfDay: '6:30–9:00 AM for morning assembly prayers',
    visitDuration: '2 hours',
    visitorGuidance:
      'Sit respectfully in designated areas during chanting and refrain from flash photography; the monastery tea room on the lower terrace serves simple breakfast.',
    highlights: [
      'Two-storey gilded Maitreya Buddha statue crafted in 1970',
      'Terrace rooftop overlooking irrigated barley fields along the Indus',
      'Sacred Assembly Hall murals and manuscript courtyard',
    ],
    image: MEDIA.ladakh,
    fallbackImage: FALLBACK_BY_REGION.mountains,
    gallery: [
      { src: MEDIA.ladakh, caption: 'Monastery hillside overlooking Ladakh’s Indus valley' },
      { src: MEDIA.pangong, caption: 'High-altitude lake east of Leh' },
    ],
  },

  // 6. Meghalaya
  {
    id: 'attr-living-root-bridge',
    slug: 'nongriat-double-decker-living-root-bridge',
    destinationSlug: 'meghalaya',
    destinationName: 'Meghalaya',
    region: 'india',
    name: 'Nongriat Double-Decker Living Root Bridge',
    interest: 'Mountains & Treks',
    category: 'Bio-Engineered Heritage Trail',
    shortSummary: 'Two-tiered Umshiang suspension bridges hand-guided over generations from Ficus elastica roots.',
    description:
      'Descending more than 3,000 stone steps from Tyrna village into a warm subtropical gorge reveals Khasi bio-architecture found nowhere else outside Meghalaya. Aerial roots of ancient rubber fig trees are woven patiently across roaring turquoise streams to grow stronger each monsoon.',
    bestTimeOfDay: 'Early 7:00 AM start from Tyrna before midday humidity rises',
    visitDuration: '4 to 6 hours round trip (or overnight village stay)',
    visitorGuidance:
      'Strong knees and high-traction footwear are essential for steep wet steps; engage a registered local Khasi villager guide at Tyrna and carry cash.',
    highlights: [
      'Twin stacked living spans crossing Umshiang forest waters',
      'Crystal-clear natural rock pools along the upstream Rainbow Falls trail',
      'Suspended wire footbridges spanning misty Khasi gorges',
    ],
    image: MEDIA.meghalaya,
    fallbackImage: FALLBACK_BY_REGION.india,
    gallery: [
      { src: MEDIA.meghalaya, caption: 'Moss-draped living root bridge spanning forest waters' },
    ],
  },
  {
    id: 'attr-dawki-umngot',
    slug: 'umngot-river-dawn-waters-dawki',
    destinationSlug: 'meghalaya',
    destinationName: 'Meghalaya',
    region: 'india',
    name: 'Umngot River Dawn Waters at Dawki',
    interest: 'Lakes & Backwaters',
    category: 'Clear Gorge River',
    shortSummary: 'Winter-clear emerald riverwaters in Shnongpdeng where wooden skiffs appear suspended over pebbles.',
    description:
      'At the southern fringe of the Jaintia Hills, the Umngot River slows through Shnongpdeng and Dawki into calm pools famous across India for their glass-like clarity between November and March. Drift upstream past smooth boulders in handcrafted wooden country boats away from busy roadside crowds.',
    bestTimeOfDay: '7:30–10:30 AM when sun angles illuminate riverbed stones',
    visitDuration: '2.5 to 3 hours',
    visitorGuidance:
      'Note that monsoon rains (May–September) turn the river silty; Shnongpdeng upstream offers quieter boarding ghats than the lower Dawki bridge.',
    highlights: [
      'Crystal clarity showing layered riverbed cobbles 15 feet deep in winter',
      'Gentle kayaking and cliffside suspension bridge walks at Shnongpdeng',
      'Day link with Mawlynnong village ridge',
    ],
    image: MEDIA.meghalaya,
    fallbackImage: FALLBACK_BY_REGION.india,
    gallery: [
      { src: MEDIA.meghalaya, caption: 'Lush East Khasi and Jaintia river gorge scenery' },
    ],
  },

  // 7. Kerala
  {
    id: 'attr-alleppey-backwaters',
    slug: 'alleppey-backwater-canals-kettuvallam',
    destinationSlug: 'kerala',
    destinationName: 'Kerala',
    region: 'india',
    name: 'Alleppey Backwater Canals & Kettuvallam',
    interest: 'Lakes & Backwaters',
    category: 'Tidal Canal Network',
    shortSummary: 'Coir-bound rice barges drifting beside emerald paddy bunds and coconut-shaded village waterways.',
    description:
      'Across Kuttanad’s below-sea-level wetland delta, life moves along narrow canals linking Vembanad Lake to toddy shops, coir looms, and shoreline chapels. Slow cruises in traditional timber kettuvallams pause overnight beside quiet paddy banks while morning canoes slip into reed channels where wide boats cannot enter.',
    bestTimeOfDay: 'Dawn canoe glide (6:30–8:30 AM) & late-afternoon canal cruise',
    visitDuration: 'Overnight barge stay or 4-hour shikara circuit',
    visitorGuidance:
      'Book certified Kerala Tourism clean-energy or docked-by-dusk barges so generators switch off cleanly; pack cotton clothing and insect repellent.',
    highlights: [
      'Low-lying Kuttanad rice fields below lake water level',
      'Early-morning narrow-channel country boat paddles',
      'Freshly cooked Malabar coastal dishes onboard',
    ],
    image: MEDIA.kerala,
    fallbackImage: FALLBACK_BY_REGION.india,
    gallery: [
      { src: MEDIA.kerala, caption: 'Wooden kettuvallam gliding across palm-fringed backwaters' },
      { src: MEDIA.munnar, caption: 'Western Ghats misty hills east of the coast' },
    ],
  },
  {
    id: 'attr-munnar-tea-ridges',
    slug: 'tea-estate-ridges-munnar',
    destinationSlug: 'kerala',
    destinationName: 'Kerala',
    region: 'india',
    name: 'Tea Estate Ridges of Munnar',
    interest: 'Mountains & Treks',
    category: 'Cloud-Forest Tea Hills',
    shortSummary: 'Sculpted high-range tea slopes wrapped in morning mist across the Kannan Devan hills.',
    description:
      'At 1,600 metres in the Western Ghats, Munnar’s rolling estates wrap cleanly around shola forests and granite peaks. Guided sunrise ridges past Lakshmi and Kolukkumalai slopes reward early risers with mist drifting between clipped Camellia bushes and warm tastings at historic orthodox tea factories.',
    bestTimeOfDay: 'Sunrise (6:00–9:00 AM) before valley clouds thicken',
    visitDuration: 'Half day ridge walk & factory tour',
    visitorGuidance:
      'Tea factories typically close on Mondays; wear walking shoes for red-earth estate tracks and pack a light rain layer between June and November.',
    highlights: [
      'High-elevation sunrise panoramas above shola cloud decks',
      'Guided orthodox leaf-rolling & tea tasting sessions',
      'Seasonal Nilgiri tahr sightings around Eravikulam slopes (closed Feb–Mar calving)',
    ],
    image: MEDIA.munnar,
    fallbackImage: FALLBACK_BY_REGION.mountains,
    gallery: [
      { src: MEDIA.munnar, caption: 'Emerald Western Ghats tea slopes draped in mist' },
      { src: MEDIA.kerala, caption: 'Coastal backwaters hours down from the highlands' },
    ],
  },

  // 8. Goa
  {
    id: 'attr-palolem-backwaters',
    slug: 'palolem-crescent-backwater-kayaks',
    destinationSlug: 'goa',
    destinationName: 'Goa',
    region: 'india',
    name: 'Palolem Crescent & Backwater Kayaks',
    interest: 'Islands & Beaches',
    category: 'Protected Bay & Estuary',
    shortSummary: 'Gentle horseshoe shoreline tucked beside rocky headlands and mangrove tidal creeks.',
    description:
      'Sheltered by twin granite headlands at South Goa’s Canacona coast, Palolem keeps calmer waters than surf-heavy northern beaches. Beyond the curved palm fringe, morning kayak paddles follow quiet mangrove backwaters into Butterfly and Honeymoon coves framed by Western Ghats forest.',
    bestTimeOfDay: 'Sunrise kayak (7:00 AM) or late-afternoon shoreline walk',
    visitDuration: '3 hours to full relaxed day',
    visitorGuidance:
      'Temporary beach shacks dismantle before June monsoon and rebuild in late October; check tide schedules before crossing sandbars near Conco Island.',
    highlights: [
      'Flat early-morning bay ideal for relaxed kayaking',
      'Shaded mangrove creek paddling away from beach crowds',
      'Quiet sunset views from southern headland rocks',
    ],
    image: MEDIA.goa,
    fallbackImage: FALLBACK_BY_REGION.beach,
    gallery: [
      { src: MEDIA.goa, caption: 'Palolem Crescent bay framed by swaying palms' },
    ],
  },
  {
    id: 'attr-fontainhas-quarter',
    slug: 'fontainhas-latin-quarter-reis-magos',
    destinationSlug: 'goa',
    destinationName: 'Goa',
    region: 'india',
    name: 'Fontainhas Latin Quarter & Reis Magos',
    interest: 'Heritage & Culture',
    category: 'Coastal Heritage Quarter',
    shortSummary: 'Ochre, indigo, and terracotta lime-washed lanes in Panaji paired with Mandovi river bastions.',
    description:
      'Tucked below Altinho Hill above the Ourem Creek, Fontainhas preserves 18th- and 19th-century Indo-Portuguese residences with oyster-shell window panes, wrought-iron balconies, and neighbourhood wood-fired bakeries. Cross the Mandovi to Reis Magos Fort for calm estuary views.',
    bestTimeOfDay: 'Morning heritage walk (8:00–10:30 AM)',
    visitDuration: '2.5 hours',
    visitorGuidance:
      'Fontainhas is a living residential neighbourhood—walk quietly, respect private doorways when photographing, and skip midday sun.',
    highlights: [
      'Restored lime-plaster homes painted in seasonal mineral hues',
      'Wood-fired poee bakeries and Goan tile workshops',
      'Mandovi river mouth panorama from Reis Magos ramparts',
    ],
    image: MEDIA.goa,
    fallbackImage: FALLBACK_BY_REGION.beach,
    gallery: [
      { src: MEDIA.goa, caption: 'Warm coastal Goan light across South Goa horizons' },
    ],
  },

  // 9. Sikkim & Darjeeling
  {
    id: 'attr-darjeeling-tea-loop',
    slug: 'himalayan-tea-estates-batasia-loop',
    destinationSlug: 'sikkim-darjeeling',
    destinationName: 'Sikkim & Darjeeling',
    region: 'india',
    name: 'Himalayan Tea Estates & Batasia Loop',
    interest: 'Alpine & Rail',
    category: 'Heritage Rail & Estates',
    shortSummary: 'First-flush misty estates and spiral narrow-gauge tracks facing Kanchenjunga’s dawn ridge.',
    description:
      'Across Darjeeling’s steep green spurs, first-flush springs bring tender silver-tipped leaves to Happy Valley and Makaibari estates. Just outside town, the UNESCO-listed Darjeeling Himalayan Railway curves around Batasia Loop, opening unobstructed morning views toward Kanchenjunga’s 8,586-metre massif.',
    bestTimeOfDay: 'Clear autumn/spring dawns (6:30–9:30 AM)',
    visitDuration: 'Half day',
    visitorGuidance:
      'Pre-book steam or diesel Joy Ride seats well ahead in spring and October; mountain mist closes ridge visibility rapidly after mid-morning.',
    highlights: [
      'Spiral narrow-gauge loop framing Kanchenjunga on clear mornings',
      'Organic tea garden tastings at century-old heritage estates',
      'Artisanal Tibetan bakeries and quiet pine walks around Observatory Hill',
    ],
    image: MEDIA.sikkim,
    fallbackImage: FALLBACK_BY_REGION.mountains,
    gallery: [
      { src: MEDIA.sikkim, caption: 'Misty Eastern Himalayan ridges spanning Sikkim and Darjeeling' },
    ],
  },
  {
    id: 'attr-rumtek-tsomgo',
    slug: 'rumtek-tsomgo-high-ridge',
    destinationSlug: 'sikkim-darjeeling',
    destinationName: 'Sikkim & Darjeeling',
    region: 'india',
    name: 'Rumtek & Tsomgo High Ridge',
    interest: 'Spiritual & Wellness',
    category: 'Monastic Precinct & Glacial Lake',
    shortSummary: 'Prayer-flag hillsides outside Gangtok climbing toward seasonal alpine snowline at Tsomgo.',
    description:
      'Across forested valleys from Gangtok, Rumtek Dharma Chakra Centre anchors Sikkim’s Kagyu monastic tradition in courtyards painted with mineral pigments. On a separate East Sikkim climb, winding roads ascend past rhododendron slopes to Tsomgo’s oval glacial lake at 3,753 metres.',
    bestTimeOfDay: 'Morning ascent (7:30–11:30 AM) before high-pass fog',
    visitDuration: 'Half day per sector',
    visitorGuidance:
      'Protected Area Permits (PAP) via registered Sikkim tour operators are required for Tsomgo Lake with passport-size photos and valid Indian photo ID.',
    highlights: [
      'Ornate woodwork and courtyard prayer wheels at Rumtek Monastery',
      'Glacial Tsomgo Lake changing from mirror water to winter ice',
      'Springtime wild rhododendron blooms along East Sikkim spurs',
    ],
    image: MEDIA.sikkim,
    fallbackImage: FALLBACK_BY_REGION.mountains,
    gallery: [
      { src: MEDIA.sikkim, caption: 'Eastern Himalayan prayer flags and forest valley views' },
    ],
  },

  // 10. Andaman Islands
  {
    id: 'attr-radhanagar-reef',
    slug: 'radhanagar-shoreline-elephant-coral-reef',
    destinationSlug: 'andaman',
    destinationName: 'Andaman',
    region: 'india',
    name: 'Radhanagar Shoreline & Elephant Coral Reef',
    interest: 'Islands & Beaches',
    category: 'Island Coast & Coral Reserve',
    shortSummary: 'Powder-white sand bordered by tropical mahua trees alongside clear shallow snorkelling reefs.',
    description:
      'On Swaraj Dweep (Havelock Island), Radhanagar Beach pairs calm Andaman Sea swells with a backdrop of towering rainforest canopy untouched by commercial beachfront clutter. Across the island’s north cove, Elephant Beach’s sheltered coral gardens reveal brain corals and reef fish just offshore.',
    bestTimeOfDay: '7:30–10:30 AM at Elephant Reef; 4:30 PM at Radhanagar for sunset',
    visitDuration: 'Half day per cove',
    visitorGuidance:
      'No plastic bottles are permitted past Elephant Beach forest checkpoints; never touch live coral formations and observe lifeguards’ swim boundaries.',
    highlights: [
      'Two-kilometre crescent beach backed by dense rainforest',
      'Guided morning reef snorkelling off calm shallow banks',
      'Bioluminescence sightings on moonless nights near mangrove creeks',
    ],
    image: MEDIA.andaman,
    fallbackImage: FALLBACK_BY_REGION.beach,
    gallery: [
      { src: MEDIA.andaman, caption: 'Turquoise lagoon waters and forested coves of Havelock Island' },
    ],
  },
  {
    id: 'attr-neil-coral-bridge',
    slug: 'neil-island-natural-coral-bridge',
    destinationSlug: 'andaman',
    destinationName: 'Andaman',
    region: 'india',
    name: 'Neil Island Natural Coral Bridge',
    interest: 'Islands & Beaches',
    category: 'Tidal Reef & Rural Island',
    shortSummary: 'Low-tide intertidal rock arches and quiet cycling lanes across Shaheed Dweep.',
    description:
      'Smaller and unhurried compared to Havelock, Shaheed Dweep (Neil Island) moves at bicycle pace past banana groves and vegetable fields. At Laxmanpur Beach No. 2, receding low tides uncover tide pools teeming with starfish and sea cucumbers beside a natural fossilised coral arch.',
    bestTimeOfDay: 'Strictly synced to daily low-tide window',
    visitDuration: '2 hours on rocky reef shelf',
    visitorGuidance:
      'Sturdy closed-toe water shoes are essential over razor-sharp dead coral limestone; confirm exact low-tide hours locally before setting out.',
    highlights: [
      'Twin limestone coral arches sculpted by Bay of Bengal tides',
      'Shallow rock pools filled with reef fauna at low water',
      'Sunset headland views at Laxmanpur Beach No. 1',
    ],
    image: MEDIA.andaman,
    fallbackImage: FALLBACK_BY_REGION.beach,
    gallery: [
      { src: MEDIA.andaman, caption: 'Calm emerald Andaman shallows off island coasts' },
    ],
  },

  // 11. Uttarakhand
  {
    id: 'attr-valley-of-flowers',
    slug: 'valley-of-flowers-alpine-meadow-trails',
    destinationSlug: 'uttarakhand',
    destinationName: 'Uttarakhand',
    region: 'india',
    name: 'Valley of Flowers & Alpine Meadow Trails',
    interest: 'Mountains & Treks',
    category: 'UNESCO Alpine Sanctuary',
    shortSummary: 'Glacial Chamoli valley bursting with hundreds of wild Himalayan flora species during late summer.',
    description:
      'Accessible on foot from Ghangaria above Govindghat, the Pushpawati River winds through an amphitheatre of sheer rock walls carpeted with blue poppies, cobra lilies, and Brahma Kamal between July and September. Trails stay day-use only, preserving fragile alpine habitat.',
    bestTimeOfDay: 'Early 6:30 AM entry from Ghangaria (sanctuary closes mid-afternoon)',
    visitDuration: 'Full day hike (8–10 km return)',
    visitorGuidance:
      'Open strictly seasonally (typically June to early October depending on snow melt); waterproof layers and trekking poles are helpful on wet stone paths.',
    highlights: [
      'Peak seasonal wildflower blooms in late July and August',
      'Glacial waterfalls feeding the Pushpawati Gorge',
      'Adjacent steep ascent to high-altitude Hemkund Sahib',
    ],
    image: MEDIA.uttarakhand,
    fallbackImage: FALLBACK_BY_REGION.mountains,
    gallery: [
      { src: MEDIA.uttarakhand, caption: 'Sacred mountain river valley across Garhwal Uttarakhand' },
    ],
  },
  {
    id: 'attr-rishikesh-ganga',
    slug: 'ganga-aarti-rishikesh-cedar-ridges',
    destinationSlug: 'uttarakhand',
    destinationName: 'Uttarakhand',
    region: 'india',
    name: 'Ganga Aarti at Rishikesh & Cedar Ridges',
    interest: 'Spiritual & Wellness',
    category: 'Riverfront & Foothill Ashrams',
    shortSummary: 'Glacial green river rapids breaking out of Shivalik hills past evening brass-lamp chants.',
    description:
      'Where the Ganga leaves narrow Himalayan gorges at Rishikesh, quiet pebbled riverbanks above Shivpuri shift into suspension bridges, classical yoga halls, and dusk oil-lamp ceremonies at Parmarth Niketan and Triveni Ghat. Pine trails climb rapidly toward Neer Garh and Kunjapuri ridge.',
    bestTimeOfDay: 'Sunrise riverside yoga & 5:30 PM twilight aarti',
    visitDuration: 'Evening ceremony or full foothills day',
    visitorGuidance:
      'Footbridges experience heavy pedestrian peaks around dusk; book certified operators only for river rafting outside monsoon suspension months.',
    highlights: [
      'Dusk choral chants & leaf-boat lamps on Triveni Ghat',
      'Shivalik forest hikes up to Kunjapuri sunrise viewpoint',
      'Traditional Ayurvedic & breathwork mornings above Tapovan',
    ],
    image: MEDIA.uttarakhand,
    fallbackImage: FALLBACK_BY_REGION.mountains,
    gallery: [
      { src: MEDIA.uttarakhand, caption: 'Himalayan river valley framed by forested Uttarakhand hills' },
    ],
  },

  // 12. Varanasi
  {
    id: 'attr-dashashwamedh-ghat',
    slug: 'dashashwamedh-ghat-sunrise-boat-procession',
    destinationSlug: 'varanasi',
    destinationName: 'Varanasi',
    region: 'india',
    name: 'Dashashwamedh Ghat & Sunrise Boat Procession',
    interest: 'Spiritual & Wellness',
    category: 'Sacred Crescent Riverfront',
    shortSummary: 'Three thousand years of riverfront ritual gliding past 84 stone ghats at dawn and dusk.',
    description:
      'Varanasi’s crescent riverfront awakens long before sunrise as hand-rowed timber boats push off from Assi Ghat toward Manikarnika. Musicians practise classical ragas on stone landings, swimmers greet the first sun over the eastern sandbank, and dusk converges in synchronised brass lamps at Dashashwamedh.',
    bestTimeOfDay: '5:30 AM dawn boat row; 6:00 PM evening Ganga Aarti',
    visitDuration: '2.5 hours morning; 1.5 hours dusk',
    visitorGuidance:
      'Refrain from photographing cremation rituals at Manikarnika or Harishchandra Ghats; engage licensed boatmen for serene non-motorised dawn rowing.',
    highlights: [
      'Dawn panoramic sweep across Kashi’s 84 sandstone ghats',
      'Evening multi-tier brass-lamp ritual accompanied by temple bells',
      'Labyrinthine old galis serving morning kachori-sabzi and malaiyyo (winter)',
    ],
    image: MEDIA.varanasi,
    fallbackImage: FALLBACK_BY_REGION.india,
    gallery: [
      { src: MEDIA.varanasi, caption: 'Sandstone riverfront ghats glowing over the Ganga at Varanasi' },
    ],
  },
  {
    id: 'attr-sarnath-weavers',
    slug: 'sarnath-stupa-banarasi-weaving-quarter',
    destinationSlug: 'varanasi',
    destinationName: 'Varanasi',
    region: 'india',
    name: 'Sarnath Stupa & Banarasi Weaving Quarter',
    interest: 'Culinary & Craft',
    category: 'Buddhist Heritage & Loom Craft',
    shortSummary: 'Ancient brick stupa gardens paired with handloom silk brocade ateliers in Madanpura.',
    description:
      'Ten kilometres northeast of Varanasi’s riverfront, Sarnath’s landscaped deer park preserves Dhamek Stupa and the Lion Capital of Ashoka in tranquil calm. Returning into old-city weaving lanes reveals generations-old pit looms weaving real zari floral kadhwa motifs in silk.',
    bestTimeOfDay: 'Morning calm at Sarnath; afternoon loom studio visit',
    visitDuration: 'Half day combined circuit',
    visitorGuidance:
      'Sarnath Archaeological Museum closes on Fridays; request authentic Handloom Mark verification when exploring silk craft workshops.',
    highlights: [
      '5th-century carved stone bands wrapping Dhamek Stupa',
      'Polished Mauryan sandstone Lion Capital at Sarnath Museum',
      'Live jacquard punch-card and handloom silk weaving demonstrations',
    ],
    image: MEDIA.varanasi,
    fallbackImage: FALLBACK_BY_REGION.india,
    gallery: [
      { src: MEDIA.varanasi, caption: 'Heritage stone architecture along Varanasi’s sacred arc' },
    ],
  },

  // 13. Hampi
  {
    id: 'attr-vittala-temple',
    slug: 'vittala-temple-complex-stone-chariot',
    destinationSlug: 'hampi',
    destinationName: 'Hampi',
    region: 'india',
    name: 'Vittala Temple Complex & Stone Chariot',
    interest: 'Heritage & Culture',
    category: 'UNESCO Vijayanagara Monument',
    shortSummary: 'Sixteenth-century granite temple pavilion housing the iconic sculpted Stone Chariot and musical pillars.',
    description:
      'Standing beside the boulder-strewn southern bank of the Tungabhadra River, the Vittala Temple embodies the sculptural peak of Vijayanagara stonework. Its courtyard Stone Chariot carved from interlocking granite blocks faces the Maha Mandapa’s 56 clustered colonnettes sculpted for resonance.',
    bestTimeOfDay: '7:30–10:30 AM before granite pavements heat up',
    visitDuration: '2.5 hours',
    visitorGuidance:
      'Electric buggies run from Kamalapura ticket parking to the riverside heritage path; keep shoes or thick socks handy for sun-warmed stone courtyards.',
    highlights: [
      'Gilded Vijayanagara Stone Chariot shrine dedicated to Garuda',
      'Riverside stone colonnades overlooking ruined Bazaar streets',
      'Nearby King’s Balance granite arch along the Tungabhadra path',
    ],
    image: MEDIA.hampi,
    fallbackImage: FALLBACK_BY_REGION.india,
    gallery: [
      { src: MEDIA.hampi, caption: 'Sculpted granite Stone Chariot of Vittala Temple, Hampi' },
    ],
  },
  {
    id: 'attr-matanga-hill',
    slug: 'matanga-hill-boulder-sunrise-tungabhadra',
    destinationSlug: 'hampi',
    destinationName: 'Hampi',
    region: 'india',
    name: 'Matanga Hill Boulder Sunrise & Tungabhadra',
    interest: 'City & Architecture',
    category: 'Granite Ridge & Coracle River',
    shortSummary: 'Panoramic boulder ascent above Virupaksha Gopuram and round bamboo coracle rides along the river.',
    description:
      'A thirty-minute climb up cut granite steps leads to Matanga Hill, Hampi’s central vantage point overlooking banana plantations, ruined bazaar colonnades, and golden boulder piles stretching to the horizon. Down below, round woven bamboo coracles drift quietly between submerged river shrines.',
    bestTimeOfDay: '5:45 AM sunrise climb; late afternoon along Hemakuta Hill',
    visitDuration: '3 hours',
    visitorGuidance:
      'Carry a headlamp for pre-dawn rock steps and wear grippy shoes; avoid wet monsoon boulders when moss grows slick.',
    highlights: [
      '360-degree sunrise vista over Virupaksha Temple and Vittala ruins',
      'Evening light across Hemakuta’s twin-storey granite mandapas',
      'Calm coracle river crossings beside Achyutaraya Temple valley',
    ],
    image: MEDIA.hampi,
    fallbackImage: FALLBACK_BY_REGION.india,
    gallery: [
      { src: MEDIA.hampi, caption: 'Warm Vijayanagara granite carvings in morning sun' },
    ],
  },

  // 14. Japan
  {
    id: 'attr-higashiyama-kyoto',
    slug: 'higashiyama-wooden-alleys-kiyomizudera',
    destinationSlug: 'japan',
    destinationName: 'Japan',
    region: 'international',
    name: 'Higashiyama Wooden Alleys & Kiyomizu-dera',
    interest: 'Heritage & Culture',
    category: 'Preserved Machiya District',
    shortSummary: 'Slate-paved temple slopes lined by cedar teahouses, potter kilns, and cantilevered wooden verandas.',
    description:
      'From the five-tiered Yasaka Pagoda up Ninenzaka and Sannenzaka slopes toward Kiyomizu-dera’s nail-free timber terrace, Higashiyama preserves Kyoto’s slow architectural rhythm. Early mornings before shop shutters rise reveal quiet stone lanterns and mist drifting through hillside Japanese maples.',
    bestTimeOfDay: '6:30–9:00 AM before tour groups arrive',
    visitDuration: '3 hours unhurried walk',
    visitorGuidance:
      'Follow local Kyoto etiquette by keeping photography away from private geiko pathways and discarding no litter along heritage alleys.',
    highlights: [
      'Kiyomizu-dera wooden stage cantilevered above cedar foliage',
      'Sannenzaka stepped stone lanes & ceramic workshops',
      'Lantern-lit dusk views around Kodai-ji gardens',
    ],
    image: MEDIA.kyoto,
    fallbackImage: FALLBACK_BY_REGION.international,
    gallery: [
      { src: MEDIA.kyoto, caption: 'Wooden Higashiyama lanes beneath Kyoto pagoda spires' },
    ],
  },
  {
    id: 'attr-arashiyama-uji',
    slug: 'arashiyama-bamboo-grove-uji-tea',
    destinationSlug: 'japan',
    destinationName: 'Japan',
    region: 'international',
    name: 'Arashiyama Bamboo Grove & Uji Tea Houses',
    interest: 'Culinary & Craft',
    category: 'River Gorge & Matcha Heritage',
    shortSummary: 'Whispering bamboo stalks above the Katsura River paired with centuries-old stone-ground matcha mills.',
    description:
      'On Kyoto’s western edge, tall mosō bamboo culms filter emerald light toward Okochi Sanso’s serene moss gardens and riverside Hozu boats. South in Uji, heritage tea merchants still stone-mill ceremonial first-harvest tencha leaves beside 11th-century Byodoin Phoenix Hall.',
    bestTimeOfDay: 'Sunrise in Arashiyama; midday tea ceremony in Uji',
    visitDuration: 'Full day combined Kyoto outskirts loop',
    visitorGuidance:
      'Pre-reserve temple garden or kimono sessions when travelling during March–April sakura and November autumn koyo peaks.',
    highlights: [
      'Quiet bamboo path & Okochi Sanso hilltop tea pavilion',
      'Stone-milled Uji matcha tastings beside the Uji River',
      'Byodoin Temple’s symmetrical Phoenix Hall reflection pond',
    ],
    image: MEDIA.kyoto,
    fallbackImage: FALLBACK_BY_REGION.international,
    gallery: [
      { src: MEDIA.kyoto, caption: 'Refined Japanese heritage architecture in Kyoto' },
    ],
  },

  // 15. Switzerland
  {
    id: 'attr-gornergrat-zermatt',
    slug: 'gornergrat-ridge-matterhorn-panorama',
    destinationSlug: 'switzerland',
    destinationName: 'Switzerland',
    region: 'international',
    name: 'Gornergrat Ridge & Matterhorn Panorama',
    interest: 'Alpine & Rail',
    category: 'Cogwheel Alpine Summit',
    shortSummary: 'Car-free Zermatt linked by open-air cogwheel rail to a 3,089 m ridge facing the Matterhorn pyramid.',
    description:
      'Electric shuttles and mountain trains keep Zermatt serenely silent under timber chalets before the Gornergrat Bahn climbs through larch forests toward permanent glaciers. At Rotenboden below the summit, alpine Riffelsee mirrors the sharp eastern face of the Matterhorn on calm mornings.',
    bestTimeOfDay: 'Early 8:00 AM cogwheel departure for clear alpine skies',
    visitDuration: 'Half day',
    visitorGuidance:
      'Layer windproof jackets and UV sunglasses even in July; Swiss Travel Pass holders receive 50% reduction on Gornergrat mountain tickets.',
    highlights: [
      '1898-heritage electric cogwheel ascent with panoramic windows',
      'Riffelsee reflection walk between Rotenboden and Riffelberg',
      'Views across 29 peaks exceeding 4,000 metres including Monte Rosa',
    ],
    image: MEDIA.switzerland,
    fallbackImage: FALLBACK_BY_REGION.international,
    gallery: [
      { src: MEDIA.switzerland, caption: 'Matterhorn pyramid rising above timber chalets in Zermatt' },
    ],
  },
  {
    id: 'attr-jungfraujoch-rail',
    slug: 'jungfraujoch-high-alpine-rail-pass',
    destinationSlug: 'switzerland',
    destinationName: 'Switzerland',
    region: 'international',
    name: 'Jungfraujoch High-Alpine Rail Pass',
    interest: 'Alpine & Rail',
    category: 'High-Altitude Glacier Railway',
    shortSummary: 'Carved inside the Eiger and Monch rock faces to Europe’s highest railway station at 3,454 m.',
    description:
      'Beginning amidst Lauterbrunnen’s vertical waterfalls or Grindelwald’s Eiger Express cableway, the Jungfraubahn bores straight through solid alpine limestone to emerge above the 22-kilometre Aletsch Glacier. Pair the high-altitude terrace with unhurried valley meadows in Murren or Wengen.',
    bestTimeOfDay: 'First morning ascent when valley cumulus clouds are low',
    visitDuration: '5 to 6 hours round trip from Interlaken',
    visitorGuidance:
      'Check live ridge weather cams the morning of travel; move slowly at 3,454 m to prevent mild altitude lightheadedness.',
    highlights: [
      'Sphinx Observatory platform perched above Aletsch Glacier',
      'Lauterbrunnen’s 72 glacial cliff waterfalls along the approach',
      'Car-free cliff walks connecting Murren and Grutschalp',
    ],
    image: MEDIA.switzerland,
    fallbackImage: FALLBACK_BY_REGION.international,
    gallery: [
      { src: MEDIA.switzerland, caption: 'Snow-capped Swiss Alpine peaks along panoramic rail corridors' },
    ],
  },

  // 16. France & Italy
  {
    id: 'attr-seine-louvre',
    slug: 'seine-river-promenade-louvre-courtyards',
    destinationSlug: 'france-italy',
    destinationName: 'France & Italy',
    region: 'international',
    name: 'Seine River Promenade & Louvre Courtyards',
    interest: 'City & Architecture',
    category: 'Historic Boulevard & Museum',
    shortSummary: 'Haussmann stone bridges, green riverside bookstalls, and classical courtyards from Ile de la Cite to Tuileries.',
    description:
      'Paris reveals its clearest architectural continuity along the UNESCO-listed Seine embankments. Walk past Notre-Dame’s restored stone buttresses, green bouquinistes lining the Quai de Conti, through Cour Carrée inside the Louvre, and into evening café terraces across Saint-Germain-des-Prés.',
    bestTimeOfDay: 'Morning gallery entry followed by twilight embankment stroll',
    visitDuration: 'Half day to full day',
    visitorGuidance:
      'Timed-entry online reservations are compulsory for the Louvre and Eiffel summit; wear comfortable soles for stone quays and museum wings.',
    highlights: [
      'Golden reflection under Pont Alexandre III and Eiffel latticework',
      'Tuileries Garden sightline from Glass Pyramid to Arc de Triomphe',
      'Artisanal boulangeries and covered passages in the 2nd arrondissement',
    ],
    image: MEDIA.paris,
    fallbackImage: FALLBACK_BY_REGION.international,
    gallery: [
      { src: MEDIA.paris, caption: 'River Seine bridges leading toward the Eiffel Tower in Paris' },
    ],
  },
  {
    id: 'attr-amalfi-positano',
    slug: 'amalfi-coastal-cliff-towns-positano',
    destinationSlug: 'france-italy',
    destinationName: 'France & Italy',
    region: 'international',
    name: 'Amalfi Coastal Cliff Towns & Positano',
    interest: 'Islands & Beaches',
    category: 'Mediterranean Cliff Coast',
    shortSummary: 'Pastel fishermen cottages terraced down sheer Lattari limestone cliffs above turquoise Tyrrhenian bays.',
    description:
      'Terraced lemon groves, hand-painted Vietri ceramics, and stepped coastal paths weave Positano, Amalfi, and hilltop Ravello together above clear southern Italian waters. High above the sea, Villa Cimbrone’s Terrace of Infinity frames curved cliff coastlines miles below.',
    bestTimeOfDay: 'Morning sea ferry crossings & sunset from Ravello heights',
    visitDuration: 'Full coastal day',
    visitorGuidance:
      'Travelling between cliff towns by public sea ferry or private driver avoids summer coastal traffic gridlock on narrow SS163 hairpins.',
    highlights: [
      'Positano’s vertical mosaic steps descending to Spiaggia Grande',
      'Ravello clifftop gardens overlooking the Gulf of Salerno',
      'Coastal Path of the Gods walk between Bomerano and Nocelle',
    ],
    image: MEDIA.italy,
    fallbackImage: FALLBACK_BY_REGION.international,
    gallery: [
      { src: MEDIA.italy, caption: 'Pastel cliffside terraces of Positano along the Amalfi Coast' },
    ],
  },

  // 17. Greece & Spain
  {
    id: 'attr-oia-caldera',
    slug: 'oia-caldera-steps-aegean-sunset',
    destinationSlug: 'greece-spain',
    destinationName: 'Greece & Spain',
    region: 'international',
    name: 'Oia Caldera Steps & Aegean Sunset Point',
    interest: 'Islands & Beaches',
    category: 'Volcanic Cliff Village',
    shortSummary: 'Cycladic whitewashed cave dwellings and cobalt domes clinging above Santorini’s volcanic sea caldera.',
    description:
      'Following the clifftop footpath from Fira through Imerovigli to Oia traces dramatic volcanic strata dropping sheer into deep Aegean waters. Blue-domed chapels, weathered captain mansions, and volcanic beaches at Red Beach and Perissa anchor unhurried island afternoons.',
    bestTimeOfDay: 'Sunrise cliff walk (7:00 AM) before cruise-port midday',
    visitDuration: 'Half day cliff trail & coastal sunset',
    visitorGuidance:
      'Take water and sun hats along the shade-free Fira–Oia ridge trail; reserve cliffside dinner tables ahead during peak May–September months.',
    highlights: [
      '10-km panoramic ridge walk from Fira to Oia',
      'Ammoudi Bay seafood taverns tucked directly beneath red volcanic cliffs',
      'Akrotiri Bronze Age archaeological village nearby',
    ],
    image: MEDIA.greece,
    fallbackImage: FALLBACK_BY_REGION.international,
    gallery: [
      { src: MEDIA.greece, caption: 'Whitewashed Cycladic terraces above the Aegean caldera at Oia' },
    ],
  },
  {
    id: 'attr-sagrada-barcelona',
    slug: 'sagrada-familia-gothic-quarter-walks',
    destinationSlug: 'greece-spain',
    destinationName: 'Greece & Spain',
    region: 'international',
    name: 'Sagrada Familia & Gothic Quarter Walks',
    interest: 'City & Architecture',
    category: 'Modernista Basilica & Old Town',
    shortSummary: 'Antoni Gaudi’s stained-glass basilica paired with Roman wall lanes across Barri Gotic.',
    description:
      'Inside Barcelona’s Eixample grid, tree-like stone columns branch across the nave ceiling of La Sagrada Familia while stained-glass windows paint the limestone cool azure at dawn and fiery crimson at dusk. Southward, Medieval plazas inside El Born and Barri Gotic hum with tapas counters and courtyard galleries.',
    bestTimeOfDay: '9:00 AM or 4:30 PM inside Basilica for vivid stained glass',
    visitDuration: 'Half day combined architecture route',
    visitorGuidance:
      'Timed Basilica tickets regularly sell out days ahead; keep bags secured in crowded Ramblas and metro corridors.',
    highlights: [
      'Forest-canopy vaulting and contrasting eastern/western stained glass',
      'Casa Batllo & Passeig de Gracia Modernista façades',
      'Medieval courtyards & Picasso Museum Quarter in El Born',
    ],
    image: MEDIA.spain,
    fallbackImage: FALLBACK_BY_REGION.international,
    gallery: [
      { src: MEDIA.spain, caption: 'Sagrada Familia’s sculptural Modernista spires in Barcelona' },
    ],
  },

  // 18. Central Europe
  {
    id: 'attr-charles-bridge',
    slug: 'charles-bridge-dawn-old-town-prague',
    destinationSlug: 'central-europe',
    destinationName: 'Central Europe',
    region: 'international',
    name: 'Charles Bridge Dawn Walk & Old Town Prague',
    interest: 'City & Architecture',
    category: 'Gothic River Bridge & Historic Core',
    shortSummary: 'Sixteen sandstone arches lined with Baroque statues spanning the Vltava toward Prague Castle.',
    description:
      'Commissioned in 1357, Charles Bridge offers one of Europe’s finest urban walks when mist rises off the Vltava River before 7:30 AM. Cross from Old Town’s 15th-century Astronomical Clock square up cobblestone Nerudova steps into the castle courtyards of Hradčany.',
    bestTimeOfDay: 'Sunrise (6:30–8:00 AM) for quiet statue-lined arches',
    visitDuration: '3 hours on foot',
    visitorGuidance:
      'Wear cushioned walking shoes for traditional granite cobblestones across Malá Strana and Old Town; ride tram 22 uphill if skipping the castle climb.',
    highlights: [
      'Old Town Bridge Tower panorama above red-tiled rooftops',
      'Baroque bronze & stone sculptures framing the Vltava',
      'Gothic spires of St. Vitus Cathedral inside Prague Castle precinct',
    ],
    image: MEDIA.czech,
    fallbackImage: FALLBACK_BY_REGION.international,
    gallery: [
      { src: MEDIA.czech, caption: 'Gothic arches of Charles Bridge across the Vltava in Prague' },
    ],
  },
  {
    id: 'attr-hallstatt-austria',
    slug: 'hallstatt-lakefront-salzburg-old-quarter',
    destinationSlug: 'central-europe',
    destinationName: 'Central Europe',
    region: 'international',
    name: 'Hallstatt Lakefront & Salzburg Old Quarter',
    interest: 'Alpine & Rail',
    category: 'Salzkammergut Lake Village',
    shortSummary: 'Pastel timber homes stacked against steep Dachstein cliffs mirroring clear glacial lake waters.',
    description:
      'Tucked between the vertical limestone walls of Dachstein massif and Hallstätter See, Hallstatt’s narrow lakefront lanes reflect 7,000 years of ancient salt mining heritage. Arriving by boat from Hallstatt rail station across still alpine water remains one of Austria’s most memorable arrivals.',
    bestTimeOfDay: 'Morning ferry crossing (8:30–11:00 AM)',
    visitDuration: 'Half day lakeside + optional Salt Mine funicular',
    visitorGuidance:
      'Take the train + ferry combination rather than private parking queues; keep voices low along residential wooden cliff alleys.',
    highlights: [
      'Stefanie passenger ferry crossing into Hallstatt Markt dock',
      'Postcard viewpoint north along Gosaumühlstraße',
      'Baroque Getreidegasse alleys & Hohensalzburg fortress in nearby Salzburg',
    ],
    image: MEDIA.austria,
    fallbackImage: FALLBACK_BY_REGION.international,
    gallery: [
      { src: MEDIA.austria, caption: 'Hallstatt lakeside village mirroring calm alpine water' },
    ],
  },

  // 19. United Kingdom
  {
    id: 'attr-tower-bridge-thames',
    slug: 'tower-bridge-thames-cultural-walk',
    destinationSlug: 'united-kingdom',
    destinationName: 'United Kingdom',
    region: 'international',
    name: 'Tower Bridge & Thames Cultural Walk',
    interest: 'City & Architecture',
    category: 'Thames Heritage Promenade',
    shortSummary: 'Victorian twin bascule towers linking historic Southwark markets to London’s riverfront skyline.',
    description:
      'Spanning the Thames beside the 11th-century Tower of London, Tower Bridge’s high-level glass walkways frame shipping lanes and city spires below. Continue westward along the pedestrian Queen’s Walk past Borough Market’s artisan food halls, Globe Theatre timber framing, and Tate Modern.',
    bestTimeOfDay: 'Morning crossing & market lunch along South Bank',
    visitDuration: '3 to 4 hours walkable river stretch',
    visitorGuidance:
      'Check published bridge-lift schedules online to watch the 1894 bascules part for tall river vessels; use contactless Oyster/card travel across Tube connections.',
    highlights: [
      'High-level glass floor span & original Victorian steam engine rooms',
      'Global street food stalls & artisan bakers inside Borough Market',
      'Seamless riverside walk connecting Westminster to the City',
    ],
    image: MEDIA.uk,
    fallbackImage: FALLBACK_BY_REGION.international,
    gallery: [
      { src: MEDIA.uk, caption: 'Twin Victorian stone towers of Tower Bridge above the Thames' },
    ],
  },
  {
    id: 'attr-edinburgh-royal-mile',
    slug: 'royal-mile-edinburgh-castle-esplanade',
    destinationSlug: 'united-kingdom',
    destinationName: 'United Kingdom',
    region: 'international',
    name: 'Royal Mile & Edinburgh Castle Esplanade',
    interest: 'Heritage & Culture',
    category: 'Historic Scottish Capital Spine',
    shortSummary: 'A Volcanic crag fortress descending down cobblestone closes toward Holyrood Abbey and Arthur’s Seat.',
    description:
      'Stretching down a glacial volcanic ridge from Edinburgh Castle to Holyrood Palace, the Royal Mile stitches medieval tenement closes, literary pubs, and St Giles’ Gothic crown spire together. A short climb up nearby Calton Hill rewards golden late-afternoon views across firth and skyline.',
    bestTimeOfDay: 'Morning Castle entry followed by afternoon close walks & Calton sunset',
    visitDuration: 'Half day to full day',
    visitorGuidance:
      'Reserve Castle entry ahead, especially in August Festival season; pack a compact windproof jacket for sudden Scottish North Sea gusts.',
    highlights: [
      'Volcanic Castle Rock overlooking Princes Street Gardens',
      'Hidden Old Town wynds and Victoria Street curved Georgian shops',
      'Arthur’s Seat & Calton Hill panoramic skyline trails',
    ],
    image: MEDIA.uk,
    fallbackImage: FALLBACK_BY_REGION.international,
    gallery: [
      { src: MEDIA.uk, caption: 'Iconic British stonework and riverfront civic architecture' },
    ],
  },

  // 20. Dubai & UAE
  {
    id: 'attr-al-fahidi-creek',
    slug: 'al-fahidi-heritage-wind-tower-quarter',
    destinationSlug: 'dubai',
    destinationName: 'Dubai & UAE',
    region: 'international',
    name: 'Al Fahidi Heritage Wind-Tower Quarter',
    interest: 'Heritage & Culture',
    category: 'Historic Creek Neighbourhood',
    shortSummary: 'Coral-stone courtyards and traditional barjeel wind-towers beside wooden abra crossings on Dubai Creek.',
    description:
      'Before steel skyscrapers defined Sheikh Zayed Road, trade gathered along Dubai Creek inside shaded coral-gypsum courtyards cooled by vertical wind-towers. Walk Al Fahidi’s ochre alleys past calligraphy galleries and Emirati coffee museums before boarding a wooden abra boat across to Deira’s spice souks.',
    bestTimeOfDay: 'Late afternoon (4:00 PM) through sunset abra crossing',
    visitDuration: '2.5 to 3 hours',
    visitorGuidance:
      'Abra river boats carry small cash fares per crossing; wear modest light breathable linen clothing when visiting old quarters and mosques.',
    highlights: [
      'Traditional barjeel wind-tower passive cooling architecture',
      'Wooden abra creek crossings alongside spice and gold markets',
      'Emirati breakfast or cardamom gahwa in restored courtyard houses',
    ],
    image: MEDIA.dubai,
    fallbackImage: FALLBACK_BY_REGION.international,
    gallery: [
      { src: MEDIA.dubai, caption: 'Warm evening light over Dubai’s waterfront channels' },
    ],
  },
  {
    id: 'attr-dubai-marina-desert',
    slug: 'dubai-marina-waterfront-desert-reserve',
    destinationSlug: 'dubai',
    destinationName: 'Dubai & UAE',
    region: 'international',
    name: 'Dubai Marina Waterfront & Desert Conservation Reserve',
    interest: 'City & Architecture',
    category: 'Skyline Waterfront & Conservation Dunes',
    shortSummary: 'Illuminated yacht promenade balanced with protected red-sand dunes home to Arabian oryx.',
    description:
      'Experience Dubai’s striking duality in a single day: open-desert red dunes inside the protected conservation reserve where Arabian oryx graze beside ghaf trees at dawn, contrasted with evening dhow cruises and waterfront strolls along the seven-kilometre Dubai Marina Walk.',
    bestTimeOfDay: 'Sunrise conservation drive; evening waterfront walk',
    visitDuration: 'Half day each',
    visitorGuidance:
      'Select conservation-accredited desert operators avoiding noisy dune bashing near wildlife habitats; evenings carry cool desert breezes from Nov–Feb.',
    highlights: [
      'Unfenced Arabian oryx sightings across pristine red-gold dunes',
      'Evening skyline illumination reflecting on Dubai Marina canal',
      'Easy metro and tram connectivity linking waterfront promenades',
    ],
    image: MEDIA.dubai,
    fallbackImage: FALLBACK_BY_REGION.international,
    gallery: [
      { src: MEDIA.dubai, caption: 'Sunset light gliding across Dubai Marina towers' },
    ],
  },

  // 21. Singapore & Malaysia
  {
    id: 'attr-marina-bay-supertrees',
    slug: 'supertree-grove-marina-bay-waterfront',
    destinationSlug: 'singapore-malaysia',
    destinationName: 'Singapore & Malaysia',
    region: 'international',
    name: 'Supertree Grove & Marina Bay Waterfront',
    interest: 'City & Architecture',
    category: 'Botanical Waterfront Park',
    shortSummary: 'Solar-equipped vertical gardens and cooled glass-biome Cloud Forest beside Marina Bay promenade.',
    description:
      'Gardens by the Bay reimagines tropical greenery through engineered 50-metre Supertree canopies and climate-controlled conservatories sheltering cloud-forest waterfalls. Cross the Helix Bridge at dusk toward Marina Bay promenade and Merlion Park as waterfront towers light up cleanly.',
    bestTimeOfDay: 'Late afternoon conservatory visit staying through dusk light show',
    visitDuration: '3.5 hours',
    visitorGuidance:
      'Carry a light cardigan inside the cooled Cloud Forest and Flower Dome biomes; MRT Bayfront links directly beneath the gardens.',
    highlights: [
      'Indoor 35-metre misty cloud mountain waterfall & treetop skywalk',
      'OCBC Skyway suspended above vertical fern gardens',
      'Seamless bayfront circuit linking ArtScience Museum to Kampong Glam',
    ],
    image: MEDIA.singapore,
    fallbackImage: FALLBACK_BY_REGION.international,
    gallery: [
      { src: MEDIA.singapore, caption: 'Gardens by the Bay leading toward Marina Bay waterfront' },
    ],
  },
  {
    id: 'attr-kl-georgetown',
    slug: 'petronas-precinct-georgetown-heritage',
    destinationSlug: 'singapore-malaysia',
    destinationName: 'Singapore & Malaysia',
    region: 'international',
    name: 'Petronas Precinct & George Town Heritage Streets',
    interest: 'Culinary & Craft',
    category: 'Twin Towers & UNESCO Street Quarter',
    shortSummary: 'KLCC steel spires balanced by Penang’s colourful Peranakan shophouses and night hawker lanes.',
    description:
      'Contrast Kuala Lumpur’s 88-storey stainless-steel Petronas Twin Towers overlooking leafy KLCC Park with Penang’s historic George Town—where Peranakan clan jetties, heritage shophouses, Little India spice shops, and UNESCO-listed street art sit beside vibrant evening hawker lanes.',
    bestTimeOfDay: 'Evening fountain park in KL; morning shophouse walk in Penang',
    visitDuration: 'Half day per city sector',
    visitorGuidance:
      'Reserve Petronas Skybridge time slots online days beforehand; Penang’s Chulia Street and New Lane hawker stalls come alive after 6:00 PM.',
    highlights: [
      'Double-decker Skybridge view spanning the 41st floor in Kuala Lumpur',
      'Peranakan tile shophouses & Clan Jetties in George Town',
      'Batu Caves painted staircase north of central KL',
    ],
    image: MEDIA.malaysia,
    fallbackImage: FALLBACK_BY_REGION.international,
    gallery: [
      { src: MEDIA.malaysia, caption: 'Petronas Twin Towers illuminated at dusk in Kuala Lumpur' },
    ],
  },

  // 22. Vietnam
  {
    id: 'attr-halong-bay',
    slug: 'ha-long-limestone-karst-bay',
    destinationSlug: 'vietnam',
    destinationName: 'Vietnam',
    region: 'international',
    name: 'Ha Long Limestone Karst Bay',
    interest: 'Lakes & Backwaters',
    category: 'UNESCO Sea Karst Archipelago',
    shortSummary: 'Nearly 2,000 jungle-topped limestone pillars rising above calm emerald Gulf of Tonkin waters.',
    description:
      'Cruising beyond Halong into quieter Lan Ha and Bai Tu Long bays reveals sculpted limestone arches, hidden tidal lagoons reached by two-person kayak, and floating pearl villages tucked away from heavy day-boat traffic. Sunrise tai chi on open decks faces drifting sea mist.',
    bestTimeOfDay: 'Overnight Junk cruise catching sunrise and dusk calm',
    visitDuration: '1 or 2 nights onboard',
    visitorGuidance:
      'Choose licensed Lan Ha or Bai Tu Long routes to avoid crowded pier hubs; cooler misty months (Dec–Feb) bring atmospheric light and require a sweater.',
    highlights: [
      'Kayaking beneath natural sea arches into calm Emerald Cave lagoons',
      'Limestone cavern formations lit cleanly at Sung Sot',
      'Deck sunrise above emerald karst silhouettes',
    ],
    image: MEDIA.vietnam,
    fallbackImage: FALLBACK_BY_REGION.international,
    gallery: [
      { src: MEDIA.vietnam, caption: 'Traditional timber boat gliding through Ha Long karst waters' },
    ],
  },
  {
    id: 'attr-hoi-an-lanterns',
    slug: 'hoi-an-ancient-lantern-quarter',
    destinationSlug: 'vietnam',
    destinationName: 'Vietnam',
    region: 'international',
    name: 'Hoi An Ancient Lantern Quarter',
    interest: 'Culinary & Craft',
    category: 'Pedestrian Riverfront Port',
    shortSummary: 'Saffron merchant facades, covered Japanese Bridge, and silk lanterns reflected in Thu Bon River.',
    description:
      'Preserved as a historic Southeast Asian trading port, Hoi An’s traffic-free core glows with mustard-walled Chinese assembly halls, wooden timber tube houses, and bespoke tailoring workshops. Ride bicycles out through Cam Thanh coconut water palms before lantern boats float down the river at dusk.',
    bestTimeOfDay: '7:30 AM bicycle ride; 6:00 PM dusk lantern walk',
    visitDuration: 'Half day to full unhurried day',
    visitorGuidance:
      'One Old Town heritage ticket grants access to 5 historic halls/museums; pedestrian-only hours protect cyclists and walkers during evenings.',
    highlights: [
      '16th-century covered Japanese Bridge & Fujian Assembly Hall',
      'Traditional Vietnamese egg-coffee & cao lầu noodle stalls',
      'Morning market barge arrivals along Thu Bon embankments',
    ],
    image: MEDIA.vietnam,
    fallbackImage: FALLBACK_BY_REGION.international,
    gallery: [
      { src: MEDIA.vietnam, caption: 'Classic coastal waters across northern and central Vietnam' },
    ],
  },

  // 23. Bali, Indonesia
  {
    id: 'attr-tegalalang-ubud',
    slug: 'tegalalang-emerald-rice-terraces',
    destinationSlug: 'bali',
    destinationName: 'Bali, Indonesia',
    region: 'international',
    name: 'Tegalalang Emerald Rice Terraces',
    interest: 'Mountains & Treks',
    category: 'Subak Cultural Landscape',
    shortSummary: 'Stepped emerald paddies irrigated for centuries through Bali’s cooperative water-temple subak system.',
    description:
      'Just north of Ubud, narrow foothpaths wind along steep green terraces carved into cool highland valleys fed by natural mountain springs. Combine morning ridge walks across quiet northern terrace trails with woodcarving villages in Mas and tranquil Balinese water gardens at Tirta Empul.',
    bestTimeOfDay: '7:00–9:30 AM soft light before tropical sun & coach queues',
    visitDuration: '2 to 3 hours along upper and lower paths',
    visitorGuidance:
      'Small village conservation contributions apply along farm footpaths; wear sandals or trainers with grip on muddy irrigation bunds.',
    highlights: [
      'Stepped coconut-lined subak irrigation paddies glowing at dawn',
      'Quiet coffee-tasting decks overlooking shaded gorge canopy',
      'Campuhan Ridge & sacred spring temples minutes south in Ubud',
    ],
    image: MEDIA.bali,
    fallbackImage: FALLBACK_BY_REGION.international,
    gallery: [
      { src: MEDIA.bali, caption: 'Stepped emerald rice terraces in Ubud’s highland valley' },
    ],
  },
  {
    id: 'attr-uluwatu-cliffs',
    slug: 'uluwatu-cliffside-temple-coastal-trails',
    destinationSlug: 'bali',
    destinationName: 'Bali, Indonesia',
    region: 'international',
    name: 'Uluwatu Cliffside Temple & Coastal Trails',
    interest: 'Spiritual & Wellness',
    category: 'Sea Temple & Bukit Limestone Cliffs',
    shortSummary: 'Sea temple perched 70 metres above rolling Indian Ocean swells with open-air Kecak chants at dusk.',
    description:
      'At the southwestern tip of Bali’s Bukit Peninsula, Pura Luhur Uluwatu clings to sheer white limestone cliffs overlooking turquoise surf breaks. Walk shaded northern and southern cliff paths past ocean blowholes before settling into the clifftop amphitheatre as golden sun drops behind rhythmic Kecak chants.',
    bestTimeOfDay: '4:30 PM onward for cliff walk & sunset performance',
    visitDuration: '3 hours',
    visitorGuidance:
      'Sarongs and waist sashes are included at temple entry; keep sunglasses, hats, and phones tucked away near playful resident cliff macaques.',
    highlights: [
      '70-metre sea cliff promontory jutting into Indian Ocean swells',
      'Open-air sunset Kecak fire-and-chant amphitheatre',
      'Limestone cove swims nearby at Padang Padang or Thomas Beach',
    ],
    image: MEDIA.bali,
    fallbackImage: FALLBACK_BY_REGION.international,
    gallery: [
      { src: MEDIA.bali, caption: 'Tropical lush greenery and volcanic valleys across Bali' },
    ],
  },

  // 24. Thailand
  {
    id: 'attr-railay-krabi',
    slug: 'railay-limestone-cliffs-andaman-lagoons',
    destinationSlug: 'thailand',
    destinationName: 'Thailand',
    region: 'international',
    name: 'Railay Limestone Cliffs & Andaman Lagoons',
    interest: 'Islands & Beaches',
    category: 'Peninsula Cove & Karst Lagoon',
    shortSummary: 'Road-free karst peninsula reached only by long-tail boat past Phra Nang Cave and emerald bays.',
    description:
      'Cut off from Krabi’s mainland by sheer jungle-clad limestone crags, Railay moves at barefoot pace between four sandy coves. Paddle kayaks out from West Railay past dramatic overhangs to Phra Nang Beach’s emerald waters, or climb shaded mangrove roots toward the panoramic lagoon rim.',
    bestTimeOfDay: 'Morning long-tail boat arrival (8:30 AM) before high afternoon heat',
    visitDuration: 'Half day or tranquil overnight peninsula stay',
    visitorGuidance:
      'Board official union long-tail boats from Ao Nang or Ao Nam Mao pier; stick to flat sandals unless attempting the muddy viewpoint trail.',
    highlights: [
      'Iconic limestone sea stacks off Phra Nang Cove',
      'Morning calm kayaking beneath vertical coral cliffs',
      'Island-hopping day links toward Hong Lagoon and Ko Poda',
    ],
    image: MEDIA.thailand,
    fallbackImage: FALLBACK_BY_REGION.international,
    gallery: [
      { src: MEDIA.thailand, caption: 'Limestone cliffs rising above calm Andaman shallows at Railay' },
    ],
  },
  {
    id: 'attr-chiang-mai-doi-suthep',
    slug: 'doi-suthep-foothills-chiang-mai-craft',
    destinationSlug: 'thailand',
    destinationName: 'Thailand',
    region: 'international',
    name: 'Doi Suthep Foothills & Chiang Mai Craft Market',
    interest: 'Heritage & Culture',
    category: 'Mountain Temple & Northern Craft',
    shortSummary: 'Forest Wat Pha Lat shrine trails below gilded Doi Suthep and northern Thai ceramic ateliers.',
    description:
      'Leaving Bangkok’s neon energy northward leads into Chiang Mai’s moated Old City and lush Doi Suthep slopes. Hike the tranquil Monk’s Trail past jungle streams to moss-covered Wat Pha Lat before ascending to Doi Suthep’s golden chedi and exploring celadon pottery studios in town.',
    bestTimeOfDay: 'Morning jungle shrine hike; weekend evening craft walking street',
    visitDuration: 'Half day foothills & old city circuit',
    visitorGuidance:
      'Shoulders and knees must remain covered inside Lanna temple grounds; cool mountain mornings between November and January favour crisp light layers.',
    highlights: [
      'Mossy waterfall stream sanctuaries along Wat Pha Lat Monk’s Trail',
      'Gilded Lanna spire overlooking Chiang Mai valley basins',
      'Northern Thai indigo dyeing, woodcraft, and khao soi kitchens',
    ],
    image: MEDIA.thailand,
    fallbackImage: FALLBACK_BY_REGION.international,
    gallery: [
      { src: MEDIA.thailand, caption: 'Lush tropical limestone landscapes across Thailand' },
    ],
  },
  ...EXPANDED_INDIA_ATTRACTIONS,
  ...FEATURED_INDIA_NEW_ATTRACTIONS,
]

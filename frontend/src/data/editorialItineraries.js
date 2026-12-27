import { ATTRACTIONS_CATALOG } from './attractionsCatalog'
import { ALL_DESTINATION_GUIDES } from './destinationGuides'
import { FALLBACK_BY_REGION, MEDIA } from './mediaAssets'

const CURATED_DESTINATION_ROUTES = {
  rajasthan: {
    region: 'india',
    routeLabel: 'Udaipur · Jodhpur · Jaisalmer · Jaipur',
    days: [
      {
        title: 'Arrival in Udaipur & the City of Lakes',
        locationCovered: 'Udaipur, Rajasthan',
        narrative:
          'Ease into royal Mewar amid white marble pavilions, lakeside walkways, and tranquil Aravalli reflections.',
        image: MEDIA.udaipur,
        fallbackImage: FALLBACK_BY_REGION.india,
        imageCaption: 'Carved sandstone jharokha overlooking Lake Pichola at golden hour',
        localHighlight: 'Sunset boat circuit past Jag Mandir and Bagore Ki Haveli evening folk traditions.',
        steps: [
          'Arrive at the designated Udaipur airport or railway station and proceed to your lakeside hotel.',
          'Complete check-in formalities and take time to refresh ahead of afternoon sightseeing.',
          'Explore the City Palace complex, tracing Mewari royal courtyards, peacock mosaics, and archival galleries.',
          'Stroll along Gangaur Ghat and the historic stone steps bordering Lake Pichola.',
          'Browse miniature-painting and Pichwai craft lanes in the quiet old quarter.',
          'Return to your hotel to unwind for the evening.',
        ],
      },
      {
        title: 'Aravalli Heritage Trails & Jodhpur Blue Quarter',
        locationCovered: 'Udaipur to Jodhpur, Rajasthan',
        narrative:
          'Cross the wooded Aravalli ridge from lakes to Marwar’s indigo-painted lanes beneath towering Mehrangarh.',
        image: MEDIA.jodhpur,
        fallbackImage: FALLBACK_BY_REGION.desert,
        imageCaption: 'Mehrangarh hilltop ramparts rising above Jodhpur’s sunlit blue lanes',
        localHighlight: 'Stepwell walkways around Toorji Ka Jhalra and spiced mirchi bada near Clock Tower.',
        steps: [
          'Complete morning checkout and begin the overland journey toward Jodhpur through Aravalli countryside.',
          'En route, pause at the sculpted white-marble Ranakpur Chaumukha pillars (dress code applies).',
          'Check into your Jodhpur stay upon arrival in the Marwar plains.',
          'Ascend Mehrangarh Fort’s serpentine gates to admire lattice-work palaces and sweeping city vistas.',
          'Walk through the stepwell square at Toorji Ka Jhalra and fragrant Sadar Bazaar spice stalls.',
          'Conclude the evening back at your hotel.',
        ],
      },
      {
        title: 'Into the Thar: Jaisalmer’s Living Golden Citadel',
        locationCovered: 'Jaisalmer, Rajasthan',
        narrative:
          'Follow desert highways west to Jurassic sandstone ramparts, merchant havelis, and open dunes.',
        image: MEDIA.rajasthan,
        fallbackImage: FALLBACK_BY_REGION.desert,
        imageCaption: 'Golden hour across wind-carved Thar Desert dunes near Jaisalmer',
        localHighlight: 'Intricate filigree jali windows of Patwon Ki Haveli and acoustic Manganiyar folk music.',
        steps: [
          'Depart Jodhpur by road across open scrublands and khejri plains toward Jaisalmer.',
          'Arrive in Jaisalmer and settle into your heritage haveli or desert camp accommodation.',
          'Explore Sonar Quila (Jaisalmer Fort), still home to resident families, sandstone alleys, and carved Jain temples.',
          'Admire the towering carved balconies of Patwon Ki Haveli and Nathmal Ki Haveli.',
          'Travel out to quiet sand ridges near Sam or Khuri for unhurried sunset light across the Thar.',
          'Return to your desert camp or haveli for the night.',
        ],
      },
      {
        title: 'Jaipur’s Royal Architecture & Living Bazaars',
        locationCovered: 'Jaipur, Rajasthan',
        narrative:
          'Discover the astronomical precision, hilltop fortresses, and artisan guilds of Rajasthan’s terracotta capital.',
        image: MEDIA.jaipur,
        fallbackImage: FALLBACK_BY_REGION.india,
        imageCaption: 'Scalloped sandstone arches & fortified ridges of Amber Fort, Jaipur',
        localHighlight: 'Block-printed cottons in Johari and Bapu Bazaars plus rose-scented ghevar sweets.',
        steps: [
          'Complete the planned transfer into Jaipur and check into your city hotel.',
          'Explore Amber Fort’s mirrored Sheesh Mahal chambers and terraced gardens overlooking Maota Lake.',
          'Pause at Jal Mahal’s calm lakefront promenade along the return avenue into the Walled City.',
          'Visit Hawa Mahal’s 953 honeycomb jharokha windows and understand its passive desert cooling design.',
          'Step inside Jantar Mantar’s giant masonry sundials and the City Palace royal courtyard.',
          'Wander Jaipur’s traditional gem, lac-bangle, and handblock bazaar lanes before returning to your stay.',
        ],
      },
      {
        title: 'Morning Heritage Walk & Onward Departure',
        locationCovered: 'Jaipur / Departure Hub',
        narrative:
          'Wrap up your Rajasthan circuit with quiet courtyard architecture before heading home.',
        image: MEDIA.udaipur,
        fallbackImage: FALLBACK_BY_REGION.india,
        imageCaption: 'Sunlit sandstone archways across historic Rajasthan towns',
        localHighlight: 'Early-morning kulhad masala chai at a century-old Walled City corner.',
        steps: [
          'Enjoy an unhurried final morning in the city with time for last-minute block-print or spice keepsakes.',
          'Complete hotel checkout within standard timings.',
          'Proceed to the designated airport or railway station for your onward journey.',
        ],
      },
    ],
  },
  kashmir: {
    region: 'india',
    routeLabel: 'Srinagar · Pahalgam · Gulmarg · Sonamarg',
    days: [
      {
        title: 'Arrival in Srinagar, Dal Lake & Mughal Terraces',
        locationCovered: 'Srinagar, Kashmir',
        narrative:
          'Begin with the quiet rhythm of cedar houseboats, willow canals, and terraced chinar gardens below the Zabarwan range.',
        image: MEDIA.kashmir,
        fallbackImage: FALLBACK_BY_REGION.kashmir,
        imageCaption: 'Morning wooden shikara gliding across lotus-lined Dal Lake, Srinagar',
        localHighlight: 'Warm cardamom kahwa served atop a gently drifting wooden shikara.',
        steps: [
          'Arrive at Srinagar airport and proceed to your lakeside hotel or heritage Nigeen/Dal houseboat.',
          'Settle in and take in views across calm snowmelt channels bordered by willow groves.',
          'Visit the twelve rising terraces of Nishat Bagh and Shalimar Bagh framed by ancient chinar trees.',
          'Embark on a serene wooden shikara glide past lotus beds, floating crafts stalls, and Char Chinar.',
          'Sample traditional warm Kashmiri kahwa before returning for the night.',
        ],
      },
      {
        title: 'Saffron Orchards & Road to Pahalgam’s Lidder Valley',
        locationCovered: 'Pahalgam, Kashmir',
        narrative:
          'Follow the Jhelum south past ancient stone ruins and saffron karewas into pine-scented river valleys.',
        image: MEDIA.uttarakhand,
        fallbackImage: FALLBACK_BY_REGION.mountains,
        imageCaption: 'Clear snowmelt streams bordered by pine hillsides toward Pahalgam',
        localHighlight: 'Pampore saffron heritage and local hand-carved willow cricket-bat workshops en route.',
        steps: [
          'Complete checkout in Srinagar and travel southward toward the Lidder River valley.',
          'Pass Pampore’s historic saffron plots (purple autumn blossoms Oct–Nov) and 9th-century Awantipora stone ruins.',
          'Pause at riverside apple orchards along the highway approach into Pahalgam.',
          'Check into your pine-fringed riverside accommodation beside clear mountain waters.',
          'Spend the evening walking gently beside the Lidder banks and local bazaar.',
        ],
      },
      {
        title: 'Alpine Clearings of Betaab & Aru Valleys',
        locationCovered: 'Pahalgam Valleys, Kashmir',
        narrative:
          'Spend an unhurried mountain day wandering wooden footbridges, meadow hamlets, and glacial streams.',
        image: MEDIA.himachal,
        fallbackImage: FALLBACK_BY_REGION.mountains,
        imageCaption: 'Deodar pine slopes surrounding Betaab and Aru Valley clearings',
        localHighlight: 'Meadow footpath views between Aru Village and glacial Lidder streams.',
        steps: [
          'Board regulated local Pahalgam union transport (required under valley access rules) toward Aru Valley.',
          'Walk through quiet cedar clearings and pastoral timber cottages at Aru hamlet.',
          'Continue to Betaab Valley to cross timber bridges straddling snow-fed turquoise streams.',
          'Pause at open overlooks for hot noon tea (optional pony rides up to Baisaran meadow remain separate).',
          'Return to your Pahalgam stay to rest for the evening.',
        ],
      },
      {
        title: 'Gulmarg’s High Meadows & Apharwat Peaks',
        locationCovered: 'Gulmarg, Kashmir',
        narrative:
          'Climb through silver fir avenues onto Kashmir’s expansive high-altitude flower and snow bowl.',
        image: MEDIA.ladakh,
        fallbackImage: FALLBACK_BY_REGION.mountains,
        imageCaption: 'High-mountain alpine horizons visible from the Pir Panjal crest',
        localHighlight: 'Gulmarg Gondola cableway panorama overlooking Nanga Parbat ridges on clear mornings.',
        steps: [
          'Depart Pahalgam and drive past Tangmarg’s winding conifer climbs onto Gulmarg’s plateau.',
          'Complete check-in at your mountain chalet stay.',
          'Stroll the circular meadow loop passing St. Mary’s stone church and timber cottages.',
          'Optional advance-ticket ride on the Gulmarg Gondola toward Kongdoori Bowl and Apharwat (weather permitting).',
          'Warm up beside alpine hearths after descending from the ridge.',
        ],
      },
      {
        title: 'Sindh Valley Route to Sonamarg & Return to Srinagar',
        locationCovered: 'Sonamarg & Srinagar, Kashmir',
        narrative:
          'Trace the roaring Sindh River gorge toward silver-birch glades and seasonal glacial tongues.',
        image: MEDIA.spiti,
        fallbackImage: FALLBACK_BY_REGION.mountains,
        imageCaption: 'Dramatic mountain walls rising above seasonal snowmelt streams',
        localHighlight: 'Riverside silver-birch picnic spots beneath Thajiwas glacier spurs (seasonal access).',
        steps: [
          'Journey along the dramatic Sindh River corridor toward the Meadow of Gold, Sonamarg (access subject to seasonal road clearance).',
          'Walk lower birchwood riverside paths or arrange local union ponies/cabs for Thajiwas Glacier viewpoints.',
          'Drive back toward Srinagar in late afternoon with stops at Hazratbal lakefront vistas.',
          'Explore authentic walnut woodwork, papier-mâché, and spice shops in old Srinagar.',
          'Return to your Srinagar hotel for final packing.',
        ],
      },
      {
        title: 'Final Dal Breeze & Departure from Srinagar',
        locationCovered: 'Srinagar Departure',
        narrative:
          'Say farewell to the valley with quiet morning reflections on Kashmir’s timeless lake life.',
        image: MEDIA.kashmir,
        fallbackImage: FALLBACK_BY_REGION.kashmir,
        imageCaption: 'Early morning stillness across Dal Lake houseboats',
        localHighlight: 'Picking up pure Pampore mogra saffron strands and walnut tea coasters.',
        steps: [
          'Complete hotel checkout after a relaxed final morning in Srinagar.',
          'Browse any remaining handicraft lanes if flight timing permits.',
          'Proceed to Srinagar Airport comfortably ahead of departure.',
        ],
      },
    ],
  },
  kerala: {
    region: 'india',
    routeLabel: 'Fort Kochi · Munnar · Alleppey Backwaters',
    days: [
      {
        title: 'Fort Kochi Harbour Heritage & Coastal Spice Lanes',
        locationCovered: 'Fort Kochi, Kerala',
        narrative:
          'Step into centuries of Malabar maritime history amid cantilevered teak nets and spice-filled godowns.',
        image: MEDIA.kerala,
        fallbackImage: FALLBACK_BY_REGION.kerala,
        imageCaption: 'Timber craft gliding past palm-fringed Kerala coastal waterways',
        localHighlight: 'Malabar pepper-crust seafood or appam stew beside Fort Kochi’s colonial rain-tree lanes.',
        steps: [
          'Arrive at Kochi airport/station and transfer across harbour bridges into leafy Fort Kochi.',
          'Complete check-in at a restored heritage bungalow or waterfront stay.',
          'Walk past Mattancherry Dutch Palace murals and Jew Town’s antique spice warehouses.',
          'Watch fishermen haul the iconic cantilevered Chinese fishing nets along Vasco da Gama Square at dusk.',
          'Optional evening classical Kathakali makeup and dance theatre performance nearby.',
        ],
      },
      {
        title: 'Ascent Into Munnar’s Emerald Tea Highlands',
        locationCovered: 'Munnar, Kerala',
        narrative:
          'Wind upward past Cheeyappara cascades and cardamom woods into cool 1,600-metre tea ridges.',
        image: MEDIA.munnar,
        fallbackImage: FALLBACK_BY_REGION.kerala,
        imageCaption: 'Dawn sunbeam across terraced Munnar tea estates in the Western Ghats',
        localHighlight: 'Fresh orthodox hill tea tasting directly from high-grown estate pluckings.',
        steps: [
          'Depart the humid coast toward the misty slopes of the Western Ghats.',
          'Pause at roadside Cheeyappara and Valara cascades flanked by wild spice groves.',
          'Check into your plantation-ridge retreat overlooking undulating tea contours.',
          'Take a guided late-afternoon walk through fragrant tea terraces and visit a colonial tea museum.',
          'Relax in the crisp evening mist back at your hillside retreat.',
        ],
      },
      {
        title: 'Eravikulam Peaks, Shola Forests & Echo Point',
        locationCovered: 'Munnar Ridge & Wayanad Corridor',
        narrative:
          'Discover endemic mountain grasslands, mirror dams, and quiet spice-village trails.',
        image: MEDIA.munnar,
        fallbackImage: FALLBACK_BY_REGION.kerala,
        imageCaption: 'Misty shola forests and manicured tea slopes above Munnar',
        localHighlight: 'Spotting Nilgiri tahr on open grasslands and tasting cardamom honey at village stalls.',
        steps: [
          'Visit Eravikulam National Park’s high grassland zone (seasonal closures Mar–Apr calving season noted) to spot endemic Nilgiri tahr.',
          'Drive past Mattupetty Dam, Kundala Lake eucalyptus groves, and Echo Point slopes.',
          'Explore a local spice sanctuary introducing pepper vines, cinnamon bark, nutmeg, and cardamom.',
          'Spend quiet afternoon hours enjoying panoramic ridge views from your stay.',
        ],
      },
      {
        title: 'Down to Alleppey’s Backwaters & Timber Kettuvallam',
        locationCovered: 'Alleppey (Alappuzha), Kerala',
        narrative:
          'Glide silently past emerald Kuttanad paddy fields, toddy-palm bunds, and village ferries.',
        image: MEDIA.alleppey,
        fallbackImage: FALLBACK_BY_REGION.kerala,
        imageCaption: 'Traditional timber kettuvallam houseboat along tranquil Alleppey canals',
        localHighlight: 'Freshly prepared Kerala sadya or pearl-spot karimeen cooked onboard quiet canal waters.',
        steps: [
          'Descend from the high hills toward Kuttanad’s below-sea-level coastal canal network.',
          'Board a traditional handcrafted timber kettuvallam houseboat or waterside heritage resort in Alleppey.',
          'Cruise gently along wide Punnamada canals branching into intimate coconut-lined village waterways.',
          'Watch village life unfold along narrow earthen bunds as golden twilight settles on the lagoon.',
          'Spend a peaceful night anchored along a calm canal bank.',
        ],
      },
      {
        title: 'Morning Backwater Calm & Departure via Kochi',
        locationCovered: 'Alleppey to Kochi',
        narrative:
          'Wake to kingfisher calls across misty lagoons before heading back toward your departure gate.',
        image: MEDIA.kerala,
        fallbackImage: FALLBACK_BY_REGION.kerala,
        imageCaption: 'Calm dawn water reflecting coconut palms across Kerala’s canals',
        localHighlight: 'Fresh filter coffee on the upper houseboat deck at daybreak.',
        steps: [
          'Enjoy an unhurried dawn canal cruise back toward the Alleppey boat jetty.',
          'Complete disembarkation and transfer northward toward Kochi.',
          'Stop briefly for banana chips and spice souvenirs before airport or railway departure.',
        ],
      },
    ],
  },
  himachal: {
    region: 'india',
    routeLabel: 'Shimla · Mashobra · Kullu · Manali',
    days: [
      {
        title: 'Ascent to Shimla’s Cedar Ridges & Colonial Promenade',
        locationCovered: 'Shimla, Himachal Pradesh',
        narrative:
          'Trade the northern plains for deodar shade, pitched timber roofs, and crisp pine air.',
        image: MEDIA.shimla,
        fallbackImage: FALLBACK_BY_REGION.mountains,
        imageCaption: 'Historic hillside promenade overlooking Shimla’s cedar valleys',
        localHighlight: 'Evening heritage walk along pedestrianised Ridge lanes past Viceregal Lodge.',
        steps: [
          'Arrive at Chandigarh/Kalka railhead or airport and ascend winding cedar roads to Shimla.',
          'Check into your ridge-side heritage hotel or Mashobra forest retreat.',
          'Walk through pedestrianised Mall Road, Scandal Point, and Neo-Gothic Christ Church courtyard.',
          'Admire sunset hues across distant Shivalik valleys before returning to rest.',
        ],
      },
      {
        title: 'Forest Trails to Kufri, Mashobra & Beas Valley Drive',
        locationCovered: 'Shimla to Manali via Kullu',
        narrative:
          'Follow roaring Himalayan rivers through Sutlej ridges, Pandoh gorge, and terraced orchards.',
        image: MEDIA.himachal,
        fallbackImage: FALLBACK_BY_REGION.mountains,
        imageCaption: 'Traditional Kath-Kuni timber and stone lodge framed by Himalayan pines',
        localHighlight: 'Stopping at genuine Kullu handloom shawl weaving societies along the Beas.',
        steps: [
          'Complete checkout and drive northward descending through green valleys toward the Beas River corridor.',
          'Pass Pandoh Reservoir and Hanogi cliffside viewpoints overlooking foaming mountain rapids.',
          'Browse authentic Kullu woollen weaving cooperatives before following the river upstream.',
          'Arrive in Manali by dusk and settle into your quiet orchard retreat.',
        ],
      },
      {
        title: 'Old Manali Temples, Vashisht Springs & Naggar Art',
        locationCovered: 'Manali & Naggar, Himachal Pradesh',
        narrative:
          'Uncover carved deodar pagodas, hot sulphur springs, and Nicholas Roerich’s mountain studio.',
        image: MEDIA.manali,
        fallbackImage: FALLBACK_BY_REGION.mountains,
        imageCaption: 'Lush alpine pine ridges overlooking Solang & Beas Valley, Manali',
        localHighlight: 'Tasting siddu and river trout beside old stone bridges in Old Manali.',
        steps: [
          'Visit the 16th-century wood-carved pagoda of Hidimba Devi nestled inside ancient Dhungri cedar woods.',
          'Walk through Manu Temple quarter and warm natural sulphur baths in Vashisht village.',
          'Cross the Beas toward medieval Naggar Castle and the Roerich Himalayan Art Estate.',
          'Enjoy unhurried orchard cafés in Old Manali before returning to your stay.',
        ],
      },
      {
        title: 'Solang Alpine Meadow & Atal Tunnel High Rim',
        locationCovered: 'Solang & Lahaul Approach, Himachal',
        narrative:
          'Step into dramatic amphitheatres of snow-capped peaks and dramatic trans-Himalayan cliff views.',
        image: MEDIA.spiti,
        fallbackImage: FALLBACK_BY_REGION.mountains,
        imageCaption: 'Stark high-altitude mountain ridges beyond Rohtang & Atal Tunnel',
        localHighlight: 'Crossing the 9-km Atal Tunnel into starkly contrasting barren Lahaul peaks.',
        steps: [
          'Drive up the upper Beas valley to the open meadow slopes of Solang Valley.',
          'Take an optional ropeway or short ridge walk overlooking surrounding glaciers.',
          'Weather and highway clearance permitting, cross through the Atal Tunnel toward Sissu waterfall.',
          'Return to Manali by late afternoon to pack and unwind.',
        ],
      },
      {
        title: 'Apple Valley Morning & Departure Transfer',
        locationCovered: 'Manali / Bhuntar Departure',
        narrative:
          'Bid farewell to the cedar valleys with orchard honey and crisp Himalayan morning air.',
        image: MEDIA.himachal,
        fallbackImage: FALLBACK_BY_REGION.mountains,
        imageCaption: 'Cedar-fringed mountain lodges in peaceful Himachal morning light',
        localHighlight: 'Local orchard apple preserve and cedarwood handicrafts from Mall stalls.',
        steps: [
          'Check out after a relaxed morning overlooking deodar slopes.',
          'Proceed toward Bhuntar airport or Chandigarh onward transit corridor.',
        ],
      },
    ],
  },
  meghalaya: {
    region: 'india',
    routeLabel: 'Shillong · Cherrapunji · Nongriat · Dawki',
    days: [
      {
        title: 'Umiam Lake Pines & Arrival in Shillong’s Cloud Plateau',
        locationCovered: 'Shillong, Meghalaya',
        narrative:
          'Climb out of Assam’s Brahmaputra plains onto Khasi pine plateaus, stone cafes, and misty lakes.',
        image: MEDIA.shillong,
        fallbackImage: FALLBACK_BY_REGION.northeast,
        imageCaption: 'Rolling pine hills surrounding Shillong plateau, Meghalaya',
        localHighlight: 'Walking Laitumkhrah’s vinyl-and-baker lanes paired with smoked Khasi red rice.',
        steps: [
          'Arrive at Guwahati hub and ascend curving hill roads beside emerald Umiam Lake.',
          'Pause at Umiam’s tranquil pine shoreline overlook before reaching Shillong.',
          'Check into your hillside heritage cottage and explore Police Bazaar or Laitumkhrah café lanes.',
          'Enjoy cool plateau air in the evening.',
        ],
      },
      {
        title: 'Canyons of Cherrapunji & Plunge Waterfalls',
        locationCovered: 'Sohra (Cherrapunji), Meghalaya',
        narrative:
          'Stand at cliff rims where dramatic limestone plateaux drop straight into forested Bangladesh plains.',
        image: MEDIA.meghalaya,
        fallbackImage: FALLBACK_BY_REGION.northeast,
        imageCaption: 'Emerald streams and dense subtropical forest canyons across Sohra',
        localHighlight: 'Khasi jadoh and wild orange honey gathered along Sohra village overlooks.',
        steps: [
          'Drive past steep emerald pastures of Mawkdok Dympep Canyon toward Sohra (Cherrapunji).',
          'Walk through illuminated limestone formations inside Mawsmai or Arwah Caves.',
          'Gaze down at India’s tallest plunge cascade, Nohkalikai Falls, framing cobalt pool waters below.',
          'Check into your canyon-rim lodge and watch evening valley clouds roll upward.',
        ],
      },
      {
        title: 'Nongriat Living Root Bridge & Emerald Stream Pools',
        locationCovered: 'Tyrna & Nongriat Village, Meghalaya',
        narrative:
          'Descend stone stairways into sub-tropical gorges to witness living Ficus elastica architecture.',
        image: MEDIA.meghalaya,
        fallbackImage: FALLBACK_BY_REGION.northeast,
        imageCaption: 'Moss-draped Double-Decker Living Root Bridge woven over emerald jungle waters',
        localHighlight: 'Cooling off beside clear natural rock pools past Tyrna suspension bridges.',
        steps: [
          'Begin early from Tyrna village with a knowledgeable local Khasi walker.',
          'Cross iron wire footbridges suspended over rushing limestone streams.',
          'Arrive at Umshiang Double-Decker Living Root Bridge, hand-trained across generations over decades.',
          'Continue optionally to sunlit natural plunge pools before ascending steadily back to your vehicle.',
        ],
      },
      {
        title: 'Crystal Umngot Waters at Dawki & Mawlynnong Lanes',
        locationCovered: 'Mawlynnong & Shnongpdeng, Meghalaya',
        narrative:
          'Glide across river waters so transparent the riverbed pebbles shimmer like cut glass.',
        image: MEDIA.kaziranga,
        fallbackImage: FALLBACK_BY_REGION.northeast,
        imageCaption: 'Pristine eastern river valleys and sub-tropical riverfronts',
        localHighlight: 'Bamboo sky-views above Mawlynnong’s meticulously swept stone footpaths.',
        steps: [
          'Travel along winding Khasi border ridges to the spotless hillside hamlet of Mawlynnong.',
          'Walk flower-lined bamboo walkways and climb forest sky-view platforms.',
          'Continue down to Shnongpdeng / Dawki for a calm wooden country-boat glide over clear Umngot waters.',
          'Return toward Shillong or stay beside the riverside in quiet twilight.',
        ],
      },
    ],
  },
  goa: {
    region: 'india',
    routeLabel: 'Panjim Fontainhas · Divar Island · South Goa Coves',
    days: [
      {
        title: 'Panjim’s Pastel Latin Quarter & Mandovi Twilight',
        locationCovered: 'Panjim & Fontainhas, Goa',
        narrative:
          'Begin in Goa’s quieter Konkan heart amid terracotta-tiled balconies, bakers, and heritage studios.',
        image: MEDIA.goa,
        fallbackImage: FALLBACK_BY_REGION.beach,
        imageCaption: 'Warm golden light across palm-fringed Goan coast and quiet bay waters',
        localHighlight: 'Pão & serradura inside quiet heritage bakeries around Fontainhas.',
        steps: [
          'Arrive at Goa airport/station and transfer into serene Panjim heritage quarters.',
          'Check in and enjoy coastal breeze overlooking the Mandovi estuary.',
          'Take a slow walk through ochre, cobalt, and terracotta facades of Fontainhas Latin Quarter.',
          'Visit hand-painted azulejo ceramic workshops before a quiet riverside evening.',
        ],
      },
      {
        title: 'Divar River Island Ferry & Ponda Spice Plantations',
        locationCovered: 'Divar Island & Ponda, Goa',
        narrative:
          'Leave bustling highways behind on slow public car ferries linking sleepy marsh islands and spice estates.',
        image: MEDIA.kerala,
        fallbackImage: FALLBACK_BY_REGION.beach,
        imageCaption: 'Lush tropical river palms and traditional island crossing waters',
        localHighlight: 'Nutty local Konkan thali served atop plantain leaves inside a quiet spice grove.',
        steps: [
          'Board the tranquil public river ferry at Ribandar across Mandovi mudflats onto Divar Island.',
          'Drive past quiet paddy fields and the hilltop sanctuary overlooking Old Goa steeples.',
          'Continue inland to an aromatic spice plantation nestled amidst areca-nut and cardamom trees.',
          'Explore Old Goa’s vaulted sandstone basilicas on your return journey south.',
        ],
      },
      {
        title: 'South Goa Crescent Coves: Palolem, Agonda & Cabo de Rama',
        locationCovered: 'South Goa Coast',
        narrative:
          'Spend golden hours across wide horseshoe sands framed by gentle Arabian Sea swells.',
        image: MEDIA.goa,
        fallbackImage: FALLBACK_BY_REGION.beach,
        imageCaption: 'Quiet palm-lined sands of Palolem crescent bay, South Goa',
        localHighlight: 'Calm early-morning kayak loop around Monkey Island before beach umbrellas open.',
        steps: [
          'Travel southward along coconut-shaded coastal roads toward Canacona.',
          'Pause at the ruined cliff battlements of Cabo de Rama overlooking windswept surf below.',
          'Unwind along tranquil golden arcs at Agonda or Palolem cove.',
          'Watch sun dip cleanly over the Arabian Sea with toes in warm sand.',
        ],
      },
    ],
  },
  andaman: {
    region: 'india',
    routeLabel: 'Port Blair · Havelock Island · Neil Island',
    days: [
      {
        title: 'Port Blair Maritime History & Cellular Jail Vigil',
        locationCovered: 'Port Blair, Andaman',
        visitDuration: 'Half Day Afternoon',
        narrative:
          'Trace India’s island freedom legacy overlooking sunlit Bay of Bengal bays.',
        image: MEDIA.andaman,
        fallbackImage: FALLBACK_BY_REGION.beach,
        imageCaption: 'Clear turquoise lagoons and rainforest headlands across Andaman islands',
        localHighlight: 'Evening light-and-sound chronicle echoing across historic brick wings.',
        travelTip: 'Confirm ferry boarding QR tickets 24 hours ahead of tomorrow’s Haddo jetty crossing.',
        steps: [
          'Arrive at Veer Savarkar Airport in Port Blair and transfer to your coastal hotel.',
          'Visit historic Cellular Jail to walk its solemn arched corridors and museum galleries.',
          'Take an evening promenade stroll along Corbyn’s Cove palms or Marina bayfront.',
          'Attend the moving heritage light chronicle after dusk.',
        ],
      },
      {
        title: 'Sail to Swaraj Dweep (Havelock) & Radhanagar Sands',
        locationCovered: 'Havelock Island, Andaman',
        visitDuration: 'Full Island Day',
        narrative:
          'Cross crisp emerald seas to ancient padauk rainforest beaches consistently ranked Asia’s finest.',
        image: MEDIA.andaman,
        fallbackImage: FALLBACK_BY_REGION.beach,
        imageCaption: 'Ivory sands meeting emerald Andaman waters at Radhanagar Beach',
        localHighlight: 'Sunset swimming beside towering mahogany and padauk shoreline trees.',
        steps: [
          'Transfer early to Haddo jetty and board an air-conditioned catamaran ferry across clear Andaman waters.',
          'Check into your island eco-cottages tucked beneath coconut palms on Havelock.',
          'Visit Kalapathar Beach’s quiet basalt boulders and cerulean shoreline reefs.',
          'Spend late afternoon wading along powdery ivory sands at Radhanagar Beach.',
        ],
      },
      {
        title: 'Shaheed Dweep (Neil Island) Natural Coral Bridge',
        locationCovered: 'Neil Island, Andaman',
        visitDuration: 'Full Day Island Hop',
        narrative:
          'Experience unhurried coral lagoons, sleepy bicycle lanes, and low-tide limestone arches.',
        image: MEDIA.andaman,
        fallbackImage: FALLBACK_BY_REGION.beach,
        imageCaption: 'Crystal shallow lagoons ideal for low-tide reef exploration',
        localHighlight: 'Spotting starfish, sea cucumbers, and brain coral inside shallow low-tide rock pools.',
        steps: [
          'Hop via short morning inter-island ferry across to compact, tranquil Neil Island.',
          'Time your guided coral reef walk with daily low-tide charts at Howrah Natural Rock Bridge.',
          'Watch calm turquoise waters shimmer from Bharatpur sands and Laxmanpur sunset cliffs.',
          'Board the afternoon return vessel to Port Blair for your final evening.',
        ],
      },
    ],
  },
  hyderabad: {
    region: 'india',
    routeLabel: 'Old City · Golconda · Nizam Museums · Green Parks & Lakes · Ramoji Film City',
    days: [
      {
        title: 'The Historic Old City',
        locationCovered: 'Charminar Quarter & Old City, Hyderabad',
        visitDuration: 'Full Cultural Day (~6–7 hrs)',
        narrative:
          'Step into Qutb Shahi & Asaf Jahi Hyderabad across towering lime-stucco arches, glittering bangle lanes, grand granite mosque colonnades, chandeliered palace courts, and timeless Irani cafés.',
        image: MEDIA.hyderabadCharminar,
        fallbackImage: FALLBACK_BY_REGION.heritage,
        imageCaption: 'Charminar crossroads rising above historic Laad Bazaar & Old City minarets',
        transferGuidance:
          'All five Old City stops cluster cleanly within a 1.5 km walking radius; ride metro to MG Bus Station or Charminar/Madina cab drop before morning crowds peak.',
        localHighlight:
          'Warm crispy Osmania biscuits dipped in thick Irani chai at Nimrah Café overlooking Charminar, paired with evening Old City biryani at Shadab or Hotel Shah Ghouse.',
        travelTip:
          'Chowmahalla Palace closes every Friday; arrive at Charminar around 8:00 AM for cleaner photos and wear easy slip-off footwear before entering Mecca Masjid.',
        stopDetails: [
          {
            name: 'Charminar',
            attractionSlug: 'charminar-laad-bazaar-old-city',
            category: '16th-Century Monument',
            duration: '45–60 mins',
            description:
              'Commissioned in 1591 by Muhammad Quli Qutb Shah at the intersection of four ancient royal avenues, Charminar anchors Old Hyderabad with four 56-metre minarets and intricate lime mortar rosettes.',
            experience:
              'Examine swirling ceiling stucco work around the lower prayer arches, watch pigeon flocks circle above the square, and absorb morning street energy across the Pather Gatti arcades.',
            tip: 'Upper stairways may regulate visitor flow; early morning light illuminates the eastern facade beautifully.',
            image: MEDIA.hyderabadCharminar,
          },
          {
            name: 'Laad Bazaar (Choodi Bazaar)',
            attractionSlug: 'charminar-laad-bazaar-old-city',
            category: 'Traditional Craft Market',
            duration: '1–1.5 hrs',
            description:
              'Stretching west straight off Charminar, this centuries-old market lane bursts with hand-rolled lac bangles embedded with colourful glass stones, attar perfume vials, and bridal zardozi trims.',
            experience:
              'Watch third-generation bangle workshops fire-fit sparkling stones by hand and explore pearl & silver-inlaid Bidri craft outlets tucked into adjoining lanes.',
            tip: 'Most traditional workshops open steadily after 10:30 AM; browse on foot with light belongings.',
            image: MEDIA.marketBazaar,
          },
          {
            name: 'Mecca Masjid',
            attractionSlug: 'chowmahalla-palace-mecca-masjid',
            category: 'Heritage Congregational Mosque',
            duration: '45 mins',
            description:
              'Standing just southwest of Charminar, one of India’s oldest grand mosques was started by Sultan Muhammad Qutb Shah using soil brought from Mecca for its central arch bricks.',
            experience:
              'Admire immense vaulted granite colonnades carved from single quarry slabs, calm stone reflection tanks, and carved marble Asaf Jahi tombs beside the courtyard.',
            tip: 'Respectful covered attire is required; keep phones quiet and verify Friday midday prayer restrictions.',
            image: MEDIA.hyderabadCharminar,
          },
          {
            name: 'Chowmahalla Palace',
            attractionSlug: 'chowmahalla-palace-mecca-masjid',
            category: 'Royal Nizam Palace',
            duration: '1.5–2 hrs',
            description:
              'Once the official seat of the Asaf Jahi Nizams, the four-palace complex centers around the dazzling Khilwat Mubarak Durbar hall hung with nineteen tiered Belgian crystal chandeliers.',
            experience:
              'Stroll symmetrical yellow–white stucco courtyard gardens, study hand-woven royal garments & archival manuscripts, and inspect vintage Rolls-Royce coaches in the garage wing.',
            tip: 'Closed Fridays; enter soon after opening hours for tranquil courtyard photography.',
            image: MEDIA.hydPalace,
          },
          {
            name: 'Old City Culinary Stop & Irani Chai',
            category: 'Iconic Culinary Experience',
            duration: '1–1.5 hrs',
            description:
              'Refuel along Madina Circle and Charminar corners where Deccani slow-cooked dum traditions meet Iranian bakery culture.',
            experience:
              'Savour boiling samovar Irani chai beside buttery Osmania biscuits at Nimrah Café, and share fragrant saffron biryani or seasonal haleem at Shadab or Shah Ghouse.',
            tip: 'Cash or UPI works cleanly across Old City bakeries; vegetarian options include warm Mirchi Ka Salan, Baghara Baingan, and Qubani Ka Meetha.',
            image: MEDIA.foodDeccan,
          },
        ],
      },
      {
        title: "Golconda's Royal Legacy",
        locationCovered: 'Western Forts & Qutb Shahi Precinct',
        visitDuration: 'Full Heritage Day (~6 hrs)',
        narrative:
          'Climb Golconda’s echoing granite ramparts, explore seven domed royal tombs set in restored water gardens, catch hilltop breezes at Taramati Baradari, and savour authentic Deccani meals.',
        image: MEDIA.hyderabadGolconda,
        fallbackImage: FALLBACK_BY_REGION.heritage,
        imageCaption: 'Granite battlements crowning the acoustic hilltop fortress of Golconda',
        transferGuidance:
          'Start westward around 8:00 AM toward Golconda (30–40 min by cab from central Banjara/Madhapur). Qutb Shahi Tombs sits just 2 km northwest; Taramati lies another 15 minutes south.',
        localHighlight:
          'Authentic Telangana & Deccani kitchen stop nearby featuring Dum Biryani, Pathar Ka Gosht / Baghara Baingan, and fresh sugarcane juice.',
        travelTip:
          'Wear comfortable sneakers with grip and carry drinking water—summit steps to Golconda’s Bala Hissar pavilion heat up rapidly by noon.',
        stopDetails: [
          {
            name: 'Golconda Fort (Detailed Citadel Route)',
            attractionSlug: 'golconda-fort-acoustic-citadel',
            category: '12th–16th Century Hill Fortress',
            duration: '2.5–3 hrs',
            description:
              'Rising atop a 120-metre granite hill guarding old Deccan trade routes, Golconda evolved from Kakatiya mud walls into the capital fort of the Qutb Shahi sultans and historic diamond trade.',
            experience:
              'Clap beneath Fateh Darwaza’s diamond-cut acoustic dome to hear echoes carry straight up 360 steps to Bala Hissar Pavilion, trace terracotta water-lifting channels, and climb past Rani Mahal to sweeping summit vistas.',
            tip: 'Keep a registered archaeological audio/human guide for tracing hidden water siphons cleanly along the ascent.',
            image: MEDIA.hyderabadGolconda,
          },
          {
            name: 'Qutb Shahi Tombs (Ibrahim Bagh)',
            attractionSlug: 'qutb-shahi-tombs-taramati-baradari',
            category: 'Royal Mausoleum Gardens',
            duration: '1.5 hrs',
            description:
              'Seven intricately proportioned granite tombs capped by soaring Indo-Persian bulbous domes shelter successive rulers of the Qutb Shahi dynasty amid lush restored gardens.',
            experience:
              'Walk arched cloisters ringed by traces of original blue glazed mosaic tiles, admire delicately carved basalt calligraphy, and peer into newly restored heritage stepwells (Badi Baoli).',
            tip: 'Electric park buggies inside the complex help senior travellers move smoothly across sprawling pathways.',
            image: MEDIA.hydPalace,
          },
          {
            name: 'Taramati Baradari (Where Practical)',
            attractionSlug: 'qutb-shahi-tombs-taramati-baradari',
            category: 'Hilltop Heritage Pavilion',
            duration: '45 mins – 1 hr',
            description:
              'Constructed atop rocky ridges facing Golconda across the Musi plain, this twelve-arched sandstone music pavilion captured cross-breezes carrying classical melodies toward the fort.',
            experience:
              'Take in open hillside breezes beneath wide vaulted twelve-door galleries and explore tranquil open-air terraces.',
            tip: 'Pairs smoothly in late afternoon sunlight before heading back cityward for dinner.',
            image: MEDIA.hyderabadGolconda,
          },
          {
            name: 'Deccan Regional Cuisine Stop',
            category: 'Culminating Local Dining',
            duration: '1 hr',
            description:
              'Complete the western fortress circuit with hearty Deccani flavours across Tolichowki or Banjara–RTC Crossroads kitchens.',
            experience:
              'Enjoy wood-fired Bawarchi / Shah Ghouse rice layers, peanut-sesame Mirchi Ka Salan, or Chutneys vegetarian regional thalis.',
            tip: 'Evenings around Tolichowki come alive after 7:00 PM with sweet Qubani Ka Meetha stewed apricots.',
            image: MEDIA.foodDeccan,
          },
        ],
      },
      {
        title: 'Museums and Nizam Heritage',
        locationCovered: 'Musi South Bank, Public Gardens & Hussain Sagar Rim',
        visitDuration: 'Full Day (~6–7 hrs)',
        narrative:
          'Dive inside world-renowned Nizam art collections and early Telangana sculpture galleries before ascending Naubat Pahad marble terraces overlooking Hussain Sagar’s monolithic Buddha.',
        image: MEDIA.hydPalace,
        fallbackImage: FALLBACK_BY_REGION.heritage,
        imageCaption: 'Vaulted galleries & arched limestone terraces showcasing Deccan royal collections',
        transferGuidance:
          'Salar Jung and Nampally State Museum link cleanly in 15 minutes via cab or Green/Red Metro line, followed by a short 10-minute ride northward to Birla Mandir & Hussain Sagar.',
        localHighlight:
          'Midday stop at Chutneys or Kamat near Nampally/Lakdikapul for piping-hot MLA Pesarattu dosas, spiced Guntur idli, and rich filter coffee.',
        travelTip:
          'Both Salar Jung Museum and the Telangana State Archaeology Museum remain closed on Fridays; schedule this day strictly Tue–Thu or Sat–Sun.',
        stopDetails: [
          {
            name: 'Salar Jung Museum',
            attractionSlug: 'salar-jung-state-archaeology-museums',
            category: 'National Art & Antiquities Museum',
            duration: '2–2.5 hrs',
            description:
              'Positioned along the Musi’s southern bank, India’s third-largest museum showcases Mir Yousuf Ali Khan (Salar Jung III)’s lifetime archive spanning 38 galleries across East Asian, European, and Deccan wings.',
            experience:
              'Pause before Giuseppe Benzoni’s astonishingly translucent carved Veiled Rebecca statue, time your visit for the 19th-century musical chime clock at midday, and explore jade daggers plus illuminated Quran manuscripts.',
            tip: 'Pick top-priority wings (Western Marble, Clock Room, Jade/Founder gallery) on entry map to avoid museum fatigue.',
            image: MEDIA.hydPalace,
          },
          {
            name: 'Telangana State Archaeology Museum (Public Gardens)',
            attractionSlug: 'salar-jung-state-archaeology-museums',
            category: 'Archaeology & Kakatiya Archives',
            duration: '1–1.5 hrs',
            description:
              'Housed inside an atmospheric 1930 Indo-Saracenic pavilion amid historic Nampally Public Gardens (Bagh-e-Aam), preserving regional stone temples, Buddhist relics, and rare bronze figures.',
            experience:
              'Inspect detailed Kakatiya doorway carvings, Amaravati-school Buddhist limestone panels, copper-plate inscriptions, and full-scale Ajanta cave mural reproductions.',
            tip: 'Closed Fridays; serene public lawns make a pleasant tree-lined mid-day breather.',
            image: MEDIA.hyderabadCharminar,
          },
          {
            name: 'Birla Mandir',
            attractionSlug: 'birla-mandir-hussain-sagar-buddha',
            category: 'Hilltop Marble Sanctuary',
            duration: '1 hr',
            description:
              'Built atop 85-metre Kala Pahad out of 2,000 tonnes of gleaming white Rajasthani Makrana marble, combining South Dravidian, Utkala, and Nagara architectural spires.',
            experience:
              'Look straight out across twinkling Hussain Sagar embankments, Public Gardens tree canopies, and the Assembly dome from clean elevated marble walkways.',
            tip: 'Phones and cameras stay securely in outside lockers; visit gently between 4:30 PM and dusk.',
            image: MEDIA.hydLake,
          },
          {
            name: 'Hussain Sagar & Monolithic Buddha Statue',
            attractionSlug: 'birla-mandir-hussain-sagar-buddha',
            category: 'Historic Artificial Lake & Landmark',
            duration: '1.5 hrs',
            description:
              'Constructed in 1563 along a tributary of the Musi River, Hussain Sagar anchors central Hyderabad around the 18-metre single-slab carved granite Buddha standing on Gibraltar Rock.',
            experience:
              'Board peaceful sunset ferries from nearby Lumbini jetty straight across calm lake waves to the granite island base and watch twilight reflect across Secunderabad and Necklace towers.',
            tip: 'Boat crossings operate subject to calm water conditions and ferry schedules.',
            image: MEDIA.hydLake,
          },
        ],
      },
      {
        title: 'Lakes, Green Spaces and Modern Hyderabad',
        locationCovered: 'Jubilee Hills · Central Lakefront · Madhapur HITEC',
        visitDuration: 'Full Day (~6–7 hrs)',
        narrative:
          'Greet morning peafowl along forested boulder trails in Jubilee Hills, breeze down Hussain Sagar’s waterfront parks, and finish amid Telangana craft artisans and lakeside avenues in Madhapur.',
        image: MEDIA.hydLake,
        fallbackImage: FALLBACK_BY_REGION.india,
        imageCaption: 'Lush green waterfront boulevards and gardens along Hussain Sagar lakefront',
        transferGuidance:
          'Start 6:45 AM in KBR Park (Jubilee Hills), connect to Necklace Road/Tank Bund (20 min east), then swing west after 3:00 PM via Durgam Cheruvu cable bridge to Shilparamam & Inorbit.',
        localHighlight:
          'Post-walk tiffin stop at Chutneys (Jubilee Hills) followed by evening street-style snacks beside Shilparamam craft amphitheatres and Inorbit Lakeview terraces.',
        travelTip:
          'Wear breathable footwear for morning park paths; Madhapur craft stalls and malls sparkle liveliest once afternoon light softens after 4:30 PM.',
        stopDetails: [
          {
            name: 'KBR National Park',
            attractionSlug: 'kbr-national-park-shilparamam',
            category: 'Urban Scrub Forest Sanctuary',
            duration: '1.5 hrs (Morning Walk)',
            description:
              'Once Chiran Palace forest estate spanning 390 acres in Jubilee Hills, this protected urban woodland sustains over 600 plant species, resident peacocks, and calm rock-studded trails.',
            experience:
              'Join peaceful dawn walkers under thick neem and banyan shade watching Indian peafowl cross rocky trails right beside quiet heritage Chiran Pavilion courtyards.',
            tip: 'Arrive before 8:00 AM for peak bird activity and mild shade.',
            image: MEDIA.hydLake,
          },
          {
            name: 'Necklace Road & Tank Bund',
            attractionSlug: 'birla-mandir-hussain-sagar-buddha',
            category: 'Waterside Boulevard & Memorial Avenue',
            duration: '1.5 hrs',
            description:
              'Encircling Hussain Sagar’s western and eastern shores, wide lakeside paths link shady Jalavihar parks with historic Tank Bund statues commemorating Telugu poets and statespeople.',
            experience:
              'Take leisurely breezy waterfront strolls along granite embankments watching sailing skiffs tack across central waters.',
            tip: 'Traffic eases notably on mid-morning weekdays along Necklace Road avenues.',
            image: MEDIA.hydLake,
          },
          {
            name: 'Lumbini Park',
            attractionSlug: 'birla-mandir-hussain-sagar-buddha',
            category: 'Lakeside Park & Ferry Terminal',
            duration: '45 mins',
            description:
              'Facing Hussain Sagar’s southern shore beside the Secretariat, landscaped garden lawns feature lush floral borders, speedboats, and evening musical fountains.',
            experience:
              'Sit quietly under shady palms along the lakeside terrace or hop optional water-craft loops around the reservoir bay.',
            tip: 'Musical fountain timings run cleanly after dusk on pleasant evenings.',
            image: MEDIA.hydLake,
          },
          {
            name: 'Shilparamam Arts & Crafts Village',
            attractionSlug: 'kbr-national-park-shilparamam',
            category: 'Traditional Craft Village',
            duration: '1.5–2 hrs',
            description:
              'Set across 65 terraced acres in Madhapur, rustic terracotta huts bring handloom weavers, woodcarvers, and rural painters directly from villages across India.',
            experience:
              'Browse GI-tagged Pochampally Ikat weaves, Pen Kalamkari hand-drawn panels, Kondapalli painted toys, and soothing cultural folk dances along the open-air stone amphitheatre.',
            tip: 'Ideal late afternoon visit (4:00 PM onward) when artisans staff open stalls actively.',
            image: MEDIA.marketBazaar,
          },
          {
            name: 'Inorbit Mall Cyberabad & Durgam Cheruvu',
            category: 'Modern Waterfront & Shopping',
            duration: '1.5–2 hrs',
            description:
              'Anchored right above Durgam Cheruvu’s illuminated cable-stayed bridge in Madhapur, Inorbit balances national boutiques with an open lakeside promenade deck.',
            experience:
              'Enjoy crisp evening skyline breezes gazing over rocky Secret Lake waters from rooftop cafés, paired with contemporary shopping convenience.',
            tip: 'Check Friday–Sunday illuminated lights across the adjacent Durgam Cheruvu bridge after 7:00 PM.',
            image: MEDIA.stayModernHyd,
          },
        ],
      },
      {
        title: 'Ramoji Film City Full-Day Experience',
        locationCovered: 'Anajpur · Outer Vijayawada Highway (~35 km SE)',
        visitDuration: 'Full Day Excursion (8–9 hrs total)',
        narrative:
          'Dedicate a full day exploring one of the world’s largest integrated cinema studio worlds—from monumental palace backlots and manicured terrace gardens to live film craft demonstrations.',
        image: MEDIA.hydRamoji,
        fallbackImage: FALLBACK_BY_REGION.india,
        imageCaption: 'Monumental film facades, Mughal terrace gardens & vintage buses inside Ramoji',
        transferGuidance:
          'Requires most of the day: plan a ~60–75 minute road ride each way via Nehru Outer Ring Road (Exit 11 Hayathnagar) to arrive smoothly by 9:00 AM opening.',
        localHighlight:
          'Clean multi-cuisine food courts inside Eureka & Hollywood Wings paired with evening return dinner in central Secunderabad (Paradise) or Banjara Hills.',
        travelTip:
          'Because Ramoji covers over 2,000 acres, wear wide-brim sun protection, breathable cottons, and sturdy walking shoes; hop official vintage red studio shuttles cleanly between zones.',
        stopDetails: [
          {
            name: 'Monumental Backlots & Vintage Tram Studio Tour',
            attractionSlug: 'ramoji-film-city-full-day-tour',
            category: 'Guided Studio Backlot Circuit',
            duration: '2.5 hrs',
            description:
              'Hop aboard red heritage open-sided studio coaches winding seamlessly past working railway stations, European villa streets, historic fort courtyards, and towering Mahishmati cinema facades.',
            experience:
              'Witness how film crews transform plaster–steel structures into full architectural empires overnight and walk real soundstage exterior avenues.',
            tip: 'Board the guided shuttle bus early morning inside Eureka plaza before afternoon queues form.',
            image: MEDIA.hydRamoji,
          },
          {
            name: 'Terraced Ornamental Gardens & Movie Magic Stages',
            attractionSlug: 'ramoji-film-city-full-day-tour',
            category: 'Gardens & Cinema Craft Shows',
            duration: '2.5 hrs',
            description:
              'Stroll sprawling Japanese pavilions, fragrant Mughal terraced fountains, and interactive indoor halls demonstrating film sound foley, set miniatures, and action choreography.',
            experience:
              'Catch scheduled live Wild West stunt showcases, film-score dubbing rooms, and colourful floral avenues.',
            tip: 'Note indoor auditorium showtimes right at the morning entrance board so you sequence halls efficiently.',
            image: MEDIA.hydRamoji,
          },
          {
            name: 'Wings Bird Park, Bonsai Collections & Evening Parade',
            attractionSlug: 'ramoji-film-city-full-day-tour',
            category: 'Eco Aviary & Closing Carnival',
            duration: '2 hrs',
            description:
              'Explore lush aviary canopies sheltering exotic lorikeets alongside curated miniature bonsai lawns before dusk illumination rolls along Eureka avenue.',
            experience:
              'Walk calmly under shaded garden waterfalls before departing safely ahead of evening city highway traffic.',
            tip: 'Studio gates conclude activities around 5:30 PM on standard days; carry external phone battery packs for all-day photos.',
            image: MEDIA.hydLake,
          },
        ],
        alternativeOption: {
          title: 'Prefer a Relaxed Non-Ramoji City Day?',
          description:
            'Spend an unhurried alternative day touring Nehru Zoological Park & nearby whimsical Sudha Car Museum in morning shade, breaking calmly for Deccan lunches in Jubilee Hills before sunset views along Durgam Cheruvu’s illuminated cable bridge.',
        },
      },
    ],
  },
  kolkata: {
    region: 'india',
    routeLabel: 'Hooghly Ghats · Maidan & Victoria · Kumartuli · Belur & Dakshineswar',
    days: [
      {
        title: 'Hooghly Dawn Crossing, Mullick Ghat & Kumartuli Sculptors',
        locationCovered: 'North & Central Kolkata',
        visitDuration: 'Half Day Morning',
        narrative:
          'Witness Kolkata wake beside marigold flower wholesalers, river ferries, and sunlit clay-idol courtyard lanes.',
        image: MEDIA.kolkataHowrah,
        fallbackImage: FALLBACK_BY_REGION.east,
        imageCaption: 'Steel cantilever arches of Howrah Bridge spanning busy Hooghly waters',
        localHighlight: 'Crisp luchi-chana morning tiffin and fresh kulhad masala chai beside Howrah flower stalls.',
        travelTip: 'Visit Kumartuli workshops respectfully without blocking busy potter alleyways.',
        steps: [
          'Walk beside bright baskets of jasmine and marigold bursting under Howrah Bridge at Mullick Ghat.',
          'Cross calm morning waters aboard a nostalgic public Hooghly river ferry.',
          'Wander North Kolkata lanes into Kumartuli where artisans hand-sculpt clay deities year-round.',
          'Pause at College Street’s endless second-hand bookstalls and historic Indian Coffee House.',
        ],
      },
      {
        title: 'Dalhousie Squares, Victoria Memorial Lawns & Park Street',
        locationCovered: 'South & Central Heritage Core',
        visitDuration: 'Full Day',
        narrative:
          'Link red-brick neoclassical corridors and Makrana marble domes with Kolkata’s iconic tearooms and literary avenues.',
        image: MEDIA.kolkataVictoria,
        fallbackImage: FALLBACK_BY_REGION.east,
        imageCaption: 'White Makrana marble dome of Victoria Memorial set amidst Maidan gardens',
        localHighlight: 'Hot nolen-gur sandesh desserts followed by a leisurely Maidan–Prinsep sunset walk.',
        steps: [
          'Drive past St. John’s Church, Writers’ Building, and colonial arches along B.B.D. Bagh.',
          'Tour rich archaeological halls at the Indian Museum followed by Park Street afternoon bakeries.',
          'Stroll shaded lawns and period gallery wings inside Victoria Memorial before sunset.',
          'Wind down at Prinsep Ghat’s Greek-column river promenade beside calm twilight boats.',
        ],
      },
      {
        title: 'Dakshineswar & Belur Math Cross-River Ferry Heritage',
        locationCovered: 'Northern Hooghly Riverfront',
        visitDuration: '4 Hours + Departure',
        narrative:
          'Pair 19th-century nine-spired riverfront architecture across northern ghats with peaceful monastery gardens.',
        image: MEDIA.kolkataHowrah,
        fallbackImage: FALLBACK_BY_REGION.east,
        imageCaption: 'Scenic river crossings connecting historic Hooghly shrines',
        localHighlight: 'Sampling Baluchari textiles and fresh koraishutir kochuri ahead of departure.',
        steps: [
          'Take northern Metro/road corridor up to Dakshineswar Temple courtyard on the eastern bank.',
          'Cross directly across calm Ganga water by river ferry to Belur Math’s tranquil stone lawns.',
          'Return via central heritage lanes for traditional sweets prior to onward Howrah/Sealdah rail or flight.',
        ],
      },
    ],
  },
  kaziranga: {
    region: 'india',
    routeLabel: 'Kohora Orchid Reserve · Central & Western Jeep Ranges · Agaratoli Wetlands',
    days: [
      {
        title: 'Arrival in Kohora Foothills & Orchid Biodiversity Park',
        locationCovered: 'Kohora Gate, Kaziranga',
        visitDuration: 'Afternoon Orientation',
        narrative:
          'Arrive along Assam’s green tea-garden highway bordering elephant-grass floodplains along the Brahmaputra.',
        image: MEDIA.kaziranga,
        fallbackImage: FALLBACK_BY_REGION.northeast,
        imageCaption: 'Open grassland wetlands and wild rhino habitat in Kaziranga, Assam',
        localHighlight: 'Tracing 500+ rare northeastern wild orchid varieties and traditional Karbi weave looms.',
        travelTip: 'Kaziranga safari gates strictly open Nov–Apr; pre-register forest range permits ahead of winter weekends.',
        steps: [
          'Arrive via Guwahati or Jorhat hub and transfer smoothly through shaded tea estates to Kohora.',
          'Check into your riverside bamboo/eco resort bordering the national park edge.',
          'Tour Kaziranga National Orchid & Biodiversity Park overlooking lush wetland paddies.',
        ],
      },
      {
        title: 'Central Kohora & Western Bagori Grasslands Safari',
        locationCovered: 'Kohora & Bagori Ranges',
        visitDuration: 'Two Half-Day Jeep Drives',
        narrative:
          'Track Greater One-Horned Rhinos, swamp deer, and wild water buffalo across misty river beels at golden dawn.',
        image: MEDIA.kaziranga,
        fallbackImage: FALLBACK_BY_REGION.northeast,
        imageCaption: 'Tall elephant grass plains across Kaziranga National Park',
        localHighlight: 'Stopping beside a working Assam tea factory row between dawn and afternoon safaris.',
        steps: [
          'Board regulated Forest Department 4x4 gypsy at 5:30 AM into misty Bagori Western Range wetlands.',
          'Return mid-morning for warm Assamese breakfast and walk surrounding Hathikuli organic tea gardens.',
          'Enter Central Kohora watchtower circuit late afternoon spotting eagles and hornbills along river pools.',
        ],
      },
      {
        title: 'Eastern Agaratoli Migratory Pools & Brahmaputra Departure',
        locationCovered: 'Agaratoli & Return Corridor',
        visitDuration: 'Morning Safari + Transit',
        narrative:
          'Conclude along serene eastern Sohola wetlands frequented by migratory bar-headed geese and river dolphins.',
        image: MEDIA.kaziranga,
        fallbackImage: FALLBACK_BY_REGION.northeast,
        imageCaption: 'Serene floodplain lakes along eastern Kaziranga wetlands',
        localHighlight: 'Warm Joha rice thali with tangy Masor Tenga or local herb stews.',
        steps: [
          'Take calm dawn boat-edge overlooks and gypsy drives across quieter Agaratoli Eastern Range.',
          'Complete checkout mid-morning for unhurried highway return toward Guwahati or Jorhat Airport.',
        ],
      },
    ],
  },
  'gujarat-kutch': {
    region: 'india',
    routeLabel: 'Bhuj Heritage · Bhujodi & Ajrakhpur · White Rann Salt Flats · Mandvi',
    days: [
      {
        title: 'Arrival in Bhuj: Prag Mahal, Aina Mahal & Hamirsar',
        locationCovered: 'Bhuj Old Quarter, Kutch',
        visitDuration: 'Half Day',
        narrative:
          'Settle into Kutch’s historic walled oasis town framed by Italianate clock towers and mirrored 18th-century halls.',
        image: MEDIA.kutch,
        fallbackImage: FALLBACK_BY_REGION.desert,
        imageCaption: 'Luminous desert plains and white horizon stretching across Rann of Kutch',
        localHighlight: 'Warm butter-spiced Kutchi Dabeli eaten overlooking calm Hamirsar Lake walls.',
        travelTip: 'Arrange online White Rann Border Permit (Bhirandiyara checkpost) with original photo ID ahead of drive.',
        steps: [
          'Arrive at Bhuj airport/railway hub and settle into your heritage stay or bungalow.',
          'Walk ornate mirrored rooms in Aina Mahal and climb Prag Mahal’s Gothic clock tower.',
          'Trace quiet dusk paths bordering Chhatardi red sandstone royal cenotaphs near Hamirsar.',
        ],
      },
      {
        title: 'Master Weaver Studios: Bhujodi, Ajrakhpur & Hodka Village',
        locationCovered: 'Rural Craft Belts → Hodka',
        visitDuration: 'Full Cultural Day',
        narrative:
          'Meet multi-generational artisans practising natural indigo-madder Ajrakh resist-dyeing and mirror embroidery.',
        image: MEDIA.kutch,
        fallbackImage: FALLBACK_BY_REGION.desert,
        imageCaption: 'Expansive arid salt horizons bordered by rural mud architecture',
        localHighlight: 'Watching liquid vegetable dye blocks stamped cleanly at Ajrakhpur family yards.',
        steps: [
          'Visit Bhujodi weaving collectives and Hiralaxmi Craft Park galleries.',
          'Watch traditional vegetable-indigo wooden-block printing up close in Ajrakhpur.',
          'Proceed northward across Banni grasslands to settle inside circular painted Mud Bhungas at Hodka.',
        ],
      },
      {
        title: 'Kalo Dungar Summit & White Rann Sunset Reflection',
        locationCovered: 'Black Hill & Dhordo Salt Desert',
        visitDuration: 'Full Scenic Day',
        narrative:
          'Gaze out over vast salt marshes from Kutch’s highest hill before walking luminous desert salt crusts at sunset.',
        image: MEDIA.kutch,
        fallbackImage: FALLBACK_BY_REGION.desert,
        imageCaption: 'Endless hexagonal salt crystals gleaming across the Great Rann of Kutch',
        localHighlight: 'Bajra Rotlo with spicy garlic chutney beside Hodka folk firelight.',
        steps: [
          'Ascend Kalo Dungar (Black Hill) morning views looking across the surreal Rann sea–salt plain.',
          'Stop at the quiet roadside craft village of Nirona famous for rare Rogan castor-oil cloth painting.',
          'Step bare-soled onto crisp hexagonal salt flats near Dhordo as orange sunset illuminates crystal patterns.',
        ],
      },
      {
        title: 'Mandvi Shipbuilding Yards, Vijay Vilas & Departure',
        locationCovered: 'Mandvi Coast → Bhuj Hub',
        visitDuration: '4 Hours + Transit',
        narrative:
          'Trade salt pans for wooden Arabian dhow shipbuilding beaches and cool sea breezes.',
        image: MEDIA.diu,
        fallbackImage: FALLBACK_BY_REGION.beach,
        imageCaption: 'Warm Arabian Sea sandstone heritage coast in Gujarat',
        localHighlight: 'Watching 400-year-old wooden sea dhows shaped manually beside Rukmavati bridge.',
        steps: [
          'Drive south to historic Mandvi’s coastal Vijay Vilas red-sandstone sea palace.',
          'Walk traditional wooden dhow boatbuilding creeks before heading smoothly back to Bhuj for departure.',
        ],
      },
    ],
  },
  tawang: {
    region: 'india',
    routeLabel: 'Dirang Valley Orchards · Sela Pass · Tawang Monastery · High Lakes',
    days: [
      {
        title: 'Tezpur Ascent Into Dirang Valley & Apple Orchards',
        locationCovered: 'West Kameng, Arunachal Pradesh',
        visitDuration: 'Full Mountain Drive',
        narrative:
          'Climb through misty bamboo gorges past Tipi Orchidarium toward quiet Buddhist chortens beside Kameng River.',
        image: MEDIA.tawang,
        fallbackImage: FALLBACK_BY_REGION.mountains,
        imageCaption: 'Golden-roofed highland halls of Tawang perched above Arunachal ridges',
        localHighlight: 'Visiting serene medieval stone houses inside Dirang Dzong heritage hamlet.',
        travelTip: 'Carry printed valid Inner Line Permits (ILP) for Bhalukpong or Hollongi state borders cleanly.',
        steps: [
          'Depart Guwahati/Tezpur highway gates crossing checkposts toward subtropical West Kameng hillsides.',
          'Ascend steadily past Bomdila ridge bends descending into mild, apple-lined Dirang Valley.',
          'Check into your riverfront cottage enjoying soothing Sangti valley evening walks.',
        ],
      },
      {
        title: 'Crossing Sela Pass (4,170 m), Jaswant Garh & Nuranang',
        locationCovered: 'Sela Pass Corridor → Tawang',
        visitDuration: '5–6 Hours Drive',
        narrative:
          'Pass frozen Sela turquoise lakes under fluttered prayer flags before descending roaring Nuranang waterfall cliffs.',
        image: MEDIA.tawang,
        fallbackImage: FALLBACK_BY_REGION.mountains,
        imageCaption: 'Dramatic mountain monasteries set high above eastern Himalayan valleys',
        localHighlight: 'Warm army-canteen samosas and tea at historic Jaswant Garh Memorial outpost.',
        steps: [
          'Climb winding snow-rimmed curves up to Sela Tunnel/Pass and mirror-blue Sela Tarn.',
          'Pause respectfully at Jaswant Garh and witness mist spray below 100-metre Nuranang (Jang) Falls.',
          'Arrive in serene mountain bowl of Tawang at dusk.',
        ],
      },
      {
        title: 'Dawn Prayers at Tawang Monastery & Shonga-tser (Madhuri) Lake',
        locationCovered: 'Tawang Precinct & High Plateaus',
        visitDuration: 'Full Cultural & Lake Day',
        narrative:
          'Explore India’s largest Buddhist monastic library at dawn before navigating crater tarns dotted with sunken pines.',
        image: MEDIA.sikkim,
        fallbackImage: FALLBACK_BY_REGION.mountains,
        imageCaption: 'Monastic prayer flags streaming across crystal Himalayan ridges',
        localHighlight: 'Sipping warm Tibetan butter tea overlooking golden valley roofs beside Monpa stalls.',
        steps: [
          'Walk cobbled courtyards of 17th-century Galden Namgey Lhatse (Tawang Monastery) during dawn assembly.',
          'Continue gently via local regulated high-altitude SUVs toward PTSO & Shonga-tser alpine lakes.',
          'Return to Old Bazaar tasting earthy Zan porridge and Khura buckwheat pancakes.',
        ],
      },
    ],
  },
  lakshadweep: {
    region: 'india',
    routeLabel: 'Agatti Lagoon · Bangaram & Thinnakara Sandbars · Kalpeni Reefs',
    days: [
      {
        title: 'Landing on Agatti Coral Strip & Turquoise Lagoon Unwind',
        locationCovered: 'Agatti Atoll, Lakshadweep',
        visitDuration: 'Half Day Orientation',
        narrative:
          'Step off narrow turquoise runway sands directly beside translucent barrier-reef shallows free of crowds.',
        image: MEDIA.lakshadweep,
        fallbackImage: FALLBACK_BY_REGION.beach,
        imageCaption: 'Glowing turquoise barrier lagoons and coral atolls in Lakshadweep',
        localHighlight: 'Barefoot sunset walk along calm western coral lagoon shores with zero road traffic.',
        travelTip: 'Entry permits and island police clearances must be processed ahead through accredited SPORTS coordinators.',
        steps: [
          'Touch down over Agatti’s narrow coral airstrip and complete brief permit verification calmly.',
          'Walk straight to shoreline eco-cottages overlooking gentle lagoon sea-grass meadows.',
          'Take an evening swim or glass-bottom lagoon peep spotting sea turtles grazing coral heads.',
        ],
      },
      {
        title: 'Sail Across Clear Lagoon Channels to Bangaram & Thinnakara',
        locationCovered: 'Uninhabited Teardrop Atolls',
        visitDuration: 'Full Day Coral Lagoon',
        narrative:
          'Explore uninhabited dazzling white sandbars glowing phosphorescent blue beneath crystal calm reef waters.',
        image: MEDIA.lakshadweep,
        fallbackImage: FALLBACK_BY_REGION.beach,
        imageCaption: 'Crystal emerald lagoon sandbars encircled by coral reefs',
        localHighlight: 'Kayaking steadily across motionless barrier lagoon pools under bright tropical sun.',
        steps: [
          'Board regulated shallow-draft island boats skimming effortlessly over vibrant parrotfish shoals.',
          'Spend relaxed hours snorkelling reef coral edges off uninhabited Thinnakara sandspits.',
          'Return to Agatti watching crimson sunset sweep uninterrupted across Arabian horizons.',
        ],
      },
      {
        title: 'Kalpeni Coral Lagoons, Lighthouse Walks & Farewell',
        locationCovered: 'Atoll Village & Agatti Exit',
        visitDuration: 'Half Day Morning',
        narrative:
          'Witness sustainable traditional coir rope weaving and unhurried coastal life ahead of island departure.',
        image: MEDIA.andaman,
        fallbackImage: FALLBACK_BY_REGION.beach,
        imageCaption: 'Shallow coral-fringed clear island bays under warm morning sunlight',
        localHighlight: 'Fresh grated coconut-infused island lunches beside leaning palm alleys.',
        steps: [
          'Explore shallow coral reefs or narrow village palm footpaths discovering local island craft.',
          'Complete checkout formalities and proceed easily back to Agatti’s airstrip for flight onward.',
        ],
      },
    ],
  },
  'daman-diu': {
    region: 'india',
    routeLabel: 'Diu Sea Fort · St. Paul’s Vaults · Naida Sandstone Caves · Nagoa Palms',
    days: [
      {
        title: 'Sixteenth-Century Diu Sea Fort & Baroque St. Paul’s',
        locationCovered: 'Old Diu Harbour Quarter',
        visitDuration: '4 Hours',
        narrative:
          'Walk broad ocean battlements and gleaming white limestone vaults echoing maritime Portuguese history along Gujarat’s shore.',
        image: MEDIA.diu,
        fallbackImage: FALLBACK_BY_REGION.beach,
        imageCaption: 'Limestone ramparts and lighthouse towers at Diu Fort above crashing surf',
        localHighlight: 'Looking across the harbour channel directly toward the stone sea fortress Pani Kotha.',
        travelTip: 'Diu’s compact island avenues reward renting an electric scooter or bicycle effortlessly.',
        steps: [
          'Arrive easily from Diu airport or Veraval highway gates and settle along peaceful island bay roads.',
          'Trace towering outer bastions, moats, and sunlit lighthouse views inside Diu Sea Fort.',
          'Step into intricately gilded Baroque altar woodwork inside 1610 St. Paul’s Church.',
        ],
      },
      {
        title: 'Naida Sandstone Mazes, Chakratirth & Nagoa Hoka Palms',
        locationCovered: 'Southern Caves & Western Bay',
        visitDuration: 'Full Island Loop',
        narrative:
          'Wander sunbeams slanting into golden subterranean quarried caverns before relaxing beneath curving Hoka palms.',
        image: MEDIA.diu,
        fallbackImage: FALLBACK_BY_REGION.beach,
        imageCaption: 'Quiet palm-lined coastal horizons framing peaceful Arabian bays',
        localHighlight: 'Walking quiet sunset paths at INS Khukri cliff overlook above crashing ocean surf.',
        steps: [
          'Explore cool sculpted natural sandstone corridors at Naida Caves right outside the fort walls.',
          'Pause for uninterrupted coastal cliffs at Chakratirth and serene INS Khukri memorial lawns.',
          'Unwind gently along shaded Hoka palm trails framing calm crescent-shaped Nagoa sands.',
        ],
      },
    ],
  },
  ladakh: {
    region: 'india',
    routeLabel: 'Leh Acclimatisation · Sham Valley · Nubra Dunes · Pangong Tso',
    days: [
      {
        title: 'Arrival in Leh & Essential Altitude Acclimatisation',
        locationCovered: 'Leh Town (3,500 m)',
        visitDuration: 'Gentle Pace',
        narrative:
          'Allow breathing rhythms to adjust gradually at 3,500 metres amid quiet apricot lanes and monastery sunset terraces.',
        image: MEDIA.ladakh,
        fallbackImage: FALLBACK_BY_REGION.mountains,
        imageCaption: 'Whitewashed Ladakhi gompa overlooking the rugged Indus valley',
        localHighlight: 'Sipping warm sea-buckthorn juice on quiet Changspa terraces as golden peaks fade.',
        travelTip: 'Avoid strenuous climbing during your first 24 hours in Leh and prioritize water + light meals.',
        steps: [
          'Arrive at Kushok Bakula Rimpochee Airport and transfer immediately to your mud-brick Leh stay.',
          'Rest peacefully with extra hydration throughout late morning and afternoon.',
          'Take an effortless dusk drive up to Shanti Stupa for sweeping views across Leh town.',
        ],
      },
      {
        title: 'Indus Dawn at Thiksey Gompa & Hemis Courtyard',
        locationCovered: 'Indus Valley East',
        visitDuration: '5 to 6 Hours',
        narrative:
          'Witness centuries-old terraced Buddhist chapels clinging to dramatic hillsides above willow-lined Indus fields.',
        image: MEDIA.ladakh,
        fallbackImage: FALLBACK_BY_REGION.mountains,
        imageCaption: 'Tiered monastic halls ascending rugged Himalayan slopes',
        localHighlight: 'Observing tranquil morning prayer trumpets echoing down across Indus barley fields.',
        steps: [
          'Arrive early at 12-storey Thiksey Monastery timed cleanly for serene morning assembly.',
          'Continue eastward to rich relic galleries at Hemis Monastery and historic Shey Palace ruins.',
          'Return to Leh along flat valley roads ahead of tomorrow’s pass climb.',
        ],
      },
      {
        title: 'Over Khardung La Pass into Nubra Oasis & Hunder Dunes',
        locationCovered: 'Nubra Valley (3,050 m)',
        visitDuration: '5–6 Hours Drive',
        narrative:
          'Ascend dizzying glacial hairpins before dropping abruptly into silver poplar rivers and cold sand dunes.',
        image: MEDIA.spiti,
        fallbackImage: FALLBACK_BY_REGION.mountains,
        imageCaption: 'High desert peaks bordering Nubra Valley rivers',
        localHighlight: 'Sunset stroll past double-humped Bactrian camels beside Diskit’s giant riverside Buddha.',
        steps: [
          'Drive carefully up snow-dusted Khardung La (brief photo stop only due to high altitude).',
          'Descend into sunlit Diskit Monastery overlooking vast Shayok confluence plains.',
          'Unwind along rolling silver sand dunes near Hunder villages before overnight camp/stay.',
        ],
      },
      {
        title: 'Cobalt Waters of Pangong Tso & Return to Leh',
        locationCovered: 'Pangong Lake (4,225 m)',
        visitDuration: 'Full Day Scenic Traverse',
        narrative:
          'Follow the Shyok river route to shimmering mineral shores shifting continuously from teal to sapphire blue.',
        image: MEDIA.pangong,
        fallbackImage: FALLBACK_BY_REGION.mountains,
        imageCaption: 'High-altitude turquoise waters at Pangong Tso framed by arid peaks',
        localHighlight: 'Watching migratory Brahminy ducks shimmer against stark mineral mountains.',
        steps: [
          'Trace rugged river tracks east along the Shyok canyon toward Spangmik lakefront.',
          'Spend relaxed hours walking clean stony shorelines away from parked vehicles.',
          'Cross back across Chang La ridge toward Leh for your closing evening.',
        ],
      },
    ],
  },
  varanasi: {
    region: 'india',
    routeLabel: 'Dawn River Ghats · Sarnath Stupas · Handloom Alleys',
    days: [
      {
        title: 'Assi Sunrise Rowing & Winding Stone Ghats Walk',
        locationCovered: 'Ganga Riverfront & Old Quarter',
        visitDuration: 'Full Day',
        narrative:
          'Witness dawn river melodies unfold past sandstone stairways before stepping into serene Sarnath deer parks.',
        image: MEDIA.varanasi,
        fallbackImage: FALLBACK_BY_REGION.heritage,
        imageCaption: 'Ceremonial riverfront ghats illuminated beside calm Ganga bends',
        localHighlight: 'Warm winter Malaiyo milk foam in Chowk and Banarasi weaver Jacquard looms.',
        steps: [
          'Glide gently downstream by wooden boat from Assi toward Manikarnika as dawn sunlight gilds temple spires.',
          'Stroll historic stone lanes sampling crispy kachori breakfasts tucked behind Vishwanath Dham.',
          'Spend cool afternoon hours at tranquil Sarnath ruins and Dhamek Stupa gardens.',
          'Witness evening brass oil-lamp prayers along Dashashwamedh river steps.',
        ],
      },
    ],
  },
  sikkim: {
    region: 'india',
    routeLabel: 'Darjeeling Tea Ridges · Gangtok Monasteries · Tsomgo Ridge',
    days: [
      {
        title: 'Darjeeling Steam Heritage & Single-Estate Tea Trails',
        locationCovered: 'Darjeeling Hills',
        visitDuration: '5 Hours',
        narrative:
          'Breathe aromatic first-flush mountain mist overlooking terraced slopes and narrow-gauge railway bends.',
        image: MEDIA.darjeeling,
        fallbackImage: FALLBACK_BY_REGION.east,
        imageCaption: 'Terraced tea estates rising toward mist-cloaked eastern peaks',
        localHighlight: 'Fresh orthodox tea tasting overlooking Chota Rangit valleys.',
        steps: [
          'Catch soft dawn colours across Kanchenjunga peaks from clear eastern ridges.',
          'Trace scenic Toy Train curves at Batasia Loop and tranquil Ghoom Monastery murals.',
          'Walk rolling organic camellia rows at Happy Valley estate before relaxing on Chaurasta.',
        ],
      },
      {
        title: 'Teesta Gorge Ascent into Gangtok & Glacial Lakes',
        locationCovered: 'Gangtok & East Sikkim',
        visitDuration: 'Full Day',
        narrative:
          'Climb through lush eastern river canyons toward peaceful monasteries and high-altitude snow basins.',
        image: MEDIA.sikkim,
        fallbackImage: FALLBACK_BY_REGION.east,
        imageCaption: 'Fluttering Tibetan prayer flags overlooking Himalayan valleys, Sikkim',
        localHighlight: 'Evening car-free promenade coffee along Gangtok’s floral MG Marg.',
        steps: [
          'Follow the turquoise Teesta river canyon upward into clean hilltop Gangtok.',
          'Visit Rumtek Monastery’s gilded prayer halls and Research Institute craft archives.',
          'Weather and permits confirming, ascend to misty high glacial waters at Tsomgo Lake.',
        ],
      },
    ],
  },
  japan: {
    region: 'international',
    routeLabel: 'Tokyo Cedar Shrines · Hakone Fuji · Kyoto Timber Alleys · Nara',
    days: [
      {
        title: 'Asakusa Lanterns & Modern Tokyo Neighbourhoods',
        locationCovered: 'Tokyo, Japan',
        visitDuration: 'Full Orientation Day',
        narrative:
          'Balance Edo-period wooden temple gates beside Meiji forest walkways and electric Shibuya evenings.',
        image: MEDIA.kyoto,
        fallbackImage: FALLBACK_BY_REGION.international,
        imageCaption: 'Sunlit traditional Japanese wooden streetscapes welcoming travellers',
        localHighlight: 'Fresh warm ningyo-yaki pastries baked along Asakusa’s Nakamise approach.',
        steps: [
          'Arrive seamlessly via airport express rail and settle into central Tokyo accommodation.',
          'Enter calm forested gravel avenues beneath Meiji Jingu Shrine beside Harajuku.',
          'Stroll through crimson thunder gates at Senso-ji in historic Asakusa before neon Shibuya dusk.',
        ],
      },
      {
        title: 'Shinkansen Westward to Kyoto’s Machiya & Bamboo Groves',
        locationCovered: 'Kyoto & Arashiyama',
        visitDuration: 'Full Day',
        narrative:
          'Glide effortlessly at 300 km/h into wooden latticed lanes, bamboo canyons, and moss temple gardens.',
        image: MEDIA.kyoto,
        fallbackImage: FALLBACK_BY_REGION.international,
        imageCaption: 'Quiet timber townhouses along Higashiyama stone paths, Kyoto',
        localHighlight: 'Uji matcha whisked gently beside lantern-lit Gion wooden canals.',
        steps: [
          'Board the Tokaido Shinkansen bullet rail watching Mt Fuji weather horizons en route west.',
          'Walk soaring green Arashiyama bamboo trails and river bridges before crowds arrive.',
          'Spend twilight stepping past sloped wooden storefronts of Ninenzaka and Higashiyama.',
        ],
      },
    ],
  },
  switzerland: {
    region: 'international',
    routeLabel: 'Lucerne Chapel Bridge · Interlaken Peaks · Matterhorn Zermatt',
    days: [
      {
        title: 'Lucerne’s Covered Timber Bridge & Emerald Lake Cruise',
        locationCovered: 'Lucerne & Central Switzerland',
        visitDuration: 'Half Day',
        narrative:
          'Open cleanly with medieval painted wood bridges mirrored across alpine waters beneath Mt Pilatus.',
        image: MEDIA.switzerland,
        fallbackImage: FALLBACK_BY_REGION.international,
        imageCaption: 'Chalet rooftops framing jagged alpine glacier summits in Switzerland',
        localHighlight: 'Lakeside steamer deck breeze paired with warm freshly tempered Swiss chocolate.',
        steps: [
          'Step off Swiss Federal Railways straight into Old Town Lucerne along Lake Vierwaldstättersee.',
          'Cross 14th-century Chapel Bridge (Kapellbrücke) past painted triangular roof beams.',
          'Stroll stone ramparts and tranquil Lion Monument pools before twilight.',
        ],
      },
      {
        title: 'Zermatt Car-Free Village & Gornergrat Matterhorn Viewpoint',
        locationCovered: 'Zermatt / Bernese Oberland',
        visitDuration: 'Full Alpine Day',
        narrative:
          'Ascend cleanly aboard crimson electric cogwheels staring straight across iconic glacier crests.',
        image: MEDIA.switzerland,
        fallbackImage: FALLBACK_BY_REGION.international,
        imageCaption: 'Crisp snow ridges rising behind Zermatt wooden chalets',
        localHighlight: 'Warm alpine rösti overlooking 29 four-thousand-metre peaks at Gornergrat.',
        steps: [
          'Travel car-free via Visp valley rail up into shingle-roofed alpine Zermatt.',
          'Ride the scenic Gornergrat cogwheel railway up toward glacier moraines and Riffelsee pools.',
          'Walk timber Hinterdorf lanes in quiet alpine dusk before dining.',
        ],
      },
    ],
  },
  dubai: {
    region: 'international',
    routeLabel: 'Al Fahidi Wind-Towers · Lahbab Red Dunes · Downtown Skyline · Abu Dhabi',
    days: [
      {
        title: 'Al Fahidi Heritage Wind-Towers, Creek Abra & Marina Lights',
        locationCovered: 'Dubai Creek & Marina',
        visitDuration: 'Full City Day',
        narrative:
          'Anchor dazzling skyscraper vistas firmly in Dubai’s historic pearl-trading creek lanes and golden water crossings.',
        image: MEDIA.dubai,
        fallbackImage: FALLBACK_BY_REGION.international,
        imageCaption: 'Warm twilight reflecting across shimmering Dubai Marina skyscrapers',
        localHighlight: 'Cross Dubai Creek aboard a traditional timber 1-AED Abra boat beside spice docks.',
        steps: [
          'Stroll shaded coral-and-gypsum alleys through restored Al Fahidi Historical Neighbourhood.',
          'Cross Dubai Creek by timber Abra toward aromatic saffron and frankincense Deira Souks.',
          'Transition downtown by evening to watch fountain choreography below Burj Khalifa.',
        ],
      },
      {
        title: 'Golden Lahbab Dunes & Abu Dhabi’s Marble Grand Mosque',
        locationCovered: 'Dubai Desert & Abu Dhabi',
        visitDuration: 'Full Excursion Day',
        narrative:
          'Balance serene architectural white-marble courtyards with sweeping desert ridges bathed in sunset crimson.',
        image: MEDIA.rajasthan,
        fallbackImage: FALLBACK_BY_REGION.desert,
        imageCaption: 'Expansive golden sand dunes aglow under warm late afternoon sun',
        localHighlight: 'Quiet date-filled Arabian kahwa beneath clear desert dusk skies.',
        steps: [
          'Follow coastal highways south into serene reflective pools surrounding Sheikh Zayed Grand Mosque.',
          'Return east into high terracotta ridges of Lahbab Desert for late afternoon dune horizon views.',
          'Enjoy unhurried evening dinner under quiet desert stars before returning to Dubai.',
        ],
      },
    ],
  },
  singapore: {
    region: 'international',
    routeLabel: 'Gardens by the Bay · Sentosa Coast · KL Petronas & Batu Caves',
    days: [
      {
        title: 'Singapore Waterfront Conservatories & Civic Heritage',
        locationCovered: 'Singapore',
        visitDuration: 'Full Day',
        narrative:
          'Pair mist-cooled botanical domes with vibrant Little India markets and Merlion harbour paths.',
        image: MEDIA.singapore,
        fallbackImage: FALLBACK_BY_REGION.international,
        imageCaption: 'Gardens by the Bay conservatories beneath Singapore Marina skyline',
        localHighlight: 'Evening hawker dinner sampling fresh local satay, dosas, and sugarcane juice.',
        steps: [
          'Explore Singapore’s civic riverbanks from Merlion Park toward colourful Clarke Quay shophouses.',
          'Step inside Cloud Forest waterfall biomes and Supertree elevated skywalks at Gardens by the Bay.',
          'Witness evening light choreography across Marina Bay promenade before resting.',
        ],
      },
      {
        title: 'Kuala Lumpur’s Twin Towers & Rainbow Limestone Sanctuary',
        locationCovered: 'Kuala Lumpur, Malaysia',
        visitDuration: 'Full Day',
        narrative:
          'Climb rainbow steps carved into towering Batu limestone cliffs before returning to sunlit KLCC gardens.',
        image: MEDIA.malaysia,
        fallbackImage: FALLBACK_BY_REGION.international,
        imageCaption: 'Silver Petronas Twin Towers soaring above KLCC treetops',
        localHighlight: 'Hot pulled teh tarik tea beside Jalan Alor or Little India Brickfields.',
        steps: [
          'Ascend the striking Batu Caves stairway into sunlit cathedral limestone caverns north of KL.',
          'Tour Merdeka Square colonial heritage facades and Central Market handicraft halls.',
          'Admire illuminated Petronas Twin Towers reflecting cleanly across evening KLCC lake fountains.',
        ],
      },
    ],
  },
  bali: {
    region: 'international',
    routeLabel: 'Ubud Rice Terraces · Tirta Empul · Nusa Penida · Uluwatu Cliffs',
    days: [
      {
        title: 'Ubud Jungle Paddies & Sacred Spring Courtyards',
        locationCovered: 'Ubud Uplands, Bali',
        visitDuration: 'Full Cultural Day',
        narrative:
          'Discover stepped green volcanic valleys, mossy stone temples, and soulful craft guilds inland.',
        image: MEDIA.bali,
        fallbackImage: FALLBACK_BY_REGION.beach,
        imageCaption: 'Stepped emerald Tegallalang rice paddies catching warm Ubud sunlight',
        localHighlight: 'Morning coconut-bowl breakfast facing lush rainforest river ravines.',
        steps: [
          'Walk quiet early paths through Tegallalang terraced paddies ahead of noon sun.',
          'Observe carved stone fountains and morning offerings around Tirta Empul courtyard.',
          'Explore wood-carving villages and evening Kecak courtyard performances around central Ubud.',
        ],
      },
      {
        title: 'Southern Sea Cliffs & Island Turquoise Bays',
        locationCovered: 'Nusa Penida / Uluwatu Coast',
        visitDuration: 'Full Day',
        narrative:
          'Pair dramatic sheer white limestone coves with serene sunset swells curling below Uluwatu shrines.',
        image: MEDIA.andaman,
        fallbackImage: FALLBACK_BY_REGION.beach,
        imageCaption: 'Clear cobalt ocean cove fringed by steep tropical limestone cliffs',
        localHighlight: 'Watching open ocean sunsets calmly from cliff walkways.',
        steps: [
          'Take morning coastal boats to Kelingking and Broken Beach cliffs or relax along Jimbaran coves.',
          'Follow shaded cliff paths beside Uluwatu sea shrine during late afternoon golden hour.',
        ],
      },
    ],
  },
  vietnam: {
    region: 'international',
    routeLabel: 'Hanoi Old Quarter · Ha Long Limestone Bay · Hoi An Lanterns',
    days: [
      {
        title: 'Hanoi Lakeside Quarter & Limestone Karst Bay Sailing',
        locationCovered: 'Hanoi to Ha Long Bay',
        visitDuration: 'Full Cruise Leg',
        narrative:
          'Move gently from leafy lakeside cafés onto wooden junks gliding through mist-wreathed sea pillars.',
        image: MEDIA.vietnam,
        fallbackImage: FALLBACK_BY_REGION.international,
        imageCaption: 'Traditional wooden boats sailing past forested limestone karsts, Ha Long Bay',
        localHighlight: 'Sipping velvety Hanoi egg coffee along tranquil Hoan Kiem morning terraces.',
        steps: [
          'Wander shaded lanes circling Hoan Kiem Lake and Temple of Literature courtyards.',
          'Travel east to board a tranquil day or overnight cruise slipping between soaring karst peaks.',
          'Kayak quietly around emerald coves and wake up to misty ocean horizons.',
        ],
      },
      {
        title: 'Lantern-Lit Thu Bon Waterways in Historic Hoi An',
        locationCovered: 'Hoi An Ancient Town, Vietnam',
        visitDuration: 'Full Town Exploration',
        narrative:
          'Mustard-walled merchant shops, covered Japanese timber bridges, and silk lanterns frame calm evening rivers.',
        image: MEDIA.vietnam,
        fallbackImage: FALLBACK_BY_REGION.international,
        imageCaption: 'Calm Asian riverfront avenues glowing warmly toward dusk',
        localHighlight: 'Pedalling flat green island paths toward organic Cam Thanh palm villages.',
        steps: [
          'Stroll pedestrianised Ancient Town alleys stopping inside quiet tea rooms and tailor workshops.',
          'Cycle gentle rice-field tracks along Cam Kim island before lantern illumination at dusk.',
        ],
      },
    ],
  },
  thailand: {
    region: 'international',
    routeLabel: 'Bangkok River Shrines · Krabi Karst Bays & Railay Sands',
    days: [
      {
        title: 'Chao Phraya Gilded Spires & Old Bangkok Markets',
        locationCovered: 'Bangkok Riverfront',
        visitDuration: 'Full City Day',
        narrative:
          'Skip highway congestion along public express riverboats linking golden temple roofs and quiet canal cafés.',
        image: MEDIA.thailand,
        fallbackImage: FALLBACK_BY_REGION.beach,
        imageCaption: 'Towering coastal limestone cliffs beside calm jade Andaman surf',
        localHighlight: 'Sweet ripe mango over warm salted coconut sticky rice at street market stalls.',
        steps: [
          'Ride public Chao Phraya orange-flag ferries straight past ornate Grand Palace and Wat Arun spires.',
          'Browse blooming jasmine garlands and fresh fruit pyramids inside Pak Khlong Talat.',
        ],
      },
      {
        title: 'Andaman Sea Lagoons & Railay Limestone Cliffs',
        locationCovered: 'Krabi Coast, Thailand',
        visitDuration: 'Full Island Day',
        narrative:
          'Sail cleanly past sheer vertical sea stacks into crystalline reef lagoons accessible solely by boat.',
        image: MEDIA.thailand,
        fallbackImage: FALLBACK_BY_REGION.beach,
        imageCaption: 'Longtail boat coves beneath lush Railay Beach limestone walls',
        localHighlight: 'Snorkelling calm coral shoals followed by barefoot sunset strolls on Ao Nang.',
        steps: [
          'Board coastal longtail boats skirting Phra Nang sea caves and calm Four-Island lagoons.',
          'Swim shallow turquoise sandbars before returning to Ao Nang waterfront promenades at dusk.',
        ],
      },
    ],
  },
}

const KEYWORD_TO_ROUTE = [
  { key: 'rajasthan', words: ['rajasthan', 'udaipur', 'jaipur', 'jaisalmer', 'jodhpur'] },
  { key: 'kashmir', words: ['kashmir', 'srinagar', 'pahalgam', 'gulmarg', 'sonamarg'] },
  { key: 'kerala', words: ['kerala', 'munnar', 'alleppey', 'kochi', 'wayanad'] },
  { key: 'himachal', words: ['himachal', 'shimla', 'manali', 'spiti', 'dharamshala'] },
  { key: 'meghalaya', words: ['meghalaya', 'shillong', 'cherrapunji', 'dawki'] },
  { key: 'goa', words: ['goa'] },
  { key: 'andaman', words: ['andaman', 'havelock', 'neil island'] },
  { key: 'hyderabad', words: ['hyderabad'] },
  { key: 'kolkata', words: ['kolkata', 'calcutta'] },
  { key: 'ladakh', words: ['ladakh', 'leh', 'pangong', 'nubra'] },
  { key: 'varanasi', words: ['varanasi', 'kashi', 'banaras'] },
  { key: 'sikkim', words: ['sikkim', 'darjeeling', 'gangtok'] },
  { key: 'kaziranga', words: ['kaziranga', 'guwahati'] },
  { key: 'gujarat-kutch', words: ['kutch', 'gujarat', 'bhuj'] },
  { key: 'tawang', words: ['tawang', 'arunachal', 'dirang'] },
  { key: 'lakshadweep', words: ['lakshadweep', 'agatti', 'kalpeni'] },
  { key: 'daman-diu', words: ['daman', 'diu'] },
  { key: 'japan', words: ['japan', 'tokyo', 'kyoto'] },
  { key: 'switzerland', words: ['switzerland', 'swiss', 'zermatt', 'lucerne'] },
  { key: 'dubai', words: ['dubai', 'abu dhabi'] },
  { key: 'singapore', words: ['singapore', 'malaysia'] },
  { key: 'bali', words: ['bali', 'ubud', 'indonesia'] },
  { key: 'vietnam', words: ['vietnam', 'hanoi', 'ha long', 'hoi an'] },
  { key: 'thailand', words: ['thailand', 'bangkok', 'krabi'] },
]

function padDay(n) {
  return `DAY ${String(n).padStart(2, '0')}`
}

/**
 * Convert legacy morning/afternoon/evening schedule step into clean numbered travel-agency format.
 */
export function convertStepToAgencyDay(step, idx, pkg) {
  if (Array.isArray(step.steps) && step.steps.length > 0 || Array.isArray(step.stopDetails) && step.stopDetails.length > 0) {
    return {
      dayNumber: step.dayNumber || padDay(idx + 1),
      title: step.title,
      locationCovered: step.locationCovered || pkg?.destination || 'Scheduled Circuit',
      visitDuration: step.visitDuration || '',
      travelTip: step.travelTip || '',
      transferGuidance: step.transferGuidance || '',
      narrative: step.narrative || '',
      image: step.image || pkg?.image,
      fallbackImage: step.fallbackImage || pkg?.fallbackImage,
      imageCaption: step.imageCaption || step.title,
      steps: step.steps || [],
      stopDetails: step.stopDetails || null,
      alternativeOption: step.alternativeOption || null,
      localHighlight: step.localHighlight || (step.optional && step.optional !== 'None' ? step.optional : ''),
      confirmedStay: step.stay && step.stay !== 'N/A (Departure Day)' ? step.stay : '',
      confirmedMeals: step.meals || '',
    }
  }

  const sequence = []
  if (step.transport && idx === 0) sequence.push(step.transport)
  if (step.morning) sequence.push(step.morning)
  if (step.afternoon) sequence.push(step.afternoon)
  if (step.evening) sequence.push(step.evening)
  if (step.transport && idx > 0) sequence.push(`Planned road/transfer segment: ${step.transport}.`)
  if (step.stay && step.stay !== 'N/A (Departure Day)') {
    sequence.push(`Overnight accommodation stay in ${step.overnight || pkg?.destination}: ${step.stay}.`)
  }

  return {
    dayNumber: padDay(idx + 1),
    title: step.title,
    locationCovered: step.overnight && step.overnight !== 'Departure' ? step.overnight : pkg?.destination || 'Journey Stage',
    narrative: pkg?.epithet || '',
    image: pkg?.gallery?.[idx % (pkg.gallery?.length || 1)]?.src || pkg?.image,
    fallbackImage: pkg?.fallbackImage || FALLBACK_BY_REGION.india,
    imageCaption: pkg?.gallery?.[idx % (pkg.gallery?.length || 1)]?.caption || step.title,
    steps: sequence.length > 0 ? sequence : [`Explore ${step.title} along the circuit.`],
    localHighlight: step.optional && step.optional !== 'None' ? step.optional : '',
    confirmedStay: step.stay && step.stay !== 'N/A (Departure Day)' ? step.stay : '',
    confirmedMeals: step.meals || '',
  }
}

/**
 * Build an editorial, realistic agency itinerary for ANY package (live W2 backend record OR main destination),
 * scaling cleanly to `durationDays` without fabricating unconfirmed inclusions or repetitive morning/evening blocks.
 */
export function buildPackageAgencyItinerary(pkg, destinationObj = null) {
  // 1. If package already carries confirmed structured days, elevate them directly
  if (Array.isArray(pkg?.itinerary) && pkg.itinerary.length > 0) {
    return {
      isConfirmedFromSpec: true,
      days: pkg.itinerary.map((step, idx) => convertStepToAgencyDay(step, idx, pkg)),
    }
  }

  // 2. Match curated destination template by exact destination slug / name
  const hay = `${pkg?.destination || ''} ${pkg?.title || pkg?.name || ''} ${destinationObj?.slug || ''}`.toLowerCase()
  const matchedEntry = KEYWORD_TO_ROUTE.find((entry) =>
    entry.words.some((w) => hay.includes(w)),
  )

  const explicitReqDays = Number(pkg?.duration_days ?? pkg?.durationDays)
  const hasExplicitDuration = Number.isFinite(explicitReqDays) && explicitReqDays > 0
  const targetDays = hasExplicitDuration
    ? Math.max(2, Math.min(10, explicitReqDays))
    : null

  if (matchedEntry && CURATED_DESTINATION_ROUTES[matchedEntry.key]) {
    const template = CURATED_DESTINATION_ROUTES[matchedEntry.key]
    const baseDays = template.days
    const effectiveTarget = targetDays ?? baseDays.length
    const selectedDays = []

    if (effectiveTarget <= baseDays.length) {
      if (effectiveTarget === baseDays.length) {
        selectedDays.push(...baseDays)
      } else {
        selectedDays.push(baseDays[0])
        const middleCount = effectiveTarget - 2
        for (let i = 1; i <= middleCount; i += 1) {
          selectedDays.push(baseDays[i])
        }
        if (effectiveTarget >= 2) {
          selectedDays.push(baseDays[baseDays.length - 1])
        }
      }
    } else {
      selectedDays.push(...baseDays.slice(0, baseDays.length - 1))
      let extraIdx = 1
      while (selectedDays.length < effectiveTarget - 1) {
        const refDay = baseDays[extraIdx % (baseDays.length - 1)]
        selectedDays.push({
          ...refDay,
          title: `Extended Exploration: ${refDay.locationCovered.split(',')[0]} Hinterlands`,
          steps: [
            `Dedicated leisure morning inside ${refDay.locationCovered.split(',')[0]} away from peak coach traffic.`,
            `Visit local craft studios, community markets, or surrounding scenic viewpoints.`,
            `Optional guided heritage or nature walk arranged locally based on weather.`,
            `Evening back at accommodation to rest for tomorrow’s leg.`,
          ],
          stopDetails: null,
        })
        extraIdx += 1
      }
      selectedDays.push(baseDays[baseDays.length - 1])
    }

    return {
      isConfirmedFromSpec: false,
      routeLabel: template.routeLabel,
      days: selectedDays.map((day, idx) => ({
        ...day,
        dayNumber: padDay(idx + 1),
        confirmedStay: pkg?.inclusions?.length ? 'Accommodation as per package tier' : '',
        confirmedMeals: pkg?.mealPlan && !/selected itinerary/i.test(pkg.mealPlan) ? pkg.mealPlan : '',
      })),
    }
  }

  // 3. Adaptive Geography- & Catalog-Driven Generator: pulls actual destination attractions,
  // curated dining, local markets, routes & practical tips instead of generic placeholder text.
  const placeName = pkg?.destination || destinationObj?.name || 'Destination'
  const slug = destinationObj?.slug || ''
  const guide = slug ? ALL_DESTINATION_GUIDES[slug] || {} : {}
  const matchedAttrs = ATTRACTIONS_CATALOG.filter(
    (a) =>
      a.destinationSlug === slug ||
      (destinationObj?.linkedAttractions || []).includes(a.slug),
  )

  const fallbackImg =
    destinationObj?.heroImage ||
    pkg?.image ||
    FALLBACK_BY_REGION[pkg?.region || destinationObj?.region || 'india'] ||
    MEDIA.udaipur
  const highlights =
    destinationObj?.highlights?.length > 0
      ? destinationObj.highlights
      : [
          `Historic cultural core and flagship landmarks in ${placeName}`,
          `Surrounding scenic valley, lakefront or coastal viewpoints around ${placeName}`,
          `Traditional handicraft lanes and signature regional cuisine spots`,
        ]

  const firstAttr = matchedAttrs[0]
  const secondAttr = matchedAttrs[1]
  const foodRec = guide.dining?.[0]
  const marketRec = guide.shopping?.[0]
  const routeRec = guide.routes?.[0]
  const firstTip = guide.practicalTips?.[0] || destinationObj?.climateNotes || ''

  const builtDays = []
  const adaptiveTargetDays = targetDays ?? 4
  for (let d = 1; d <= adaptiveTargetDays; d += 1) {
    const galleryItem = destinationObj?.gallery?.[(d - 1) % (destinationObj.gallery?.length || 1)]

    if (d === 1) {
      const steps = [
        `Arrive at the designated arrival hub serving ${placeName} (${(destinationObj?.departureHubs || []).slice(0, 2).join(' / ') || 'regional connections'}).`,
        'Proceed to your selected stay to complete check-in and settle in calmly.',
        firstAttr
          ? `Explore ${firstAttr.name} (${firstAttr.visitDuration || '2–3 hours'}): ${firstAttr.shortSummary}`
          : `Take an unhurried orientation walk exploring ${highlights[0]}.`,
        foodRec
          ? `Unwind over local specialities such as ${foodRec.signatureDish} around ${foodRec.area}.`
          : `End the evening sampling regional tea, snacks, and peaceful historic alleys in ${placeName}.`,
      ]

      builtDays.push({
        dayNumber: padDay(d),
        title: firstAttr
          ? `Arrival in ${placeName} & ${firstAttr.name.split('&')[0].trim()}`
          : `Arrival in ${placeName} & First Orientation Walk`,
        locationCovered: destinationObj?.stateOrCountry || placeName,
        visitDuration: firstAttr?.visitDuration || 'Afternoon Orientation',
        narrative: destinationObj?.epithet || `Settle into the unhurried local rhythm of ${placeName}.`,
        image: firstAttr?.image || galleryItem?.src || fallbackImg,
        fallbackImage: FALLBACK_BY_REGION[destinationObj?.region || pkg?.region || 'india'],
        imageCaption: firstAttr?.gallery?.[0]?.caption || galleryItem?.caption || `${placeName} architectural welcome`,
        steps,
        localHighlight: foodRec ? `${foodRec.signatureDish} (${foodRec.name})` : highlights[0],
        travelTip: firstTip,
        confirmedStay: '',
        confirmedMeals: '',
      })
    } else if (d === adaptiveTargetDays) {
      const steps = [
        marketRec
          ? `Browse morning artisan stalls at ${marketRec.name} (${marketRec.area}) known for ${marketRec.craft}.`
          : `Enjoy a relaxed morning stroll through neighbourhood markets and local craft workshops around ${placeName}.`,
        'Complete checkout within standard accommodation timings.',
        `Proceed smoothly to your designated departure airport or station for return travel.`,
      ]

      builtDays.push({
        dayNumber: padDay(d),
        title: marketRec
          ? `${marketRec.name} Craft Morning & Departure`
          : `Final Keepsakes & Departure from ${placeName}`,
        locationCovered: destinationObj?.stateOrCountry || placeName,
        visitDuration: 'Morning + Transit',
        narrative: `Conclude your ${placeName} journey unhurriedly ahead of return transit.`,
        image: marketRec?.image || galleryItem?.src || fallbackImg,
        fallbackImage: FALLBACK_BY_REGION[destinationObj?.region || pkg?.region || 'india'],
        imageCaption: marketRec ? `${marketRec.name}, ${marketRec.area}` : `${placeName} farewell morning`,
        steps,
        localHighlight: marketRec ? marketRec.craft : `Artisanal local keepsakes from ${placeName}.`,
        travelTip: guide.practicalTips?.[1] || '',
        confirmedStay: '',
        confirmedMeals: '',
      })
    } else {
      const dayAttr = matchedAttrs[(d - 1) % matchedAttrs.length] || secondAttr
      const focus = highlights[(d - 1) % highlights.length]
      const steps = [
        dayAttr
          ? `Set out during optimal visiting window (${dayAttr.bestTimeOfDay}) toward ${dayAttr.name} (${dayAttr.visitDuration}).`
          : `Begin exploring ${focus} around ${placeName}.`,
        dayAttr
          ? `${dayAttr.shortSummary} ${dayAttr.highlights?.[0] ? `Notable highlight: ${dayAttr.highlights[0]}.` : ''}`
          : `Follow quiet side paths linking heritage corners and open local overlooks.`,
        routeRec
          ? `Continue along ${routeRec.title} (${routeRec.area}): ${routeRec.description}`
          : `Pause at a neighbourhood culinary stop reflecting traditional ${placeName} hospitality.`,
        'Return comfortably to your accommodation for the evening.',
      ]

      builtDays.push({
        dayNumber: padDay(d),
        title: dayAttr ? dayAttr.name : `Discovering ${placeName}: ${focus.split('&')[0].trim().slice(0, 42)}`,
        locationCovered: destinationObj?.stateOrCountry || placeName,
        visitDuration: dayAttr?.visitDuration || 'Half to Full Day',
        narrative:
          dayAttr?.description?.slice(0, 155)?.trim()?.replace(/\.$/, '') + '.' ||
          `Immerse into signature landscapes, architecture, and everyday local life around ${placeName}.`,
        image: dayAttr?.image || galleryItem?.src || fallbackImg,
        fallbackImage: FALLBACK_BY_REGION[destinationObj?.region || pkg?.region || 'india'],
        imageCaption: dayAttr?.gallery?.[0]?.caption || galleryItem?.caption || `${placeName} signature landscape`,
        steps,
        localHighlight: dayAttr?.highlights?.[1] || dayAttr?.highlights?.[0] || focus,
        travelTip: dayAttr?.visitorGuidance || firstTip,
        confirmedStay: '',
        confirmedMeals: '',
      })
    }
  }

  return {
    isConfirmedFromSpec: false,
    days: builtDays,
  }
}

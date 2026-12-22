import { MEDIA } from '../mediaAssets'

export const INDIA_CITIES_AND_STATES_GUIDES = {
  hyderabad: {
    whyVisit:
      'Founded around Charminar in 1591 and anchored by Golconda’s granite bastions, Hyderabad weaves Qutb Shahi Indo-Islamic arches, encyclopaedic Nizam museums, tranquil lakeside gardens, Deccani hospitality, and sprawling studio horizons.',
    specialNote:
      'Combines a walkable historic Old City core and hilltop fortresses with vibrant Jubilee Hills woodland parks, modern IT–lakeside hubs, and world-famous biryani kitchens.',
    sourceReferences: [
      'Telangana Tourism Development Corporation (tourism.telangana.gov.in)',
      'Salar Jung Museum & Archaeological Survey archives',
    ],
    stays: [
      {
        name: 'Taj Falaknuma Palace',
        tier: 'Royal Heritage Palace',
        area: 'Engine Bowli Hilltop, Old City Rim',
        whyStay: 'Restored late-19th-century Nizam hill palace looking straight north over Charminar spires.',
        image: MEDIA.stayHeritage,
      },
      {
        name: 'Taj Deccan',
        tier: 'Leafy Heritage Comfort',
        area: 'Road No. 1, Banjara Hills',
        whyStay: 'Spacious manicured gardens anchoring central Banjara Hills halfway between Old City and Hi-Tech.',
        image: MEDIA.hydPalace,
      },
      {
        name: 'ITC Kohenur',
        tier: 'Contemporary Lakeside Luxury',
        area: 'HITEC City · Durgam Cheruvu Bank',
        whyStay: 'Modern Deccan-motif glass wings gazing serenely over boulder-rimmed Durgam Cheruvu lake.',
        image: MEDIA.stayModernHyd,
      },
      {
        name: 'Trident Hyderabad',
        tier: 'Executive Modern Comfort',
        area: 'Hitech City Main Avenue',
        whyStay: 'Sunlit atrium courtyards minutes away from Shilparamam craft stalls and Inorbit waterfront.',
        image: MEDIA.hydLake,
      },
      {
        name: 'The Westin Hyderabad Mindspace',
        tier: 'Urban Business & Leisure Sanctuary',
        area: 'Raheja IT Park, Madhapur',
        whyStay: 'Landscaped multi-pool terraces tucked neatly beside Mindspace gardens and evening cafés.',
        image: MEDIA.stayModernHyd,
      },
      {
        name: 'Avasa Hotel',
        tier: 'Modern Mid-Range Boutique',
        area: 'Sector 1, Madhapur',
        whyStay: 'Clean sky-lounge comfort right beside HITEC Metro and western highway corridors.',
        image: MEDIA.stayHeritage,
      },
    ],
    dining: [
      {
        name: 'Paradise (Secunderabad)',
        category: 'Landmark Biryani Heritage',
        area: 'SD Road, Secunderabad & city branches',
        signatureDish: 'Saffron-scented Hyderabadi Dum Biryani, Mirchi Ka Salan & Double Ka Meetha',
        description:
          'Started in 1953 beside Paradise cinema, beloved for gentle rose-water basmati layering and toasted cashew sweets.',
        image: MEDIA.foodDeccan,
      },
      {
        name: 'Bawarchi (RTC X Roads)',
        category: 'Beloved Classic Deccan Kitchen',
        area: 'Chikkadpally / RTC Crossroads',
        signatureDish: 'Wood-simmered Kacchi Mutton & Chicken Dum Biryani & Shikampuri Kabab',
        description:
          'Original single-branch RTC Crossroads kitchen famed across Hyderabad for bold aromatic cardamom–mace spice balance.',
        image: MEDIA.foodDeccan,
      },
      {
        name: 'Shah Ghouse Café & Restaurant',
        category: 'Old City Culinary Institution',
        area: 'Shalibanda & Tolichowki',
        signatureDish: 'Ramzan–season Paya/Haleem, Irani Chai & rich Dum Biryani platters',
        description:
          'Bustling traditional kitchens anchored deeply in Old City and Tolichowki night-dining rhythms.',
        image: MEDIA.hyderabadCharminar,
      },
      {
        name: 'Chutneys',
        category: 'South Indian Breakfast & Tiffin',
        area: 'Banjara Hills, Jubilee Hills & Kukatpally',
        signatureDish: 'Guntur Idli, MLA Pesarattu, Babai Idli & Six Signature Chutneys',
        description:
          'Celebrated morning tiffin house serving steaming rice cakes with freshly ground peanut, ginger, and ridge-gourd chutneys.',
        image: MEDIA.foodCoastal,
      },
      {
        name: 'Nimrah Café & Bakery',
        category: 'Charminar Irani Tea Ritual',
        area: 'Beside Charminar, Laad Bazaar Gate',
        signatureDish: 'Slow-boiled Irani Chai, warm butter Osmania Biscuits & Tie Biscuits',
        description:
          'Open-air sidewalk cups watching dawn sweep cleanly over Mecca Masjid and Charminar minarets.',
        image: MEDIA.hyderabadCharminar,
      },
    ],
    parksOutdoor: [
      {
        name: 'KBR National Park',
        category: '390-Acre Urban Sanctuary',
        area: 'Jubilee Hills Road No. 2',
        description:
          'Protected dry-deciduous Deccan forest shelter for wild peafowl, pangolins, and shaded morning boulder trails.',
        image: MEDIA.hydLake,
      },
      {
        name: 'Necklace Road & Tank Bund',
        category: 'Lakeside Promenade',
        area: 'Northern & Eastern Hussain Sagar Shores',
        description:
          'Wide waterside walking and cycling boulevard dotted with granite pavilions, Jalavihar parklands, and bronze statues.',
        image: MEDIA.hydLake,
      },
      {
        name: 'Lumbini Park & Hussain Sagar Ferries',
        category: 'Boat Jetty & Musical Fountain Gardens',
        area: 'Opposite Telangana Secretariat',
        description:
          'Shaded lakeside lawn framing boat crossings straight out to the gleaming monolith Buddha atop Gibraltar Rock.',
        image: MEDIA.hydLake,
      },
    ],
    shopping: [
      {
        name: 'Laad Bazaar (Choodi Bazaar)',
        area: 'West of Charminar, Old City',
        craft: 'Hand-set lac bangles, freshwater pearls, Bidri silver-inlaid metalcraft & traditional attar oils',
        image: MEDIA.marketBazaar,
      },
      {
        name: 'Shilparamam Crafts Village',
        area: 'Madhapur, HITEC City',
        craft: 'Artisans from across Telangana & Andhra showcasing Pochampally Ikat, Kalamkari scrolls & terracotta craft',
        image: MEDIA.marketBazaar,
      },
      {
        name: 'Inorbit Mall Cyberabad',
        area: 'Mindspace Madhapur (Lakefront Overlook)',
        craft: 'Spacious waterfront dining, Indian craft boutiques & breezy evening deck facing Durgam Cheruvu',
        image: MEDIA.stayModernHyd,
      },
    ],
    routes: [
      {
        title: '5-Day Heritage, Lakes & Cinema Loop',
        area: 'Old City → Golconda → Musi Museums → Hussain Sagar & Parks → Ramoji',
        duration: '5 Days Recommended',
        description:
          'Spreads architectural sights across morning cool hours before relaxing beside Hussain Sagar, Jubilee Hills parks, and western Madhapur.',
        image: MEDIA.hyderabadGolconda,
      },
    ],
    practicalTips: [
      'Chowmahalla Palace, Salar Jung Museum, and the State Archaeology Museum close every Friday—schedule Old City palaces/museums Tue–Thu or Sat–Sun.',
      'Visit Charminar and Laad Bazaar before 10:00 AM for cleaner photos and calmer lane walks.',
      'Ramoji Film City takes most of a full day (around 60–75 minutes drive via Outer Ring Road from Madhapur/Banjara Hills); depart early at 8:00 AM.',
    ],
  },
  kolkata: {
    whyVisit:
      'Along the Hooghly estuary, Kolkata layers neoclassical domes, hand-pulled trams, river ghats, Kumartuli clay-idol workshops, and Bengali literary & sweet-making heritage.',
    specialNote:
      'Best explored on foot early in the day across Dalhousie heritage facades, College Street book alleys, and Victoria Memorial lawns.',
    sourceReferences: [
      'West Bengal Tourism Department (wbtourism.gov.in)',
      'Victoria Memorial Hall & Indian Museum Archives',
    ],
    stays: [
      {
        name: 'The Oberoi Grand & Fairlawn Hotel',
        tier: 'Heritage Luxury & Classic Character',
        area: 'Chowringhee (Esplanade) & Sudder Street',
        whyStay: '19th-century neoclassical veranda architecture walking distance from Maidan gardens.',
        image: MEDIA.stayHeritage,
      },
      {
        name: 'The Glenburn Penthouse & Rajbari Bawali',
        tier: 'Boutique Heritage Stays',
        area: 'Park Street Axis & South 24 Parganas',
        whyStay: 'Intimate Bengali hospitality featuring sunlit verandas overlooking Victoria domes.',
        image: MEDIA.kolkataVictoria,
      },
      {
        name: 'Park Street & Salt Lake City Inns',
        tier: 'Mid-Range Comfort',
        area: 'Park Street & Bidhannagar',
        whyStay: 'Easy Metro access straight toward Old North Kolkata and Park Street eateries.',
        image: MEDIA.kolkataHowrah,
      },
    ],
    dining: [
      {
        name: '6 Ballygunge Place & Kasturi',
        category: 'Traditional Bengali Kitchens',
        area: 'Ballygunge & New Market Precinct',
        signatureDish: 'Shorshe Ilish, Chingri Malai Curry, Kosha Mangsho & Luchi Cholar Dal',
        description:
          'Home-style Bengali courses celebrating pungent mustard oil, poppy-seed paste, and slow-simmered gravies.',
        image: MEDIA.foodCoastal,
      },
      {
        name: 'Flurys, Indian Coffee House & Balaram Mullick',
        category: 'Heritage Tearooms & Sandesh Makers',
        area: 'Park Street, College Street & Bhowanipore',
        signatureDish: 'Baked Nolen Gur Sandesh, Rum Balls & Coffee House Chicken Cutlets',
        description:
          'Civic gathering institutions uniting old European tea rooms, student addas, and delicate chhana confections.',
        image: MEDIA.foodDeccan,
      },
    ],
    shopping: [
      {
        name: 'College Street Boi Para, New Market & Gariahat',
        area: 'North & South Kolkata',
        craft: 'Baluchari & Dhakai Jamdani cottons, rare Bengali books, Terracotta crafts & artisanal Sandesh',
        image: MEDIA.marketBazaar,
      },
    ],
    routes: [
      {
        title: 'Hooghly Dawn Ferry, Mullick Ghat & Kumartuli Sculptors Walk',
        area: 'Howrah Crossing → Baghbazar / Sovabazar',
        duration: 'Morning (3–4 hrs)',
        description:
          'Threads vibrant flower wholesalers beside Howrah Bridge with earthen courtyard studios crafting festival idols.',
        image: MEDIA.kolkataHowrah,
      },
    ],
    practicalTips: [
      'Explore North Kolkata’s Marble Palace, Pathuriaghata, and Kumartuli in calm morning hours when ateliers welcome polite observers.',
      'Kolkata Metro North–South & East–West lines bypass central avenue traffic quickly between Park Street, Esplanade, Kalighat, and Howrah.',
    ],
  },
  varanasi: {
    whyVisit:
      'Step-cut stone ghats curve three miles along the westward arc of the Ganga—linking ancient dawn river prayers, Sarnath Buddhist stupas, and luminous silk-weaving looms.',
    specialNote:
      'Unforgettable by wooden boat at first light before threading the winding medieval stone galis behind Vishwanath Dham.',
    sourceReferences: ['UP Tourism — Varanasi & Sarnath Heritage Circle'],
    stays: [
      {
        name: 'BrijRama Palace / Nadesar Palace / Assi Riverfront Guesthouses',
        tier: 'Ghat Heritage & Quiet Courtyard Stays',
        area: 'Darbhanga Ghat, Nadesar & Assi Ghat',
        whyStay: 'Stepping directly onto stone steps or shaded palace gardens minutes from evening river lamps.',
        image: MEDIA.varanasi,
      },
    ],
    dining: [
      {
        name: 'Deena Chaat Bhandar, Blue Lassi & Kashi Kitchens',
        category: 'Historic Alley Chaat & Sattvic Fare',
        area: 'Godowlia, Kachori Gali & Assi Ghat',
        signatureDish: 'Tamatar Chaat, Banarasi Kachori Sabzi, winter Malaiyo & earthen Kulhad Lassi',
        description:
          'Tangy, cardamom-kissed riverside street traditions unmatched across northern India.',
        image: MEDIA.varanasi,
      },
    ],
    shopping: [
      {
        name: 'Madanpura & Thatheri Bazaar Loom Quarters',
        area: 'Old Varanasi Weavers District',
        craft: 'GI-tagged handwoven Banarasi Katan silk sarees, brocades, brass vessels & wooden toys',
        image: MEDIA.varanasi,
      },
    ],
    practicalTips: [
      'Rise for 5:30 AM river boats departing Assi Ghat—morning mist and quiet bells offer Varanasi’s calmest atmosphere.',
    ],
  },
  hampi: {
    whyVisit:
      'Granite boulder ridges cradle 14th-century Vijayanagara mandapas, stone chariots, and quiet coracle river crossings beside lush Tungabhadra banana plantations.',
    specialNote:
      'UNESCO landscape best explored cleanly by bicycle or quiet dawn walks across Vittala and Virupaksha ruins.',
    sourceReferences: ['Karnataka Tourism & ASI Hampi Group of Monuments'],
    stays: [
      {
        name: 'Evolve Back Kamalapura / Heritage Cottages',
        tier: 'Palace Architecture & Hospet/Anegundi Retreats',
        area: 'Kamalapura & Sanapur Across-River Belt',
        whyStay: 'Stone-vaulted suites modelling Vijayanagara bath houses surrounded by quiet paddy fields.',
        image: MEDIA.hampi,
      },
    ],
    dining: [
      {
        name: 'Mango Tree & Riverfront Coracle Kitchens',
        category: 'Orchard & South Indian Meals',
        area: 'Hampi Bazaar & Anegundi',
        signatureDish: 'Jolada Rotti, Ragi Mudde, Banana Leaf Thali & Mango Lassi',
        description:
          'Shaded stone gardens serving slow-simmered Deccan village curries beside temple walls.',
        image: MEDIA.hampi,
      },
    ],
    practicalTips: [
      'Granite rocks radiate strong heat after 11 AM; schedule Matanga Hill sunrise and Vittala walks right after opening.',
    ],
  },
  lucknow: {
    whyVisit:
      'Home to Bara Imambara’s gravity-defying vaulted halls, Rumi Darwaza arches, Chikankari embroidery quarters, and refined Awadhi culinary heritage.',
    sourceReferences: ['Uttar Pradesh Tourism — Awadh Heritage'],
    stays: [
      {
        name: 'Taj Mahal Lucknow / Lebua Heritage / Clarks Avadh',
        tier: 'Gomti Waterfront & Art-Deco Heritage',
        area: 'Gomti Nagar, Mall Avenue & Mahatma Gandhi Marg',
        whyStay: 'Green landscaped avenues close to colonial Residency lawns and Old City chowks.',
        image: MEDIA.lucknow,
      },
    ],
    dining: [
      {
        name: 'Tunday Kababi, Idris & Sharma Ji Ki Chai',
        category: 'Iconic Chowk & Hazratganj Institutions',
        area: 'Akbari Gate (Chowk), Aminabad & Lalbagh',
        signatureDish: 'Melt-in-mouth Galouti with Ulte Tawe Ka Paratha & Makhan Malai (winter)',
        description:
          'Centuries-old slow-roasting techniques utilizing aromatic rose water, vetiver, and saffron.',
        image: MEDIA.lucknow,
      },
    ],
    shopping: [
      {
        name: 'Chowk & Janpath Markets',
        area: 'Old Lucknow & Hazratganj',
        craft: 'Hand-stitched Chikankari muslin kurtas, Attar distilled floral perfumes & Zardozi embroidery',
        image: MEDIA.marketBazaar,
      },
    ],
    practicalTips: [
      'Hire only officially badge-verified guides at Bara Imambara for safe passage through Bhool Bhulaiya’s upper masonry mazes.',
    ],
  },
  delhi: {
    whyVisit:
      'Seven historical cities overlap—combining Sultanate stone domes at Mehrauli, Mughal sandstone gardens, Lutyens boulevards, museums, and India’s richest regional cuisines.',
    sourceReferences: ['Delhi Tourism (delhitourism.gov.in) & ASI Delhi Circle'],
    stays: [
      {
        name: 'The Imperial / Claridges / Lodhi Colony & Hauz Khas Boutiques',
        tier: 'Historic Colonial Grand & Leafy Neighbourhood Stays',
        area: 'Janpath, Aurangzeb Road & South Delhi Parks',
        whyStay: 'Veranda lawns walking steps away from shaded Khan Market and Lodhi Gardens.',
        image: MEDIA.delhiGate,
      },
    ],
    dining: [
      {
        name: 'Karim’s, Paranthe Wali Gali, Andhra Bhavan & Carnatic Café',
        category: 'Old Delhi Heritage & Regional State Canteens',
        area: 'Jama Masjid, Chandni Chowk, Ashoka Road & Lodhi',
        signatureDish: 'Chandni Chowk Chaat, Nihari, Malleshwaram Dosa & Jalebi',
        description:
          'Unmatched span uniting Shahjahanabad recipes with authentic regional kitchens from every Indian state.',
        image: MEDIA.delhiHumayun,
      },
    ],
    shopping: [
      {
        name: 'Dilli Haat, Janpath, Khan Market & Chandni Chowk Kinari',
        area: 'INA & Central Delhi',
        craft: 'Artisans directly from 28 Indian states, handloom textiles, silver jewellery & Dariba perfume stalls',
        image: MEDIA.delhiGate,
      },
    ],
    practicalTips: [
      'Delhi Metro Airport, Yellow, and Violet lines cut directly past Old Delhi, Connaught Place, Humayun’s Tomb/JLN, and Qutub Minar effortlessly.',
    ],
  },
  mumbai: {
    whyVisit:
      'Arabian Sea waves crash beside Marine Drive Art Deco curves, Elephanta island basalt caves, Kala Ghoda museums, and dynamic harbour trade lanes.',
    sourceReferences: ['Maharashtra Tourism & Mumbai Heritage Conservation'],
    stays: [
      {
        name: 'Taj Mahal Palace / Abode Bombay / Bandra Heritage Cottages',
        tier: 'Harbour Landmarks & Walkable Boutique',
        area: 'Apollo Bunder, Colaba & Pali Hill Bandra',
        whyStay: 'Gothic-Saracenic harbour balconies and quiet lane cafés beside leafy heritage precincts.',
        image: MEDIA.mumbai,
      },
    ],
    dining: [
      {
        name: 'Britannia & Co., Kyani & Co., Trishna & Swati Snacks',
        category: 'Irani Cafés, Parsi Kitchens & Coastal Dining',
        area: 'Ballard Estate, Dhobi Talao, Fort & Tardeo',
        signatureDish: 'Berry Pulao, Panki Chutney, Bun Maska & Konkan Butter Garlic Crab',
        description:
          'Storied century-old wooden-chair Irani bakeries alongside crisp Gujarati and coastal Konkan plates.',
        image: MEDIA.mumbai,
      },
    ],
    shopping: [
      {
        name: 'Colaba Causeway, Kala Ghoda & Crawford Market',
        area: 'South Mumbai',
        craft: 'Design galleries, Alphonso seasonal mangoes, dry fruit spice stalls & vintage brass collectibles',
        image: MEDIA.mumbai,
      },
    ],
    practicalTips: [
      'Avoid peak 9–11 AM and 6–8 PM arterial road corridors by combining Colaba, Fort, Marine Drive, and Chhatrapati Shivaji Museum on foot.',
    ],
  },
  pune: {
    whyVisit:
      'Deccan Maratha gateway weaving Shaniwar Wada ramparts, quiet Aghakhan Palace lawns, Sahyadri fortress climbs like Sinhagad, and bustling morning Marathi tiffins.',
    sourceReferences: ['Maharashtra Tourism — Pune Cultural Corridor'],
    stays: [
      {
        name: 'JW Marriott SB Road / Blue Diamond / Koregaon Park Inns',
        tier: 'Leafy Park Suites & Boutique Stays',
        area: 'Koregaon Park & Shivajinagar',
        whyStay: 'Tree-canopied banyan lanes steps away from serene bakeries and Osho Teerth greens.',
        image: MEDIA.pune,
      },
    ],
    dining: [
      {
        name: 'Vaishali, Shabree & Kayani Bakery',
        category: 'Deccan Institutions & Old Camp Bakery',
        area: 'Fergusson College Road & East Street',
        signatureDish: 'Misal Pav, Kothimbir Vadi, Pithla Bhakri & Shrewsbury Biscuits',
        description:
          'Crisp morning spiced sprouts curries beside historic buttery camp shortbreads.',
        image: MEDIA.pune,
      },
    ],
    practicalTips: [
      'Dawn drives up to Sinhagad Fort reward walkers with fresh pithla-bhakri and sweeping Western Ghats dam panoramas.',
    ],
  },
  bengaluru: {
    whyVisit:
      'Wide rain-tree boulevards connect 18th-century Tipu Sultan teak pavilions and Cubbon Park stone museums with India’s liveliest filter-coffee and craft-brewing scene.',
    sourceReferences: ['Karnataka Tourism — Bengaluru Heritage Walk'],
    stays: [
      {
        name: 'Taj West End / The Oberoi / Indiranagar Treehouse Boutiques',
        tier: 'Garden Sanctuary & Urban Design',
        area: 'Race Course Road, MG Road & Indiranagar',
        whyStay: '20-acre botanical heritage lawns anchoring Central Bengaluru’s park belt.',
        image: MEDIA.bengaluru,
      },
    ],
    dining: [
      {
        name: 'MTR (Lalbagh), Vidyarthi Bhavan & Brahmin’s Coffee Bar',
        category: 'Century-Old Darshinis & Estate Coffee Houses',
        area: 'Basavanagudi, Lalbagh Rd & Malleshwaram',
        signatureDish: 'Crispy Benne Masala Dosa, Khara Bath, Rava Idli & Chikmagalur Filter Kaapi',
        description:
          'Stand-and-savour stainless-steel tumbler traditions dating back nearly a hundred years.',
        image: MEDIA.bengaluru,
      },
    ],
    practicalTips: [
      'Walk Cubbon Park, Lalbagh Glass House, and KR Market flower auctions before 9:30 AM before outer junction traffic slows.',
    ],
  },
  mysuru: {
    whyVisit:
      'Wodeyar palace spires illuminated across calm avenues, Chamundi hill staircases, fragrant sandalwood workshops, and quiet Kaveri island fortresses at Srirangapatna.',
    sourceReferences: ['Karnataka Tourism — Mysuru Heritage Circle'],
    stays: [
      {
        name: 'Lalitha Mahal Palace / Royal Orchid Metropole / Green Hotel',
        tier: 'Royal Palace & Eco-Heritage Mansion',
        area: 'Chamundi Foothills & Jhansi Lakshmi Bai Road',
        whyStay: 'Restored palace colonnades and quiet eco-managed heritage garden verandas.',
        image: MEDIA.mysuru,
      },
    ],
    dining: [
      {
        name: 'Mylari & Guru Sweet Mart',
        category: 'Historic Dosa Rooms & Royal Sweets',
        area: 'Nazarbad & Sayyaji Rao Road',
        signatureDish: 'Fluffy Mysuru Mylari Dosa & warm ghee-rich Mysuru Pak',
        description:
          'Weightless rice-lentil pancakes served alongside melted chickpea-fudge born inside the palace kitchen.',
        image: MEDIA.mysuru,
      },
    ],
    shopping: [
      {
        name: 'Devaraja Market & Cauvery Arts Emporium',
        area: 'Old Mysuru Heart',
        craft: 'Pure Mysore crepe silk, rosewood inlay panels, authentic sandalwood oil & natural agarbatti',
        image: MEDIA.mysuru,
      },
    ],
    practicalTips: [
      'Witness the full palace illumination on Sunday evenings and public holidays (check local dusk lighting timings).',
    ],
  },
  chennai: {
    whyVisit:
      'Breeze-swept Marina sands, Dravidian Kapaleeshwarar gopurams, Carnatic concert halls, and UNESCO coastal shore shrines down the East Coast Road toward Mamallapuram.',
    sourceReferences: ['Tamil Nadu Tourism (tamilnadutourism.tn.gov.in)'],
    stays: [
      {
        name: 'Taj Connemara / Mylapore Heritage Inns / ECR Beach Resorts',
        tier: 'Historic Colonial & Bay-Facing',
        area: 'Anna Salai, Mylapore & East Coast Road',
        whyStay: 'Art Deco corridors beside quiet temple-tank streets or tranquil seafront palms.',
        image: MEDIA.chennai,
      },
    ],
    dining: [
      {
        name: 'Ratna Café, Rayar’s Mess & Murugan Idli Shop',
        category: 'Iconic Mylapore & Triplicane Tiffin',
        area: 'Mylapore & Triplicane',
        signatureDish: 'Steaming Idli drenched in Tiffin Sambar, Pongal & Brass Dabara Filter Coffee',
        description:
          'No-frills family kitchens perfected over generations across Mylapore temple lanes.',
        image: MEDIA.foodCoastal,
      },
    ],
    practicalTips: [
      'Explore Kapaleeshwarar Mada Streets and Santhome breeze calmly early morning before coastal sun intensifies.',
    ],
  },
  ooty: {
    whyVisit:
      'Blue Gum eucalyptus ridges, Botanical Glasshouses, Toda valley grasslands, and historic Nilgiri Mountain Railway rack-and-pinion steam tracks.',
    sourceReferences: ['Tamil Nadu Tourism — Nilgiris Biosphere'],
    stays: [
      {
        name: 'Savoy (IHCL SeleQtions) / Coonoor Planter Bungalows',
        tier: 'Colonial Cottages & Tea Estates',
        area: 'Sylks Road (Ooty) & Coonoor Tea Slopes',
        whyStay: 'Wood-shingled cottages with manicured lawn fireplaces overlooking blue hills.',
        image: MEDIA.ooty,
      },
    ],
    dining: [
      {
        name: 'Place to Bee & Sidewalk Estate Tearooms',
        category: 'Zero-Waste Slow Food & Nilgiri Bakers',
        area: 'Club Road & Coonoor Bedford Circle',
        signatureDish: 'Fresh Nilgiri frost-tea blends, homemade truffles & wood-fired mountain fare',
        description:
          'Highlights endemic Badaga grains, valley honey, and cool-climate orchard preserves.',
        image: MEDIA.ooty,
      },
    ],
    practicalTips: [
      'Include quiet Coonoor (Sim’s Park & Dolphin’s Nose) to balance busier central Ooty boat-house crowds.',
    ],
  },
  amritsar: {
    whyVisit:
      'Sacred gilded reflections shimmering across Amrit Sarovar, tireless Guru Ka Langar community kitchens, historic Partition galleries, and hearty Punjabi hearth kitchens.',
    sourceReferences: ['Punjab Tourism (punjabtourism.punjab.gov.in)'],
    stays: [
      {
        name: 'Taj Swarna / Ranjit’s Svaasa Heritage Haveli / Heritage Street Inns',
        tier: 'Heritage Haveli & Walkable Old-Town Stays',
        area: 'Mall Road & Golden Temple Heritage Precinct',
        whyStay: 'Steps from pedestrianised red-sandstone lanes leading cleanly to Harmandir Sahib.',
        image: MEDIA.amritsar,
      },
    ],
    dining: [
      {
        name: 'Kesar Da Dhaba, Bharawan Da Dhaba & Ahuja Milk Bhandar',
        category: 'Century-Old Vegetarian Hearth & Kulche',
        area: 'Passian Chowk, Town Hall & Dhab Khatikan',
        signatureDish: 'Tandoori Amritsari Kulcha, Slow-Simmered Dal Fry & Rose-Pistachio Lassi',
        description:
          'Copper-pot lentils cooked for hours over charcoal embers beside crisp flatbreads straight out of earthen ovens.',
        image: MEDIA.amritsar,
      },
    ],
    shopping: [
      {
        name: 'Hall Bazaar & Katra Jaimal Singh',
        area: 'Walled City Amritsar',
        craft: 'Hand-embroidered Phulkari dupattas, Punjabi leather juttis & warm woollen shawls',
        image: MEDIA.marketBazaar,
      },
    ],
    practicalTips: [
      'Observe respectful head covering and shoe-check procedures inside Harmandir Sahib—midnight/pre-dawn Palki Sahib sees fewer crowds than late evening.',
    ],
  },
  kaziranga: {
    whyVisit:
      'Tall elephant-grass floodplains cradling two-thirds of the world’s Greater One-Horned Rhinoceroses alongside wild water buffalo and swamp deer.',
    sourceReferences: ['Assam Tourism & Kaziranga Tiger Reserve'],
    stays: [
      {
        name: 'Diphlu River Lodge / Borgos / Kohora Eco Camps',
        tier: 'Jungle River Cottages & Assam Tea Lodges',
        area: 'Kohora & Bagori Ranges',
        whyStay: 'Raised bamboo stilted cottages listening across river grasslands adjacent to reserve borders.',
        image: MEDIA.kaziranga,
      },
    ],
    dining: [
      {
        name: 'Assamese River-Range Kitchens',
        category: 'Traditional Assamese Thali',
        area: 'Kohora Range',
        signatureDish: 'Joha aromatic rice, Khar alkaline greens & Masor Tenga tangy curry',
        description:
          'Light, delicate mustard-and-lemon Assamese cooking showcasing local wild herbs.',
        image: MEDIA.kaziranga,
      },
    ],
    practicalTips: [
      'Kaziranga safari zones strictly operate November through April only; park gates close completely through May–October monsoons.',
    ],
  },
  'gujarat-kutch': {
    whyVisit:
      'Endless white salt crystals shimmer under full desert moons beside hand-painted Mud Bhunga circular homes, Ajrakh block-printing studios, and Indus Dholavira ruins.',
    sourceReferences: ['Gujarat Tourism (gujarattourism.com)'],
    stays: [
      {
        name: 'Rann Riders / Shaam-e-Sarhad Hodka / Bhuj Heritage Stays',
        tier: 'Community Mud Bhunga & Safari Camps',
        area: 'Hodka Village & Bhuj Town',
        whyStay: 'Authentic mud-and-mirror circular cottages run directly by Kutch village collectives.',
        image: MEDIA.stayHeritage,
      },
    ],
    dining: [
      {
        name: 'Kutchi Village Mandaps & Green Rock Bhuj',
        category: 'Kathiyawadi & Kutchi Home Kitchens',
        area: 'Bhuj & Hodka',
        signatureDish: 'Bajra Rotlo, Lasaniya Bateta, Khichdi Kadhi & Kutch Dabeli',
        description:
          'Wholesome millet breads, roasted garlic curries, and spiced local potato buns born in Mandvi.',
        image: MEDIA.foodDeccan,
      },
    ],
    shopping: [
      {
        name: 'Bhujodi, Ajrakhpur & Nirona Craft Villages',
        area: 'Outside Bhuj, Kutch',
        craft: 'Vegetable-dyed Ajrakh textiles, Rogan castor-oil cloth art, hand-forged copper bells',
        image: MEDIA.marketBazaar,
      },
    ],
    practicalTips: [
      'Carry an online/highway Bhirandiyara Rann Permit + original photo ID before proceeding onto the White Rann salt flats.',
    ],
  },
  'madhya-pradesh': {
    whyVisit:
      'Unites glowing 10th-century sandstone Chandela temples at Khajuraho, Orchha’s serene Betwa river cenotaphs, and ancient Sanchi Buddhist stone gateways.',
    sourceReferences: ['MP Tourism (mptourism.com)'],
    stays: [
      {
        name: 'Amar Mahal (Orchha) / Lalit Temple View (Khajuraho)',
        tier: 'Bundelkhand Heritage & Temple Lawns',
        area: 'Betwa Bank & Western Temple Axis',
        whyStay: 'Rajput courtyard pavilions looking cleanly onto carved shikharas and fortress domes.',
        image: MEDIA.khajuraho,
      },
    ],
    dining: [
      {
        name: 'Bundela Courtyard Kitchens & Poha Stops',
        category: 'Bundelkhandi & Malwa Comfort Fare',
        area: 'Khajuraho Village & Orchha Square',
        signatureDish: 'Indori Poha Jalebi, Bhutte Ka Kees & spiced Lentil Bafla',
        description:
          'Hearty central-Indian grain dishes finished cleanly with tempered cumin and coriander.',
        image: MEDIA.khajuraho,
      },
    ],
    practicalTips: [
      'Khajuraho’s Western Group displays crispest chisel shadows just after sunrise or two hours before sunset.',
    ],
  },
  'odisha-konark': {
    whyVisit:
      'Gigantic carved stone chariot wheels at Konark face crashing Bay of Bengal surf alongside Raghurajpur’s pattachitra scroll painters and migratory lagoons at Chilika.',
    sourceReferences: ['Odisha Tourism Official (odishatourism.gov.in)'],
    stays: [
      {
        name: 'Mayfair Heritage / Eco-Retreats along Marine Drive',
        tier: 'Coastal Heritage & Beachfront Glamping',
        area: 'Puri Chakra Tirtha & Konark Marine Drive',
        whyStay: 'Quiet shaded coconut estates steps off breezy Casuarina shorelines.',
        image: MEDIA.odisha,
      },
    ],
    dining: [
      {
        name: 'Dalma & Coastal Odia Kitchens',
        category: 'Authentic Odia Home Cuisine',
        area: 'Puri & Bhubaneswar',
        signatureDish: 'Dalma lentil-vegetable stew, Pakhala fermented rice & warm Chhena Poda',
        description:
          'Subtly spiced mustard-and-panch-phutan dishes finished with caramelized baked cottage-cheese cake.',
        image: MEDIA.odisha,
      },
    ],
    shopping: [
      {
        name: 'Raghurajpur Heritage Crafts Village & Pipli',
        area: 'Between Puri and Konark',
        craft: 'Hand-etched palm-leaf Tala Pattachitra scrolls, vibrant appliqué canopies & soapstone carvings',
        image: MEDIA.odisha,
      },
    ],
    practicalTips: [
      'Visit Chilika’s Mangalajodi wetlands between November and February when migratory waterbirds flock across tranquil marshes.',
    ],
  },
  'bihar-bodhgaya': {
    whyVisit:
      'Beneath the Mahabodhi tree and towering sandstone spire, peaceful international monastery cloisters preserve ancient meditative traditions near Rajgir and Nalanda ruins.',
    sourceReferences: ['Bihar State Tourism & Mahabodhi Temple Management'],
    stays: [
      {
        name: 'Oaks / Royal Residency & Monastery Guesthouses',
        tier: 'Serene Retreat Hotels',
        area: 'Bodh Gaya Temple Corridor',
        whyStay: 'Calm shaded courtyards steps away from quiet dawn chanting at the Mahabodhi sanctum.',
        image: MEDIA.bodhgaya,
      },
    ],
    dining: [
      {
        name: 'Sujata Village & Monastic Vegetarian Cafés',
        category: 'Bihari Comfort & Asian Vegetarian',
        area: 'Domuhan Road & Tibetan Refugee Stalls',
        signatureDish: 'Charcoal-roasted Litti Chokha, Khaja pastries & fresh steamed momos',
        description:
          'Smoky whole-wheat sattu balls beside light monastic noodle soups.',
        image: MEDIA.bodhgaya,
      },
    ],
    practicalTips: [
      'Mobile phones and cameras remain tightly restricted inside Mahabodhi inner premises; deposit devices cleanly at official lockers.',
    ],
  },
  'jharkhand-ranchi': {
    whyVisit:
      'Granite plateau cascades including Hundru, Jonha, and Dassam roar amidst sal forests alongside Betla grasslands and Netarhat sunrise ridges.',
    sourceReferences: ['Jharkhand Tourism Development Corporation'],
    stays: [
      {
        name: 'Chanakya BNR / Radisson / Netarhat Eco Pine Cabins',
        tier: 'Railway Heritage & Plateau View Inns',
        area: 'Station Road, Ranchi & Netarhat Ridge',
        whyStay: 'Colonial stone railway bungalows paired with forested cliff-edge pine lodges.',
        image: MEDIA.jharkhand,
      },
    ],
    dining: [
      {
        name: 'Adivasi & Regional Chotanagpur Kitchens',
        category: 'Plateau Home Kitchens',
        area: 'Main Road Ranchi & Netarhat',
        signatureDish: 'Dhuska with Ghugni, Rugra mushrooms (monsoon) & Chilka Roti',
        description:
          'Fermented rice-lentil crisps and earthy forest harvest dishes unique to eastern plateaus.',
        image: MEDIA.jharkhand,
      },
    ],
    practicalTips: [
      'Waterfalls swell magnificently between August and December; exercise careful footing along wet granite stairways.',
    ],
  },
  'chhattisgarh-bastar': {
    whyVisit:
      'Bastar reveals the sweeping horseshoe drop of Chitrakote Waterfall alongside Tirathgarh cascades, Kanger Valley karst caves, and Bell-metal craft villages.',
    sourceReferences: ['Chhattisgarh Tourism Board (chhattisgarhtourism.in)'],
    stays: [
      {
        name: 'Dandami Luxury Resort (Chitrakote) & Jagdalpur Inns',
        tier: 'Waterfall-View Cottages & Eco Stays',
        area: 'Chitrakote Falls Rim & Jagdalpur',
        whyStay: 'Log huts sitting straight above broad Indravati river mist and cascades.',
        image: MEDIA.chitrakote,
      },
    ],
    dining: [
      {
        name: 'Bastaria Village Hospitality Centres',
        category: 'Indigenous Bastar Kitchens',
        area: 'Kondagaon & Jagdalpur',
        signatureDish: 'Chila crepes, Mahua blossoms, Red-rice stews & Faraa',
        description:
          'Millet and forest-foraged staples celebrating deep tribal agricultural knowledge.',
        image: MEDIA.chitrakote,
      },
    ],
    practicalTips: [
      'Visit Kondagaon craft clusters with a local guide to watch ancient lost-wax Dhokra brass casting firsthand.',
    ],
  },
  tawang: {
    whyVisit:
      'High beyond icy Sela Pass (4,170 m), India’s largest Buddhist monastery crowns rocky Monpa valley slopes ringed by glacial tarns.',
    sourceReferences: ['Arunachal Pradesh Tourism (arunachaltourism.com)'],
    stays: [
      {
        name: 'Dondrub Homestay / Dhola & Dirang Apple Stays',
        tier: 'Monpa Stone Homestays & Valley Inns',
        area: 'Dirang Valley & Old Bazaar, Tawang',
        whyStay: 'Warm wood-stove family homes showcasing intricate Monpa hospitality.',
        image: MEDIA.tawang,
      },
    ],
    dining: [
      {
        name: 'Monpa Family Hearths & Dragon Restaurant',
        category: 'Highland Monpa & Tibetan Fare',
        area: 'Nehru Market, Tawang',
        signatureDish: 'Zan millet porridge, Butter Tea, Khura buckwheat pancakes & Gyathuk',
        description:
          'Warming millet and buckwheat platters built for crisp 3,000-metre winters.',
        image: MEDIA.tawang,
      },
    ],
    practicalTips: [
      'Indian visitors need an Inner Line Permit (ILP) online before crossing Bhalukpong or Hollongi into Arunachal Pradesh.',
    ],
  },
  'nagaland-kohima': {
    whyVisit:
      'Terraced Angami Naga villages like Khonoma overlook bamboo ridges toward seasonal valley wildflowers carpeting Dzukou Valley.',
    sourceReferences: ['Nagaland Tourism (tourism.nagaland.gov.in)'],
    stays: [
      {
        name: 'Alder Retreat (Khonoma) & Kohima Ridge Inns',
        tier: 'Conservation Village Stays',
        area: 'Khonoma Green Village & Kohima Hill',
        whyStay: 'Authentic hearth homestays inside India’s first community conservation green village.',
        image: MEDIA.dzukou,
      },
    ],
    dining: [
      {
        name: 'Naga Kitchen & Morung Hearths',
        category: 'Naga Hill Cuisine',
        area: 'Kohima Main Town & Kisama',
        signatureDish: 'Bamboo-shoot curries, Galho rice stew & Axone smoked chutneys',
        description:
          'Vibrant mountain aromatics powered by fermented soy, bamboo shoots, and fiery Naga chillies.',
        image: MEDIA.dzukou,
      },
    ],
    practicalTips: [
      'Ensure valid Nagaland Inner Line Permits (ILP) ahead of arrival, and hire local Khonoma/Viswema guides for Dzukou Valley hikes.',
    ],
  },
  'manipur-loktak': {
    whyVisit:
      'Circular floating biomass islands (phumdis) shelter the rare Sangai brow-antlered deer on Loktak Lake beside Imphal’s historic women-run Ima Keithel market.',
    sourceReferences: ['Manipur Tourism Department'],
    stays: [
      {
        name: 'Classic Grande (Imphal) & Sendra Hillock Cottages',
        tier: 'Lakefront Hillock & City Boutique',
        area: 'Moirang (Loktak) & Chingmeirong (Imphal)',
        whyStay: 'Elevated lake balconies gazing right across floating phumdi rings at sunrise.',
        image: MEDIA.loktak,
      },
    ],
    dining: [
      {
        name: 'Luxmi Kitchen & Loktak Lakeside Tea',
        category: 'Traditional Manipuri Kitchen',
        area: 'Paona Bazaar, Imphal',
        signatureDish: 'Eromba bamboo mash, Chak-hao black rice kheer & Kangshoi stew',
        description:
          'Aromatic black-rice puddings and light herbal broth cooking distinct across eastern India.',
        image: MEDIA.loktak,
      },
    ],
    practicalTips: [
      'Plan sunrise boat visits toward Keibul Lamjao National Park boundaries between November and March for peak morning visibility.',
    ],
  },
  'mizoram-aizawl': {
    whyVisit:
      'Dramatic hilltop spine town gazing cleanly across lush steep ridges toward Chhingpuii hills and quiet Reiek forest valleys.',
    sourceReferences: ['Mizoram Tourism (tourism.mizoram.gov.in)'],
    stays: [
      {
        name: 'Aizawl Ridge Hotels & Reiek Tourist Village',
        tier: 'Ridge Cottages & Civic Stays',
        area: 'Zarkawt & Reiek Tlang',
        whyStay: 'Waking right along terraced cloud cliffs with polite noise-free Sunday civic calm.',
        image: MEDIA.aizawl,
      },
    ],
    dining: [
      {
        name: 'Mizo Traditional Kitchens (Zarkawt)',
        category: 'Oil-Free Herb & Bamboo Fare',
        area: 'Zarkawt & Dawrpui',
        signatureDish: 'Bai steamed vegetable broth, Sawhchiar & Sanpiau rice porridge',
        description:
          'Remarkably clean, light highland cooking rich in wild mountain herbs.',
        image: MEDIA.aizawl,
      },
    ],
    practicalTips: [
      'Check Inner Line Permit (ILP) clearance well ahead; Sundays see nearly all urban Aizawl shops closed quietly.',
    ],
  },
  'tripura-unakoti': {
    whyVisit:
      'Monsoon rock faces carved centuries ago into towering basalt reliefs sit quietly inside bamboo gorges alongside Agartala’s glowing white Ujjayanta Palace.',
    sourceReferences: ['Tripura Tourism Development Corporation'],
    stays: [
      {
        name: 'Polo Towers Agartala & Unakoti Tourist Lodge',
        tier: 'Civic Boutique & Forest Circuit Lodge',
        area: 'Agartala Palace Zone & Kailashahar',
        whyStay: 'Convenient access across both southern Neermahal lake palace and northern Unakoti rock slopes.',
        image: MEDIA.unakoti,
      },
    ],
    dining: [
      {
        name: 'Tripuri & Bengali Palace-Lane Kitchens',
        category: 'Regional Tripuri & Sylheti Kitchens',
        area: 'Agartala Town',
        signatureDish: 'Mui Borok, Mosdeng Serma & Bangui sticky rice cones',
        description:
          'Earthy Tripuri bamboo-steamed rice dishes alongside aromatic eastern coastal fish preparations.',
        image: MEDIA.unakoti,
      },
    ],
    practicalTips: [
      'Begin early from Agartala (~4.5 hr scenic drive) or stay overnight in Kailashahar for dawn mist lighting at Unakoti slopes.',
    ],
  },
  vizag: {
    whyVisit:
      'Eastern Ghats headlands curve sharply around Ramakrishna Beach sands before ascending mist-wrapped coffee terraces and Borra limestone caverns in Araku Valley.',
    sourceReferences: ['Andhra Pradesh Tourism Development Corporation'],
    stays: [
      {
        name: 'Novotel Varun Beach / Taj Gateway & Araku Coffee Lodges',
        tier: 'Bayfront & Highland Valley Retreats',
        area: 'Beach Road (Vizag) & Paderu / Araku Valley',
        whyStay: 'Sunrise sea views off Bay of Bengal paired with cool Eastern Ghats coffee hills.',
        image: MEDIA.vizag,
      },
    ],
    dining: [
      {
        name: 'Sairam Parlour & Araku Tribal Bamboo Kitchens',
        category: 'Andhra Coastal Tiffin & Araku Specialities',
        area: 'Dwaraka Nagar (Vizag) & Araku Station',
        signatureDish: 'Bongulo Chicken/Veg Bamboo Roast, Pootharekulu & Araku Organic Coffee',
        description:
          'Fresh estate-roasted highland coffee alongside fiery coastal pickles and delicate paper-thin jaggery sweets.',
        image: MEDIA.araku,
      },
    ],
    practicalTips: [
      'Board the Vistadome Kirandul morning rail coach from Visakhapatnam upward through 58 Eastern Ghats tunnels into Araku.',
    ],
  },
  'haryana-kurukshetra': {
    whyVisit:
      'Wide ceremonial stone ghats ring sacred Brahma Sarovar reflecting gentle dawn sunlight beside museum archives chronicling northern plains heritage.',
    sourceReferences: ['Haryana Tourism (haryanatourism.gov.in)'],
    stays: [
      {
        name: 'Heritage Highway Resorts & Pipli Lodges',
        tier: 'Civic & Cultural Pilgrim Stays',
        area: 'Kurukshetra & Pipli Axis',
        whyStay: 'Accessible stops right along Grand Trunk Road between Delhi and Chandigarh.',
        image: MEDIA.kurukshetra,
      },
    ],
    dining: [
      {
        name: 'Haryanvi Farm Kitchens & GT Road Institutions',
        category: 'Hearty Rural Grains & Dairy',
        area: 'Pipli & Kurukshetra Sector',
        signatureDish: 'Bajra Khichdi, Besan Masala Roti & Fresh Homemade Curd/Ghee',
        description:
          'Generous agrarian dishes centered around whole millets, freshly churned butter, and seasonal greens.',
        image: MEDIA.kurukshetra,
      },
    ],
    practicalTips: [
      'Winter twilight visits (Oct–Feb) catch crisp golden reflections across Brahma Sarovar’s calm sandstone bridges.',
    ],
  },
  chandigarh: {
    whyVisit:
      'Le Corbusier’s modernist Capitol concrete geometry meets calm Sukhna Lake morning promenades and Nek Chand’s astonishing upcycled Rock Garden mazes.',
    sourceReferences: ['Chandigarh Tourism Department'],
    stays: [
      {
        name: 'Taj Chandigarh / Oberoi Sukhvilas (Siswan Forest) / Sector-17 Inns',
        tier: 'Forest Luxury & Leafy Urban Sectors',
        area: 'Sector 17, Sector 26 & Siswan Foothills',
        whyStay: 'Tree-lined circular sector blocks minutes away from Shivalik foothill roads toward Shimla.',
        image: MEDIA.chandigarh,
      },
    ],
    dining: [
      {
        name: 'Backpackers Café & Pal Dhaba',
        category: 'Leafy Sector Cafés & Classic Punjabi',
        area: 'Sector 9 & Sector 28',
        signatureDish: 'Butter Naan, Rajma Chawal & All-Day Sector-9 Coffee',
        description:
          'Spacious avenue restaurants mixing nostalgic brick dhabas with contemporary brunch rooms.',
        image: MEDIA.chandigarh,
      },
    ],
    practicalTips: [
      'Secure Capitol Complex Architecture guided walk permits cleanly via the Tourist Information Centre at Sector 1.',
    ],
  },
  puducherry: {
    whyVisit:
      'Mustard-yellow colonial courtyards framed by bougainvillea in White Town lead gently toward serene seafront promenades and Auroville’s experimental Matrimandir gardens.',
    sourceReferences: ['Puducherry Tourism Official'],
    stays: [
      {
        name: 'Palais de Mahé / Villa Shanti / Serenity Beach Villas',
        tier: 'Franco-Tamil Courtyard & Coastal Stays',
        area: 'White Town (Rue Romain Rolland / Suffren)',
        whyStay: 'High shuttered wooden ceilings and quiet frangipani patios steps off Goubert Promenade.',
        image: MEDIA.puducherry,
      },
    ],
    dining: [
      {
        name: 'Baker Street, Villa Shanti & Surguru',
        category: 'Artisan Boulangerie & Franco-Tamil Fare',
        area: 'Bussy Street & White Town',
        signatureDish: 'Warm Flaky Croissants, Meen Puyabaise & South Indian Tiffin',
        description:
          'Unique blending of French pastry craft with Coromandel curry leaves and tamarind broths.',
        image: MEDIA.puducherry,
      },
    ],
    practicalTips: [
      'White Town is completely car-unnecessary—rent bicycles or walk tree-shaded grids effortlessly.',
    ],
  },
  lakshadweep: {
    whyVisit:
      'Crystal ring-shaped coral atolls encircling translucent turquoise lagoons off Kerala’s coast, welcoming strictly permit-regulated low-impact island visitors.',
    sourceReferences: ['SPORTS Lakshadweep Tourism (lakshadweeptourism.com)'],
    stays: [
      {
        name: 'Agatti Beach Cottages & Bangaram / Kadmat Island Huts',
        tier: 'Lagoon Coral Cottages (Permit Regulated)',
        area: 'Agatti, Bangaram & Kalpeni Atolls',
        whyStay: 'Minimal-footprint cottages opening directly onto blindingly bright shallow lagoon flats.',
        image: MEDIA.lakshadweep,
      },
    ],
    dining: [
      {
        name: 'Island Resort Dining Rooms (Fixed Full-Board)',
        category: 'Malabar–Island Home Meals',
        area: 'Agatti & Bangaram',
        signatureDish: 'Fresh coconut tuna curry, Appams & island spiced jackfruit',
        description:
          'Wholesome coastal meals centered around freshly harvested coconuts and sustainable pole-and-line tuna.',
        image: MEDIA.lakshadweep,
      },
    ],
    practicalTips: [
      'Every non-resident traveller requires an official Lakshadweep Entry Permit arranged ahead via SPORTS / authorized operators alongside flights into Agatti.',
    ],
  },
  'daman-diu': {
    whyVisit:
      'Quiet Portuguese-era sea bastions along Diu’s limestone cliffs look out onto calm Arabian surf, salt pans, and peaceful Ghoghla palm lanes.',
    sourceReferences: ['Dadra & Nagar Haveli and Daman & Diu Tourism'],
    stays: [
      {
        name: 'Radhika Beach Resort & Kostamar',
        tier: 'Coastline Cottages & Town Heritage',
        area: 'Nagoa Beach & Diu Harbour',
        whyStay: 'Calm horseshoe bay views a quiet bicycle ride away from Diu Fort ramparts.',
        image: MEDIA.diu,
      },
    ],
    dining: [
      {
        name: 'O Coqueiro & Harbour Veranda Kitchens',
        category: 'Coastal Kathiyawadi & Portuguese Bites',
        area: 'Diu Town & Nagoa',
        signatureDish: 'Masala Papad, Fresh Pomfret Curry & Undhiyu (winter)',
        description:
          'Laidback island hospitality blending Gujarati coastal snacks with maritime port influences.',
        image: MEDIA.diu,
      },
    ],
    practicalTips: [
      'Rent a quiet scooter/bicycle across Diu Island—its clean coastal roads loop the entire island under an hour.',
    ],
  },
  lonavala: {
    whyVisit:
      'Misty Sahyadri plateau valleys connecting ancient Buddhist rock-cut Karla & Bhaja viharas with dramatic Bhushi monsoon cliffs between Mumbai and Pune.',
    sourceReferences: ['Maharashtra Tourism — Sahyadri Hill Belt'],
    stays: [
      {
        name: 'Della / Dukes Retreat / Tungarli Eco Villas',
        tier: 'Cliffside Valleys & Private Villas',
        area: 'Khandala Ghats & Tungarli Lake',
        whyStay: 'Perched straight along cliff edges watching Sahyadri monsoon fog drift past.',
        image: MEDIA.lonavala,
      },
    ],
    dining: [
      {
        name: 'Maganlal Chikki & Cooper’s Fudge + Hill Dhabas',
        category: 'Heritage Confectionery & Plateau Fare',
        area: 'Old Mumbai–Pune Highway Bazaar',
        signatureDish: 'Crushed Peanut Chikki, Chocolate Walnut Fudge & Hot Kanda Bhajiya',
        description:
          'Iconic jaggery-and-nut travel snacks paired cleanly with rain-washed valley tea stops.',
        image: MEDIA.lonavala,
      },
    ],
    practicalTips: [
      'Avoid peak weekend afternoon expressway slowdowns by starting early morning toward Karla and Bhaja Caves.',
    ],
  },
  kodaikanal: {
    whyVisit:
      'Wrapped around a misty star-shaped Palani plateau lake surrounded by ancient shola woodlands, Coaker’s Walk cliffs, and pine valleys.',
    sourceReferences: ['Tamil Nadu Tourism — Dindigul & Kodaikanal'],
    stays: [
      {
        name: 'The Carlton / Tamara Kodai / Shola Forest Retreats',
        tier: 'Lakefront Classic & Mist Monastic Suites',
        area: 'Lake Road, Golf Course Rim & Vattakanal',
        whyStay: 'Restored heritage manor balconies looking down onto crisp lakefront mists.',
        image: MEDIA.kodaikanal,
      },
    ],
    dining: [
      {
        name: 'Astoria Veg, Altaf’s Café & Tava',
        category: 'Old-Town Kitchens & Cliffside Vattakanal Cafés',
        area: 'Anna Salai & Vattakanal Forest Lane',
        signatureDish: 'Warm Veggie Sizzlers, Homemade Kodai Dark Chocolate & Filter Kaapi',
        description:
          'Snug timber rooms warming misty ridge walkers with artisanal baking and spicy stews.',
        image: MEDIA.kodaikanal,
      },
    ],
    practicalTips: [
      'Take morning walks along Coaker’s Walk before mist rises from the plains around 10:30 AM.',
    ],
  },
  coorg: {
    whyVisit:
      'Shade-grown Arabica coffee and cardamom blossoms perfume rolling Kodagu hills dotted with mist cascades, Namdroling monasteries, and traditional Kodava heritage estates.',
    sourceReferences: ['Karnataka Tourism — Kodagu Hills'],
    stays: [
      {
        name: 'Evolve Back Chikkana Halli / Tamara Coorg / Estate Homestays',
        tier: 'Plantation Bungalows & Kodava Heritage Homes',
        area: 'Siddapur, Pollibetta & Madikeri Ridges',
        whyStay: 'Live directly inside working pepper, orange, and coffee estates with guided estate walks.',
        image: MEDIA.coorg,
      },
    ],
    dining: [
      {
        name: 'Raintree, Ainmane Café & Coorg Cuisine',
        category: 'Authentic Kodava Estate Kitchens',
        area: 'Madikeri & Virajpet Road',
        signatureDish: 'Kadambuttu rice dumplings, Bamboo-shoot Baimbale curry & Estate Filter Coffee',
        description:
          'Hearty hill flavours driven by wild Kodampuli dark tamarind and stone-roasted spices.',
        image: MEDIA.coorg,
      },
    ],
    practicalTips: [
      'Post-monsoon Oct–Feb brings crisp orchard blossom scents while avoiding heavy July hillside rain squalls.',
    ],
  },
  gokarna: {
    whyVisit:
      'Lush laterite coastal cliffs trace scalloped half-moon coves—Kudle, Om, Half-Moon, and Paradise—linked by golden sunset headland footpaths.',
    sourceReferences: ['Karnataka Tourism — Uttara Kannada Coast'],
    stays: [
      {
        name: 'Kahani Paradise / SwaSwara Wellness / Kudle Bay Cottages',
        tier: 'Hilltop Wellness Retreats & Cove Shacks',
        area: 'Om Beach Ridge & Paradise Bluff',
        whyStay: 'Set amid casuarina groves listening straight to calm Arabian swells below.',
        image: MEDIA.gokarna,
      },
    ],
    dining: [
      {
        name: 'Namaste Café & Prema Temple Kitchen',
        category: 'Beachfront Decks & Pilgrim Vegetarian Fare',
        area: 'Om Beach & Car Street',
        signatureDish: 'Toddy-Palm Fruit, Coastal Fish/Veg Thali & Cold Iced Coffee',
        description:
          'Breezy cane shelters overlooking rocky headlands and temple town alleys.',
        image: MEDIA.gokarna,
      },
    ],
    practicalTips: [
      'Walk the Kudle–Om–Half Moon coastal footpath between 4:00 PM and sunset wearing gripped walking sandals.',
    ],
  },
  dooars: {
    whyVisit:
      'River plains hugging Bhutan’s southern foothills shelter Gorumara’s one-horned rhinos, sal sanctuaries, clear Murti boulders, and sprawling green tea flats.',
    sourceReferences: ['West Bengal Tourism — Dooars Foothills'],
    stays: [
      {
        name: 'Gorumara Jungle Camps & Murti River Cottages',
        tier: 'Forest Eco-Resorts & River Resorts',
        area: 'Lataguri & Chalsa Tea Estates',
        whyStay: 'Wake right along river pebbles opposite protected sal corridors.',
        image: MEDIA.dooars,
      },
    ],
    dining: [
      {
        name: 'Foothill Estate Kitchens',
        category: 'North Bengal & Bhutanese Border Fare',
        area: 'Lataguri & Chalsa',
        signatureDish: 'Boroli River Fish Curry, Momo Platter & Fresh Dooars CTC Tea',
        description:
          'Delicate local river delicacies alongside warm borderland tea-house staples.',
        image: MEDIA.dooars,
      },
    ],
    practicalTips: [
      'Gorumara and Jaldapara safari watchtowers close from June 16 to September 15 yearly for monsoon wildlife regeneration.',
    ],
  },
  sundarbans: {
    whyVisit:
      'Tidal delta mudflats woven from Sundari mangrove creeks host saltwater crocodiles, kingfishers, and tiger habitat reachable purely by river boat.',
    sourceReferences: ['West Bengal Forest Department — Sundarban Tiger Reserve'],
    stays: [
      {
        name: 'Sunderban Tiger Camp / Pakhiralay Eco Lodges',
        tier: 'Responsible Island Eco-Camps',
        area: 'Dayapur & Gosaba Ferry Islands',
        whyStay: 'Solar-lit mud cottages supporting local island boatmen and conservation stewards.',
        image: MEDIA.sundarbans,
      },
    ],
    dining: [
      {
        name: 'Onboard River Boat Freshly Cooked Meals',
        category: 'Traditional Delta Village Bengali Kitchens',
        area: 'Gosaba & Sajnekhali Waterways',
        signatureDish: 'Steamed Rice, Moong Dal, Begun Bhaja & Fresh Estuary Greens/Fish',
        description:
          'Simple, fragrant Bengali meals prepared directly over calm anchored deck kitchens.',
        image: MEDIA.sundarbans,
      },
    ],
    practicalTips: [
      'Book exclusively with licensed Sundarban Tiger Reserve boat operators ensuring mandatory Forest Guard escort at Sajnekhali/Sudhanyakhali gates.',
    ],
  },
  digha: {
    whyVisit:
      'Long flat casuarina sands and quiet sunset red-crab shores across Tajpur and Mandarmani offer an accessible weekend sea drive out of Kolkata.',
    sourceReferences: ['West Bengal Tourism — Purba Medinipur Coast'],
    stays: [
      {
        name: 'Tajpur Eco Cottages & Old Digha Promenade Inns',
        tier: 'Beachside Cottages & Family Resorts',
        area: 'Tajpur Pine Belt & New Digha',
        whyStay: 'Quiet tidal beaches lined by whispering casuarina needles.',
        image: MEDIA.digha,
      },
    ],
    dining: [
      {
        name: 'Udaypur Coastal Stalls & Seafront Bengali Rooms',
        category: 'Bengali Seafood & Weekend Kitchens',
        area: 'Shankarpur & New Digha',
        signatureDish: 'Fresh Pomfret Fry, Green Coconut Water & Posto Batata',
        description:
          'Breezy seaside dining featuring fresh morning estuary catch brought directly off wooden trawlers.',
        image: MEDIA.digha,
      },
    ],
    practicalTips: [
      'Tajpur and Shankarpur beaches feel dramatically quieter and cleaner than bustling central Digha market strips.',
    ],
  },
  puri: {
    whyVisit:
      '12th-century Jagannath spires rise behind golden Bay of Bengal surf beside ancient artisan palm-leaf villages in Raghurajpur.',
    sourceReferences: ['Odisha Tourism — Puri Sacred & Beach Sector'],
    stays: [
      {
        name: 'Mayfair Waves / Sterling & Chakra Tirtha Boutiques',
        tier: 'Sea-Facing Classic & Heritage Lodges',
        area: 'Chakra Tirtha Road & Marine Drive',
        whyStay: 'Sunlit verandas catching steady coastal surf breezes away from temple lane congestion.',
        image: MEDIA.puri,
      },
    ],
    dining: [
      {
        name: 'Temple Mahaprasad & Seafront Odia Kitchens',
        category: 'Traditional Temple Kitchens & Sweets',
        area: 'Grand Road (Bada Danda)',
        signatureDish: 'Ananda Bazar Mahaprasad, Warm Khaja & Sweet Rasagola',
        description:
          'Time-honoured clay-pot temple cooking traditions using heirloom gourds, jaggery, and rice.',
        image: MEDIA.puri,
      },
    ],
    practicalTips: [
      'Remember inner Jagannath sanctum entry regulations and mobile-free zone lockers right outside Singhadwara.',
    ],
  },
}

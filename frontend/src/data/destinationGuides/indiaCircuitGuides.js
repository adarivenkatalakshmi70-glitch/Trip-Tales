import { MEDIA } from '../mediaAssets'

export const INDIA_CIRCUIT_GUIDES = {
  rajasthan: {
    whyVisit:
      'Spanning hilltop fortresses, lake palaces carved in white marble, living Thar dunes, and centuries-old artisan guilds, Rajasthan offers India’s richest architectural circuit.',
    specialNote:
      'Combines four distinct cultural regions—Mewar lakes, Marwar blue quarters, Golden Thar citadels, and Dhundhar pink avenues—easily traversed via expressway and rail corridors.',
    sourceReferences: [
      'Rajasthan Tourism Department (tourism.rajasthan.gov.in)',
      'Archaeological Survey of India monument archives',
    ],
    stays: [
      {
        name: 'Taj Lake Palace / Shiv Niwas Heritage Wing',
        tier: 'Heritage Luxury',
        area: 'Lake Pichola Quarter, Udaipur',
        whyStay: 'Restored 18th-century Mewari palace architecture facing serene Aravalli waters.',
        image: MEDIA.stayHeritage,
      },
      {
        name: 'Samode Haveli or Alsisar Haveli',
        tier: 'Mid-Range Heritage Boutique',
        area: 'Old City, Jaipur',
        whyStay: 'Painted fresco courtyards tucked steps away from Walled City markets.',
        image: MEDIA.udaipur,
      },
      {
        name: 'RAAS Jodhpur / Traditional Fort Havelis',
        tier: 'Boutique & Value Stays',
        area: 'Makrana Mohalla / Navchokiya, Jodhpur & Jaisalmer',
        whyStay: 'Uninterrupted balcony sightlines straight up to Mehrangarh and Sonar Quila walls.',
        image: MEDIA.jodhpur,
      },
    ],
    dining: [
      {
        name: 'Natraj Dining Hall & Spice Bazaar Corners',
        category: 'Regional Thali & Rajasthani Kitchens',
        area: 'Station Road, Udaipur & Johari Bazaar, Jaipur',
        signatureDish: 'Dal Baati Churma, Gatte Ki Sabzi & winter Ker Sangri',
        description:
          'Traditional vegetarian thali dining showcasing arid-region pantry staples and clarified ghee confections.',
        image: MEDIA.foodDeccan,
      },
      {
        name: 'Laxmi Mishtan Bhandar (LMB) & Gypsy Dining',
        category: 'Historic Sweet House & Marwari Fare',
        area: 'Johari Bazaar (Jaipur) & Sardarpura (Jodhpur)',
        signatureDish: 'Paneer Ghevar, Pyaz Kachori & Mirchi Bada',
        description:
          'Long-standing civic institutions pairing festive syrup-soaked crisp discs with spiced lentil street snacks.',
        image: MEDIA.marketBazaar,
      },
      {
        name: 'Ambrai Waterfront & Stepwell Cafés',
        category: 'Lakeside & Citadel Dining',
        area: 'Hanuman Ghat (Udaipur) & Toorji Ka Jhalra (Jodhpur)',
        signatureDish: 'Slow-cooked Mewari curries & saffron lassi',
        description:
          'Open-air terraces framed directly by illuminated ghats, bridges, and historic stepwell steps.',
        image: MEDIA.udaipur,
      },
    ],
    shopping: [
      {
        name: 'Johari Bazaar & Bapu Bazaar',
        area: 'Jaipur Walled City',
        craft: 'Sanganeri & Bagru block-printed textiles, lac bangles, blue pottery, kundan stones',
        image: MEDIA.marketBazaar,
      },
      {
        name: 'Hathi Pol & Sadar Market',
        area: 'Udaipur & Jodhpur Clock Tower',
        craft: 'Miniature Pichwai cloth art, hand-stitched mojaris, whole desert spices',
        image: MEDIA.jodhpur,
      },
    ],
    routes: [
      {
        title: 'Southern Lakes to Western Thar Circuit',
        area: 'Udaipur → Jodhpur → Jaisalmer → Jaipur',
        duration: '7 to 9 Days',
        description:
          'Classic clockwise highway and rail loop ascending from Aravalli lake basins across open Marwar dunes back to Jaipur.',
        image: MEDIA.rajasthan,
      },
    ],
    practicalTips: [
      'Book Amber Fort, City Palace, and museum entries early in the morning to avoid midday coach peaks.',
      'Carry light modest cottons and a scarf for Jain temple marble halls and stepwell stairs.',
      'Between Dec and Jan, pack warm woollen layers for cool Thar desert mornings below 10°C.',
    ],
  },
  udaipur: {
    whyVisit:
      'Known as India’s City of Lakes, Udaipur balances royal Mewari stone artistry with quiet mountain lakes and living miniature-painting ateliers.',
    specialNote:
      'Best appreciated at dawn along Lake Pichola ghats before afternoon heat, paired with day excursions into Aravalli fortress valleys.',
    sourceReferences: ['Rajasthan Tourism — Udaipur Circuit Guide'],
    stays: [
      {
        name: 'Shiv Niwas Palace / Jagat Niwas Palace',
        tier: 'Heritage Luxury & Boutique',
        area: 'Lal Ghat & City Palace Promenade',
        whyStay: 'Stone jharokha balconies suspended over Lake Pichola waters.',
        image: MEDIA.stayHeritage,
      },
      {
        name: 'Amet Haveli / Old City Boutique Stays',
        tier: 'Mid-Range Comfort',
        area: 'Ambavgarh & Hanuman Ghat',
        whyStay: 'Quiet lakeside courtyards within easy walking reach of Bagore Ki Haveli.',
        image: MEDIA.udaipur,
      },
    ],
    dining: [
      {
        name: 'Ambrai & Millets of Mewar',
        category: 'Lakeside Mewari & Organic Local',
        area: 'Hanuman Ghat / Bhim Parmeshwar Marg',
        signatureDish: 'Mewari Makki Roti, local millet bowls & Dal Baati',
        description:
          'Waterfront reflections of Jag Mandir paired with wholesome local grains and regional curries.',
        image: MEDIA.foodDeccan,
      },
      {
        name: 'Jheel’s Ginger Coffee Bar & Bakery',
        category: 'Ghat Café',
        area: 'Gangaur Ghat',
        signatureDish: 'Cardamom ginger chai & wood-fired flatbreads',
        description:
          'Unpretentious lakeside perch for reading or sketching morning boats along Pichola.',
        image: MEDIA.udaipur,
      },
    ],
    shopping: [
      {
        name: 'Bada Bazaar & Hathi Pol Art Lanes',
        area: 'Old City Udaipur',
        craft: 'Natural mineral-pigment Pichwai & Phad miniature scrolls, dyed bandhani fabrics',
        image: MEDIA.marketBazaar,
      },
    ],
    routes: [
      {
        title: 'Aravalli Heritage Ridge Route',
        area: 'Kumbhalgarh Fort & Ranakpur Jain Temples',
        duration: 'Full Day Excursion',
        description:
          'Wind through wooded Aravalli passes to India’s second-longest fort wall and 1,444 individually carved Ranakpur pillars.',
        image: MEDIA.rajasthan,
      },
    ],
    practicalTips: [
      'Most old-city lanes around Jagdish Temple and Gangaur Ghat are narrow; auto-rickshaws or walking outperform wide SUVs.',
      'Sunset boat queue tickets at Rameshwar Ghat sell faster on weekends—arrive 30 minutes early.',
    ],
  },
  jaipur: {
    whyVisit:
      'UNESCO-recognised walled pink-sandstone boulevards, observatory instruments built of brick and brass, and hilltop Amber fortifications define Jaipur.',
    specialNote:
      'A dense hub for traditional block-printing, blue pottery, gem cutting, and bustling morning wholesale markets.',
    sourceReferences: ['Rajasthan Tourism — Jaipur Walled City Heritage'],
    stays: [
      {
        name: 'Rambagh Palace / Samode Haveli',
        tier: 'Heritage Luxury',
        area: 'Bhawani Singh Road & Gangapole',
        whyStay: 'Expansive formal gardens and quiet royal courtyard suites inside the historic zone.',
        image: MEDIA.stayHeritage,
      },
      {
        name: 'Dera Rawatsar / Pearl Palace Heritage',
        tier: 'Mid-Range & Boutique Guesthouse',
        area: 'Bani Park & Hari Kishan Somani Marg',
        whyStay: 'Intimate family-managed stays decorated with handcrafted Rajasthani motifs.',
        image: MEDIA.jaipur,
      },
    ],
    dining: [
      {
        name: 'Rawat Mishthan Bhandar & Lassiwala (MI Road)',
        category: 'Iconic Daytime Institutions',
        area: 'Station Road & Panch Batti, MI Road',
        signatureDish: 'Kesar Kulhad Lassi & flaky Mawa/Pyaz Kachori',
        description:
          'Jaipur’s celebrated morning stops serving earthen-cup yogurt drinks and crisp stuffed savouries.',
        image: MEDIA.foodDeccan,
      },
      {
        name: 'Suvarna Mahal / Chokhi Dhani Cultural Village',
        category: 'Traditional Rajasthani Hospitality',
        area: 'Rambagh / Tonk Road outskirts',
        signatureDish: 'Bajari Ki Roti, Ker Sangri & Churma platters',
        description:
          'From chandeliered banquet salons to evening village courtyards celebrating Marwari hospitality.',
        image: MEDIA.stayHeritage,
      },
    ],
    shopping: [
      {
        name: 'Johari Bazaar, Sireh Deori & Anokhi Museum',
        area: 'Walled City & Amber Foothills',
        craft: 'Hand-carved wooden blocks, Sanganeri cottons, kundan meenakari jewellery, blue glazed ceramics',
        image: MEDIA.marketBazaar,
      },
    ],
    routes: [
      {
        title: 'Amber–Jaigarh–Nahargarh Ridge Spine',
        area: 'Northern Aravalli Escarpment',
        duration: 'Half to Full Day',
        description:
          'Connects Amber Palace above Maota Lake to Jaigarh’s foundry battlements and Nahargarh cliff sunsets overlooking Jaipur.',
        image: MEDIA.jaipur,
      },
    ],
    practicalTips: [
      'A composite entry ticket covers Amber Fort, Jantar Mantar, Hawa Mahal, Albert Hall, and Nahargarh within two days.',
      'Step down calmly inside Anokhi Museum in Amber village to understand genuine vegetable-dye printing.',
    ],
  },
  jaisalmer: {
    whyVisit:
      'One of the world’s few continuously inhabited hill fortresses rises cleanly out of desert plains in glowing yellow Jurassic sandstone.',
    specialNote:
      'Beyond desert camps, Jaisalmer’s magic lives inside quiet car-free fort lanes, Patwon filigree balconies, and abandoned sandstone villages like Kuldhara.',
    sourceReferences: ['Rajasthan Tourism — Jaisalmer & Desert Circuit'],
    stays: [
      {
        name: 'Suryagarh / Mandir Palace Heritage',
        tier: 'Desert Palace Luxury & Mid-Range Haveli',
        area: 'Sam Road & Gandhi Chowk',
        whyStay: 'Carved sandstone gateways framing silent desert horizons away from main highway hubs.',
        image: MEDIA.rajasthan,
      },
    ],
    dining: [
      {
        name: 'Trio / Milan & Fort-View Courtyard Terraces',
        category: 'Rajasthani & Courtyard Kitchens',
        area: 'Gandhi Chowk & Sonar Quila Ramparts',
        signatureDish: 'Ker Sangri, Ghotua Laddoo & Kadi Pakora',
        description:
          'Sunset terraces framed directly by Sonar Quila’s sandstone turrets.',
        image: MEDIA.jodhpur,
      },
    ],
    shopping: [
      {
        name: 'Sadar Bazaar & Fort Artisan Alleys',
        area: 'Jaisalmer Citadel',
        craft: 'Mirror-work embroidery quilts, camel leather satchels, fossil-stone cups (Habur)',
        image: MEDIA.rajasthan,
      },
    ],
    routes: [
      {
        title: 'Khuri Quiet Dunes & Gadisar Morning Loop',
        area: 'Jaisalmer Southern Frontier',
        duration: 'Half Day',
        description:
          'Pairs sunrise reflections beside 14th-century Gadisar water pavilions with tranquil dune walks away from noisy loudspeakers.',
        image: MEDIA.rajasthan,
      },
    ],
    practicalTips: [
      'Prefer walking inside Sonar Quila in rubber-soled footwear over worn steep sandstone cobbles.',
      'Choose low-impact desert camps toward Khuri or outer Sam ridges for quiet acoustic folk evenings and clear star skies.',
    ],
  },
  jodhpur: {
    whyVisit:
      'Indigo lime-washed lanes trace the cliff shadow beneath Mehrangarh’s massive sandstone ramparts, making Jodhpur visually unmistakable across India.',
    specialNote:
      'Known as India’s Sun City—home to historic stepwells (baoris), desert rock ecology at Rao Jodha Park, and vivid Sadar spice markets.',
    sourceReferences: ['Mehrangarh Museum Trust & Rajasthan Tourism'],
    stays: [
      {
        name: 'RAAS Jodhpur / Ajit Bhawan / Haveli Inns',
        tier: 'Heritage Boutique & Value Havelis',
        area: 'Toorji Stepwell Quarter & Circuit House Rd',
        whyStay: 'Restored haveli courtyards with uninterrupted cliff views directly under Mehrangarh.',
        image: MEDIA.jodhpur,
      },
    ],
    dining: [
      {
        name: 'Janta Sweet Home & Gypsy Dining Hall',
        category: 'Marwari Sweets & Unlimited Thali',
        area: 'Nai Sadak & Sardarpura',
        signatureDish: 'Makhaniya Lassi, Mawa Kachori & Mirchi Bada',
        description:
          'Rich cardamom-pistachio yogurt lassi paired with syrup-glazed stuffed pastries iconic to Marwar.',
        image: MEDIA.jodhpur,
      },
    ],
    shopping: [
      {
        name: 'Ghanta Ghar (Clock Tower) Spice & Antique Lanes',
        area: 'Sadar Market, Jodhpur',
        craft: 'Whole Mathania chillies, tie-dye leheriya fabrics, hand-hammered iron & brassware',
        image: MEDIA.jodhpur,
      },
    ],
    routes: [
      {
        title: 'Old Blue City Stepwell & Rao Jodha Rock Trail',
        area: 'Navchokiya to Mehrangarh Foothills',
        duration: 'Morning Walk (3 hrs)',
        description:
          'Threads cool geometric stepwell ledges through blue Brahmin quarter doorways up into native arid-flora cliff trails.',
        image: MEDIA.jodhpur,
      },
    ],
    practicalTips: [
      'Use an accredited Mehrangarh audio guide inside Zenana Deodi and Moti Mahal for thorough historical context.',
    ],
  },
  kashmir: {
    whyVisit:
      'Carved wooden houseboats on serene lotus lakes, chinar-lined Mughal terraces, glacial river valleys, and high meadows make Kashmir unmatched in seasonal variety.',
    specialNote:
      'Unfolds smoothly as a regional valley circuit connecting Srinagar lakes, Pahalgam river forests, Gulmarg ridges, and Sonamarg glaciers.',
    sourceReferences: ['Jammu & Kashmir Tourism Department (jktourism.jk.gov.in)'],
    stays: [
      {
        name: 'Taj Dal View / The Lalit Grand Palace',
        tier: 'Luxury Heritage Views',
        area: 'Gupkar & Kralsangri Ridge, Srinagar',
        whyStay: 'Commanding views straight down over Dal Lake islands backed by Zabarwan peaks.',
        image: MEDIA.kashmir,
      },
      {
        name: 'Cedar Heritage Houseboats (Nigeen Lake)',
        tier: 'Classic Boutique Stay',
        area: 'Nigeen Lake, Srinagar',
        whyStay: 'Quieter lotus-water setting than main Boulevard while showcasing intricate khatamband ceilings.',
        image: MEDIA.kashmir,
      },
      {
        name: 'Pahalgam Pine Resorts & Tangmarg Timber Cottages',
        tier: 'Mid-Range & Mountain Chalets',
        area: 'Lidder Riverbank & Gulmarg Approach',
        whyStay: 'Mountain chalet balconies overlooking glacial streams and fir forests.',
        image: MEDIA.himachal,
      },
    ],
    dining: [
      {
        name: 'Ahdoos & Mughal Darbar',
        category: 'Historic Kashmiri Wazwan & Bakery',
        area: 'Residency Road, Srinagar',
        signatureDish: 'Wazwan Rista, Gushtaba, Nadru Yakhni & Kashmiri Pulao',
        description:
          'Century-old Srinagar culinary institutions preparing traditional saffron, fennel, and yogurt curries.',
        image: MEDIA.kashmir,
      },
      {
        name: '14th Avenue Café & Chai Jaai',
        category: 'Artisanal Tea Room',
        area: 'Jhelum Bund, Srinagar',
        signatureDish: 'Saffron almond Kahwa, Noon Chai & crisp bakarkhani',
        description:
          'Sunlit riverside tea lounge pairing traditional Samovar brews with valley pastries.',
        image: MEDIA.uttarakhand,
      },
    ],
    shopping: [
      {
        name: 'Government Arts Emporium, Lal Chowk & Polo View',
        area: 'Central Srinagar',
        craft: 'Authenticated GI-tagged Pashmina shawls, Kani weaves, walnut wood carvings, Pampore saffron',
        image: MEDIA.kashmir,
      },
    ],
    routes: [
      {
        title: 'Greater Kashmir Triangle: Lakes, Pine Valleys & Alpine Pass',
        area: 'Srinagar → Pahalgam → Gulmarg → Sonamarg',
        duration: '6 to 7 Days',
        description:
          'Balanced altitude progression combining calm lakeside days with Lidder riverside hikes and high alpine meadows.',
        image: MEDIA.spiti,
      },
    ],
    practicalTips: [
      'Local taxi unions operate exclusively inside Pahalgam (Betaab/Aru) and Sonamarg glacier zones; plan transport expectations ahead.',
      'Prepaid SIM cards from outside J&K typically do not roam there—carry postpaid mobile connectivity for reliable OTP/call access.',
    ],
  },
  srinagar: {
    whyVisit:
      'Life slows to the rhythmic dip of heart-shaped oars across Dal and Nigeen lakes framed by snow-capped Zabarwan ridges and 400-year-old chinar trees.',
    specialNote:
      'Gateway city and lake basin within the main Kashmir experience—combining early-dawn water markets with terraced Persian gardens.',
    sourceReferences: ['J&K Tourism — Srinagar & Mughal Gardens Circle'],
    stays: [
      {
        name: 'Nigeen Club / Heritage Cedar Houseboats',
        tier: 'Houseboats & Garden Boutique',
        area: 'Nigeen Lake & Boulevard Road',
        whyStay: 'Hand-carved walnut furnishings and private veranda lake access at dawn.',
        image: MEDIA.kashmir,
      },
    ],
    dining: [
      {
        name: 'Shamyana / Stream Restaurant & Chai Jaai',
        category: 'Kashmiri & Riverside Tea Houses',
        area: 'Boulevard Road & Bund',
        signatureDish: 'Lotus stem Nadru Yakhni, Harissa (winter) & Saffron Kahwa',
        description:
          'Warm valley specialties balancing aromatic cloves, dry ginger, fennel, and crusty local breads.',
        image: MEDIA.kashmir,
      },
    ],
    shopping: [
      {
        name: 'Residency Road & Floating Market Artisans',
        area: 'Downtown & Boulevard Rd',
        craft: 'Papier-mâché boxes, chain-stitch crewel rugs, organic dried morels (guchhi) & walnuts',
        image: MEDIA.kashmir,
      },
    ],
    routes: [
      {
        title: 'Mughal Gardens & Hazratbal Lakefront Loop',
        area: 'Chashme Shahi → Pari Mahal → Nishat → Shalimar → Hazratbal',
        duration: 'Half Day (4–5 hrs)',
        description:
          'Encircles Dal Lake along rising mountainside garden terraces illuminated by afternoon mountain sun.',
        image: MEDIA.kashmir,
      },
    ],
    practicalTips: [
      'Board Dal Lake shikaras at 5:30 AM if you wish to witness the quiet wooden boat vegetable market before sunrise.',
    ],
  },
  gulmarg: {
    whyVisit:
      'A high crescent meadow ringed by dark silver fir forests rising directly beneath 4,390-metre Apharwat Peak.',
    specialNote:
      'Transforms cleanly between summer wildflower pastures and deep winter pine snowfields inside the western Kashmir circuit.',
    sourceReferences: ['Jammu & Kashmir Cable Car Corporation & JKTDC'],
    stays: [
      {
        name: 'The Khyber / Highlands Park Cottages',
        tier: 'Luxury Alpine & Classic Timber Inns',
        area: 'Gulmarg Circular Rim',
        whyStay: 'Slate-roofed mountain architecture directly overlooking Apharwat slopes.',
        image: MEDIA.himachal,
      },
    ],
    dining: [
      {
        name: 'Pine Chalet Hearths & Gondola Base Tea Stalls',
        category: 'High-Altitude Comfort Dining',
        area: 'Gulmarg Bowl & Kongdoori',
        signatureDish: 'Hot Kahwa, Rajma Chawal & hearty mutton soup bowls',
        description:
          'Simple piping-hot mountain platters served beside panoramic Pir Panjal views.',
        image: MEDIA.spiti,
      },
    ],
    shopping: [
      {
        name: 'Tangmarg Woollen Weaves & Bazaar',
        area: 'Approach Road to Gulmarg',
        craft: 'Hand-spun pherans, woollen socks, heavy Himalayan knitwear',
        image: MEDIA.himachal,
      },
    ],
    routes: [
      {
        title: 'Outer Circular Fir Meadow & Gondola Ascent',
        area: 'Gulmarg Bowl → Kongdoori → Apharwat',
        duration: 'Half to Full Day',
        description:
          'Easy 7-km level forest walk circling St. Mary’s stone church paired with optional two-stage cableway climb.',
        image: MEDIA.spiti,
      },
    ],
    practicalTips: [
      'Phase I and II Gondola slots frequently sell out days in advance on official J&K cable car portals; Phase II closure depends on high-ridge winds.',
    ],
  },
  pahalgam: {
    whyVisit:
      'Where turquoise glacial tributaries surge over smooth white boulders beneath endless groves of Himalayan pine, cedar, and poplar.',
    specialNote:
      'Leafier, quieter riverside alternative to city stays inside Kashmir—serving as trailhead to Aru Village and Betaab Valley.',
    sourceReferences: ['J&K Tourism — Pahalgam Development Authority'],
    stays: [
      {
        name: 'Pahalgam Hotel / Aru Eco Cottages',
        tier: 'Riverside Stays & Valley Cottages',
        area: 'Lidder Bank & Aru Road',
        whyStay: 'Wake directly beside rushing clear mountain water and pine lawns.',
        image: MEDIA.uttarakhand,
      },
    ],
    dining: [
      {
        name: 'Troutbeat / Dana Pani & Main Bazaar Kitchens',
        category: 'Riverfront & Family Kitchens',
        area: 'Pahalgam Main Market',
        signatureDish: 'Fresh grilled Lidder rainbow trout, Dum Aloo & saffron phirni',
        description:
          'Cosy wood-lined dining halls preparing fresh Himalayan river catch and comforting North Indian thalis.',
        image: MEDIA.uttarakhand,
      },
    ],
    shopping: [
      {
        name: 'Pampore Highway & Pahalgam Market',
        area: 'Srinagar–Pahalgam Corridor',
        craft: 'Handcrafted Kashmir willow cricket bats, pure mogra saffron & mountain walnuts',
        image: MEDIA.kashmir,
      },
    ],
    routes: [
      {
        title: 'Aru Village to Betaab Valley Meadow Loop',
        area: 'Pahalgam Side Valleys',
        duration: 'Half Day (4 hrs)',
        description:
          'Explores broad grazing clearings, timber footbridges, and alpine forest trails via local union cabs.',
        image: MEDIA.himachal,
      },
    ],
    practicalTips: [
      'External tour vehicles cannot drive up Aru or Betaab roads; factor official union shuttle fees into daily plans.',
    ],
  },
  sonamarg: {
    whyVisit:
      'Framing jagged limestone spurs and accessible snow tongues along the foaming Sindh River road toward Zoji La.',
    specialNote:
      'Sub-location of Kashmir known as “Meadow of Gold” for late-spring yellow crocus meadows and Thajiwas glacier walks.',
    sourceReferences: ['J&K Tourism — Sonamarg Corridor Notes'],
    stays: [
      {
        name: 'Gagangir Riverside Camps & Mountain Lodges',
        tier: 'Seasonal Camps & Scenic Stays',
        area: 'Sindh Valley & Sonamarg Market',
        whyStay: 'Front-row views of snow peaks and rapid river bends between May and October.',
        image: MEDIA.spiti,
      },
    ],
    dining: [
      {
        name: 'Glacier Point Roadside Dhabas',
        category: 'Highway Mountain Stop',
        area: 'Sonamarg Market',
        signatureDish: 'Steaming Kahwa, Parathas & hot noodle bowls',
        description:
          'Welcoming mountain pitstops warming hikers returning from crisp Thajiwas winds.',
        image: MEDIA.spiti,
      },
    ],
    routes: [
      {
        title: 'Thajiwas Silver-Birch Glacier Trail',
        area: 'Sindh Gorge Rim, Sonamarg',
        duration: '3 to 4 Hours',
        description:
          'Scenic foot or local-pony path meandering past streams toward accessible summer glacier moraines.',
        image: MEDIA.spiti,
      },
    ],
    practicalTips: [
      'Snow cover normally closes Sonamarg–Zoji La traffic between December and March; confirm highway status before driving.',
    ],
  },
  kerala: {
    whyVisit:
      'From misty 1,600-metre cardamom ridges down into palm-shaded freshwater canals and harbour forts, Kerala offers immense geographic variety within short drives.',
    specialNote:
      'Combines Fort Kochi heritage, Munnar tea highlands, Wayanad wildlife forests, and Alleppey kettuvallam cruises seamlessly.',
    sourceReferences: ['Kerala Tourism Official Portal (keralatourism.org)'],
    stays: [
      {
        name: 'Brunton Boatyard / Fort Kochi Heritage Mansions',
        tier: 'Coastal Heritage Luxury',
        area: 'Fort Kochi Harbourfront',
        whyStay: 'Restored maritime shipbuilding architecture facing Chinese nets and sea tankers.',
        image: MEDIA.stayHeritage,
      },
      {
        name: '1930s Tea Planter Bungalows & Backwater Resorts',
        tier: 'Mid-Range Highland & Lakeside',
        area: 'Munnar Estates & Kumarakom / Alleppey',
        whyStay: 'Verandas draped in mist overlooking contoured tea estates or calm Vembanad reeds.',
        image: MEDIA.munnar,
      },
      {
        name: 'Licensed Timber Kettuvallam Houseboats',
        tier: 'Experiential Floating Stay',
        area: 'Alappuzha Canals',
        whyStay: 'Overnight cruising past sunken paddy fields and sunlit village ferry ghats.',
        image: MEDIA.alleppey,
      },
    ],
    dining: [
      {
        name: 'Kashi Art Café & Malabar Junction',
        category: 'Coastal Bakery & Spice Kitchen',
        area: 'Burger Street & Tower Road, Fort Kochi',
        signatureDish: 'Malabar Fish Moilee, Appam with Vegetable Stew & Banana Flower Cutlets',
        description:
          'Quiet gallery courtyards highlighting freshly ground coconut milk, curry leaves, and black pepper.',
        image: MEDIA.foodCoastal,
      },
      {
        name: 'Saravana Bhavan / Planter Tea Rooms',
        category: 'Highland South Indian & Orthodox Teas',
        area: 'Munnar Town & Estate Clubs',
        signatureDish: 'Ghee Roast Dosa, Cardamom Sulaimani tea & jackfruit preserves',
        description:
          'Crisp breakfast tiffins and citrus-infused spiced black teas warming chilly ridge evenings.',
        image: MEDIA.munnar,
      },
    ],
    shopping: [
      {
        name: 'Jew Town Mattancherry & Munnar Spice Co-ops',
        area: 'Kochi & Western Ghats',
        craft: 'Whole Tellicherry black pepper, green cardamom, virgin coconut oil, handloom kasavu saris',
        image: MEDIA.marketBazaar,
      },
    ],
    routes: [
      {
        title: 'Port to Peaks to Lagoons Traverse',
        area: 'Fort Kochi → Munnar → Alleppey',
        duration: '5 to 6 Days',
        description:
          'Links Arabian Sea colonial heritage with cool Western Ghats waterfalls and tranquil Kuttanad canals.',
        image: MEDIA.alleppey,
      },
    ],
    practicalTips: [
      'During June–August Southwest Monsoon, backwaters look lush and green; carry breathable quick-dry layers.',
      'Check Eravikulam National Park’s spring calving closure dates (commonly Feb–Mar) ahead of hiking Munnar hills.',
    ],
  },
  munnar: {
    whyVisit:
      'High-altitude carpets of manicured emerald tea draped across undulating Western Ghats hills wrapped in shola forest clouds.',
    specialNote:
      'Distinct cooler climate sanctuary tucked inside Kerala’s main hill–backwater circuit.',
    sourceReferences: ['Kerala Tourism — Idukki & Munnar Hills'],
    stays: [
      {
        name: 'Lockhart Estate Bungalows / Fragrant Nature',
        tier: 'Planter Heritage & Mountain Boutique',
        area: 'Chinnakanal & Bison Valley',
        whyStay: 'Surrounded by private tea slopes away from commercial town bazaar congestion.',
        image: MEDIA.munnar,
      },
    ],
    dining: [
      {
        name: 'Rapsy & Planter Estate Dining Rooms',
        category: 'Local Banana-Leaf & Hill Cafés',
        area: 'Old Munnar & Estate Belts',
        signatureDish: 'Malabar Parotta, Puttu Kadala Curry & spiced hill tea',
        description:
          'Warm comfort staples suited to cool 14°C Munnar evenings.',
        image: MEDIA.munnar,
      },
    ],
    shopping: [
      {
        name: 'KDHP Tea Museum Outlet & Spice Nurseries',
        area: 'Nallathanni & Adimali Road',
        craft: 'Orthodox white/oolong hill teas, fresh clove/cinnamon pods, cold-pressed eucalyptus oil',
        image: MEDIA.munnar,
      },
    ],
    routes: [
      {
        title: 'Kolukkumalai High Tea-Ridge Jeep Dawn Track',
        area: 'Suryanelli Foothills',
        duration: 'Half Day (Morning)',
        description:
          'Rugged highland track above cloud lines leading to traditional 1930s orthodox tea factory slopes.',
        image: MEDIA.munnar,
      },
    ],
    practicalTips: [
      'Stay outside bustling town junctions—resorts toward Chinnakanal, Pallivasal, or Devikulam provide much cleaner hillside vistas.',
    ],
  },
  alleppey: {
    whyVisit:
      'Canals lined with leaning coconut palms thread below sea-level emerald rice paddies where traditional timber barges drift calmly past village life.',
    specialNote:
      'Heart of Kuttanad backwater culture inside the Kerala experience—equally rewarding via quiet morning canoe paddles as houseboats.',
    sourceReferences: ['Kerala Tourism — Alappuzha Backwaters'],
    stays: [
      {
        name: 'Marari Beach Eco-Villas & Canal Heritage Homes',
        tier: 'Waterfront Villas & Houseboats',
        area: 'Punnamada & Mararikulam',
        whyStay: 'Pair serene overnight canal stays with quiet Marari coastal cottages nearby.',
        image: MEDIA.alleppey,
      },
    ],
    dining: [
      {
        name: 'Village Toddy Shops (Shaap) & Canal Kitchens',
        category: 'Authentic Kuttanad Home Cooking',
        area: 'Kainakary & Punnamada',
        signatureDish: 'Kappa (steamed tapioca), Pearl Spot Karimeen Pollichathu & Aviyal',
        description:
          'Earthy banana-leaf roasted fish and coconut-tempered roots rooted in backwater farming life.',
        image: MEDIA.alleppey,
      },
    ],
    routes: [
      {
        title: 'Shikara / Country-Canoe Small Canal Glide',
        area: 'Kainakary & Chambakulam Interior Waterways',
        duration: '3 to 4 Hours',
        description:
          'Smaller wooden vessels access quiet interior village streams too narrow for large double-decker houseboats.',
        image: MEDIA.alleppey,
      },
    ],
    practicalTips: [
      'Ask houseboat operators for quiet anchored overnight spots rather than crowded jetty clusters along Punnamada Lake.',
    ],
  },
  wayanad: {
    whyVisit:
      'Mist-laden Deccan rainforest highlands home to Neolithic cave engravings, bamboo lakes, and sprawling Malabar coffee and pepper estates.',
    specialNote:
      'Northern highland wing of Kerala offering dense forest reserves bordered cleanly by Bandipur and Nagarhole ecosystems.',
    sourceReferences: ['Kerala Tourism — Wayanad District Guide'],
    stays: [
      {
        name: 'CGH Earth Mountain Lodges & Coffee Estate Homestays',
        tier: 'Eco-Boutique & Plantation Homestay',
        area: 'Vythiri & Kalpetta',
        whyStay: 'Awake to Malabar whistling thrushes surrounded by spice groves and forest canopy.',
        image: MEDIA.wayanad,
      },
    ],
    dining: [
      {
        name: 'Bamboo-Cooked Estate Kitchens',
        category: 'Malabar Tribal & Planter Kitchens',
        area: 'Kalpetta & Sultan Bathery',
        signatureDish: 'Bamboo rice payasam, Wayanad wild honey & Malabar spiced dishes',
        description:
          'Earthy hill ingredients anchored by freshly harvested pepper, wild forest honey, and stone-ground coconut.',
        image: MEDIA.wayanad,
      },
    ],
    routes: [
      {
        title: 'Chembra Heart Lake & Edakkal Petroglyphs',
        area: 'Meppadi & Ambukuthi Mala',
        duration: 'Full Day',
        description:
          'Pairs guided dawn forest climbs above Meppadi with dramatic 6,000-BCE rock shelter carvings.',
        image: MEDIA.wayanad,
      },
    ],
    practicalTips: [
      'Permits for Chembra Peak treks cap daily visitors at morning gate counters; arrive early before slots close.',
    ],
  },
  kochi: {
    whyVisit:
      'Centuries of Arab, Jewish, Chinese, and European spice-trade architecture weave through leafy harbour islands in Fort Kochi and Mattancherry.',
    specialNote:
      'Starting and finishing cultural hub inside the main Kerala travel experience.',
    sourceReferences: ['Kerala Tourism — Fort Kochi Heritage Precinct'],
    stays: [
      {
        name: 'Eighth Bastion / Fort House / Tissa’s Inn',
        tier: 'Coastal Heritage & Walkable Boutique',
        area: 'Fort Kochi Old Quarter',
        whyStay: 'Red-tiled coastal bungalows within walking distance of seafront parks and spice lanes.',
        image: MEDIA.kerala,
      },
    ],
    dining: [
      {
        name: 'Seagull & Kashi Art Café',
        category: 'Harbourfront Seafood & Café Art',
        area: 'Calvathy Road & Burger Street',
        signatureDish: 'Meen Curry, Prawn Roast & Fresh Lime Mint Coolers',
        description:
          'Breezy docksides overlooking passing container ships beside vibrant indie art spaces.',
        image: MEDIA.kerala,
      },
    ],
    shopping: [
      {
        name: 'Jew Town Antique & Spice Godowns',
        area: 'Mattancherry, Kochi',
        craft: 'Whole Tellicherry peppercorns, nutmeg, hand-carved bronze lamps & vintage ship compasses',
        image: MEDIA.kerala,
      },
    ],
    practicalTips: [
      'Walk between Fort Kochi and Mattancherry easily in early mornings; check Kathakali show schedules for 5 PM makeup demonstrations.',
    ],
  },
  goa: {
    whyVisit:
      'Beyond popular northern strips, Goa preserves pastel Konkan villas, sleepy river ferry islands, aromatic inland spice groves, and tranquil southern coves.',
    specialNote:
      'Equally compelling for heritage architecture walks in Panjim/Old Goa as sunlit coastal sunsets in Canacona.',
    sourceReferences: ['Goa Tourism Development Corporation (goa-tourism.com)'],
    stays: [
      {
        name: 'Panjim Inn / Ahilya by the Sea / South Cove Cottages',
        tier: 'Heritage Mansions & Beachfront Eco-Huts',
        area: 'Fontainhas (Panjim), Nerul & Agonda Coast',
        whyStay: 'Restored Balcão porches and bamboo timber suites steps off sandy bays.',
        image: MEDIA.goa,
      },
    ],
    dining: [
      {
        name: 'Kokni Kanteen / Mum’s Kitchen & Confeitaria 31 de Janeiro',
        category: 'Traditional Konkani & Heritage Bakery',
        area: 'Panaji & Fontainhas',
        signatureDish: 'Fish Curry Rice, Bebinca, Serra Dura & freshly baked Poee',
        description:
          'Family-guarded Goan-Portuguese coconut spice blends served alongside wood-fired bakery loaves.',
        image: MEDIA.goa,
      },
    ],
    shopping: [
      {
        name: 'Mario Miranda Studio & Mapusa Friday Market',
        area: 'Panaji / Saligao / Mapusa',
        craft: 'Hand-painted Azulejo ceramic house tiles, cashew feni/urchin snacks, Konkan pickles',
        image: MEDIA.goa,
      },
    ],
    routes: [
      {
        title: 'Ribandar Ferry → Divar Island → Old Goa Walk',
        area: 'Central Mandovi River Belt',
        duration: 'Half Day',
        description:
          'Cross tranquil estuarine marshes by public ferry into car-quiet lanes facing towering Old Goa basilicas.',
        image: MEDIA.kerala,
      },
    ],
    practicalTips: [
      'Use official pre-paid GoaMiles app or pre-arranged day vehicles as meter-based street taxis remain rare across Goa.',
    ],
  },
  'himachal-spiti': {
    whyVisit:
      'Combines verdant colonial deodar ridges and Beas river orchards with barren, sapphire-skied trans-Himalayan monastery plateaus in Spiti Valley.',
    specialNote:
      'Covers two sharply contrasting landscapes—lush green Kullu/Shimla forests and stark high-altitude Buddhist valleys.',
    sourceReferences: ['Himachal Tourism Development Corporation (hptdc.in)'],
    stays: [
      {
        name: 'Kath-Kuni Timber Lodges & Kaza Homestays',
        tier: 'Mountain Heritage & Authentic Homestays',
        area: 'Old Manali, Naggar, Sangla & Kaza',
        whyStay: 'Stone-and-deodar construction preserving centuries-old earthquake-resilient architecture.',
        image: MEDIA.himachal,
      },
    ],
    dining: [
      {
        name: 'Dylan’s Roasted & Sol Café (Manali) / Kaza Kitchens',
        category: 'Orchard Bakeries & Tibetan Mountain Fare',
        area: 'Old Manali & Kaza Market',
        signatureDish: 'Steamed Siddu with walnut ghee, Thukpa & fresh orchard apple crumble',
        description:
          'Warm mountain breads and noodle broths tailored to brisk pine evenings.',
        image: MEDIA.spiti,
      },
    ],
    shopping: [
      {
        name: 'Bhuttico Weavers & Lahaul–Spiti Craft Collectives',
        area: 'Kullu Valley & Kaza',
        craft: 'Pure geometric Kullu shawls, hand-knitted wool socks, sea-buckthorn mountain nectar',
        image: MEDIA.himachal,
      },
    ],
    routes: [
      {
        title: 'Hindustan–Tibet Corridor via Kinnaur to Key Gompa',
        area: 'Shimla → Sangla → Tabo → Key Monastery',
        duration: '7 to 9 Days',
        description:
          'Gradual altitude climb across apple valleys avoiding abrupt sickness while connecting 1,000-year mud frescoes.',
        image: MEDIA.spiti,
      },
    ],
    practicalTips: [
      'Spiti’s Kumzum Pass link to Manali normally opens cleanly from late June through early October; outside those months use the Shimla–Kinnaur highway.',
    ],
  },
  manali: {
    whyVisit:
      'Nestled amidst tall Dhungri cedar woods and Beas boulders, Manali blends timeless mountain villages with dramatic access into Lahaul and Solang peaks.',
    specialNote:
      'Quiet orchard lanes across Vashisht, Old Manali, and Naggar outshine noisy Mall stretches.',
    sourceReferences: ['Himachal Tourism — Kullu & Manali Guide'],
    stays: [
      {
        name: 'Johnson’s Lodge / Naggar Castle & Old Manali Cottages',
        tier: 'Orchard Heritage & Mountain Cabins',
        area: 'Old Manali & Naggar Slope',
        whyStay: 'Crisp views facing Dhauladhar ridges amidst fragrant deodar and apple orchards.',
        image: MEDIA.manali,
      },
    ],
    dining: [
      {
        name: 'Café 1947 & Drifter’s Inn',
        category: 'Riverside & Village Kitchens',
        area: 'Manalsu River & Old Manali',
        signatureDish: 'Fresh Himalayan river trout & warm Tibetan momos',
        description:
          'Relaxed wooden decks listening straight to glacier-fed snowmelt tumbling downstream.',
        image: MEDIA.manali,
      },
    ],
    routes: [
      {
        title: 'Atal Tunnel Threshold & Sissu Waterfall Half-Day',
        area: 'Solang → Lahaul Portal',
        duration: '4 to 5 Hours',
        description:
          'Witness verdant cedar hills transition abruptly into bare wind-carved trans-Himalayan Lahaul stone cliffs.',
        image: MEDIA.spiti,
      },
    ],
    practicalTips: [
      'Rohtang Pass requires advance NGT daily vehicle permits online and remains closed Tuesdays for highway maintenance.',
    ],
  },
  shimla: {
    whyVisit:
      'Forest paths of towering oaks and deodars encircle pedestrianised Victorian ridges framed by distant snow horizons.',
    specialNote:
      'Classic starting ridge within the Himachal experience, closely connected via UNESCO Kalka–Shimla narrow-gauge toy rail.',
    sourceReferences: ['Himachal Tourism & Indian Railways Heritage'],
    stays: [
      {
        name: 'Clarkes Hotel / Wildflower Hall (Mashobra)',
        tier: 'Heritage Hills & Forest Resort',
        area: 'The Mall & Chharabra Mashobra Ridge',
        whyStay: 'Walkable classic ridge promenades paired with serene cedar-grove retreats minutes outside town.',
        image: MEDIA.shimla,
      },
    ],
    dining: [
      {
        name: 'Indian Coffee House & Wake & Bake',
        category: 'Civic Heritage Cafés',
        area: 'The Mall, Shimla',
        signatureDish: 'Mutton Cutlets, Filter Coffee & Berry Waffles',
        description:
          'Unchanged mid-century wood panelling alongside bright heritage ridge bakeries.',
        image: MEDIA.shimla,
      },
    ],
    shopping: [
      {
        name: 'Lakkar Bazaar',
        area: 'Beside The Ridge, Shimla',
        craft: 'Carved walnut walking sticks, pinewood household boxes & warm Kinnauri caps',
        image: MEDIA.shimla,
      },
    ],
    practicalTips: [
      'Book Vista-Dome or Shivalik Deluxe rail seats early on IRCTC well ahead of spring–summer family breaks.',
    ],
  },
  dharamshala: {
    whyVisit:
      'High above Kangra tea plots under sheer Dhauladhar peaks, McLeod Ganj and Dharamkot sustain exiled Tibetan monastic life, calligraphy craft, and waterfall trails.',
    specialNote:
      'Deeply calming spiritual, hiking, and arts hub along Himachal’s western slope.',
    sourceReferences: ['Norbulingka Institute & Himachal Tourism'],
    stays: [
      {
        name: 'Norbu House / Dharamkot Yoga & Cedar Retreats',
        tier: 'Tibetan Boutique & Hill Cottages',
        area: 'Sidhpur, McLeod Ganj & Upper Dharamkot',
        whyStay: 'Quiet terraced stone retreats bordered by prayer wheels and crisp valley clouds.',
        image: MEDIA.dharamshala,
      },
    ],
    dining: [
      {
        name: 'Clay Oven / Jimmy’s & Moonpeak Espresso',
        category: 'Tibetan, Bakery & Kangra Tea Houses',
        area: 'Temple Road & Bhagsu Path',
        signatureDish: 'Tingmo with Thenthuk noodle stew & Kangra green mountain tea',
        description:
          'Warm monastic recipes and sunlit courtyard bakeries overlooking Dhauladhar granite walls.',
        image: MEDIA.dharamshala,
      },
    ],
    routes: [
      {
        title: 'Triund Oak & Rhododendron Ridge Hike',
        area: 'Dharamkot Trailhead',
        duration: '5 to 6 Hours Return',
        description:
          'Clear stone footpath rising to wide alpine pastures staring straight up at snowy Moon Peak glaciers.',
        image: MEDIA.dharamshala,
      },
    ],
    practicalTips: [
      'Respect quiet photography etiquette inside Tsuglagkhang prayer halls and Norbulingka artisan studios.',
    ],
  },
  ladakh: {
    whyVisit:
      'Stark rust-red canyons give way to whitewashed cliffside Buddhist gompas, silver apricot oases in Nubra, and mirror-cobalt high lakes like Pangong Tso.',
    specialNote:
      'Requires respectful two-day Leh acclimatisation before traversing mountain passes above 5,000 metres.',
    sourceReferences: ['UT Ladakh Tourism Department (ladakh.gov.in)'],
    stays: [
      {
        name: 'Grand Dragon / Nimmu House Heritage / Nubra Tents',
        tier: 'Boutique Leh Inns, Farmhouses & Desert Camps',
        area: 'Leh Town, Nimmu Orchard & Hunder Dunes',
        whyStay: 'Thick mud-brick ladakhi architecture conserving radiant warmth against crisp mountain winds.',
        image: MEDIA.ladakh,
      },
    ],
    dining: [
      {
        name: 'The Tibetan Kitchen & Bon Appetit',
        category: 'Ladakhi & High-Valley Warm Kitchens',
        area: 'Fort Road & Changspa Lane, Leh',
        signatureDish: 'Skyu root vegetable stew, Chutagi pasta & Sea-buckthorn juice',
        description:
          'Nourishing high-altitude recipes harnessing hardy barley, apricots, and wild Himalayan berries.',
        image: MEDIA.ladakh,
      },
    ],
    shopping: [
      {
        name: 'Leh Main Bazaar & LADEC Craft Women’s Centre',
        area: 'Old Leh Town',
        craft: 'Changthang raw wool wraps, dried Hunza/Turtuk apricots, handmade Tibetan prayer bowls',
        image: MEDIA.ladakh,
      },
    ],
    routes: [
      {
        title: 'Indus Circuit: Sham Valley → Khardung La → Nubra → Pangong',
        area: 'Trans-Himalayan Loop',
        duration: '6 to 8 Days',
        description:
          'Carefully graded altitude loop minimizing AMS impact while connecting Turtuk orchards and Spangmik shores.',
        image: MEDIA.pangong,
      },
    ],
    practicalTips: [
      'Spend your first 48 hours sleeping and hydrating calmly around Leh (3,500 m) before crossing Khardung La or Chang La.',
      'Only postpaid mobile networks (BSNL, Jio, Airtel postpaid) operate consistently across Leh and Nubra.',
    ],
  },
  meghalaya: {
    whyVisit:
      'Among lush Khasi–Jaintia canyon plateaux, local communities weave living fig roots into bridges over glass-clear emerald waters.',
    specialNote:
      'Community-managed villages showcase clean stone footpaths, deep rainforests, and dramatic monsoon-fed waterfalls.',
    sourceReferences: ['Meghalaya Tourism Official Portal (meghalayatourism.in)'],
    stays: [
      {
        name: 'Ri Kynjai (Umiam) / Shillong Heritage Cottages / Sohra Lodges',
        tier: 'Lakeside Khasi Architecture & Canyon Stays',
        area: 'Umiam Lake, Laitumkhrah & Cherrapunji Rim',
        whyStay: 'Timber roofs patterned after traditional Khasi upturned canoes facing lake mist.',
        image: MEDIA.shillong,
      },
    ],
    dining: [
      {
        name: 'Trattoria / Jiva & Dylan’s Café',
        category: 'Khasi Local & Plateau Bakeries',
        area: 'Police Bazaar & Laitumkhrah, Shillong',
        signatureDish: 'Jadoh spiced red rice, Tungrymbai fermented soybean & Sohra wild honey',
        description:
          'Smoky Khasi highland staples balanced alongside Shillong’s renowned neighbourhood coffee roasteries.',
        image: MEDIA.meghalaya,
      },
    ],
    shopping: [
      {
        name: 'Lewduh (Bara Bazaar) & Bamboo Weavers',
        area: 'Shillong & Mawlynnong',
        craft: 'Woven bamboo conical rain baskets, organic Lakadong high-curcumin turmeric, wild honey',
        image: MEDIA.meghalaya,
      },
    ],
    routes: [
      {
        title: 'Sohra Canyons to Nongriat Living Bridges',
        area: 'Shillong → Tyrna → Nongriat → Shnongpdeng',
        duration: '5 Days',
        description:
          'Balances misty limestone caves and waterfalls with crisp November–March crystal-water boating at Dawki.',
        image: MEDIA.meghalaya,
      },
    ],
    practicalTips: [
      'Umngot River at Dawki attains its famous transparent clarity strictly in dry winter months (Nov–Mar); summer rains churn silt.',
    ],
  },
  shillong: {
    whyVisit:
      'Pine-lined hills, acoustic live music cafés, misty Laitlum Canyon viewpoints, and vibrant local street craft anchor Meghalaya’s hilltop capital.',
    specialNote:
      'Gateway plateau city within the broader Meghalaya travel experience.',
    sourceReferences: ['Meghalaya Tourism — Shillong Circle'],
    stays: [
      {
        name: 'Pinewood / Heritage Club & Laitumkhrah B&Bs',
        tier: 'Colonial Timber Hotels & Homestays',
        area: 'European Ward & Laitumkhrah',
        whyStay: 'Tucked beside quiet pine groves a short walk from bakery cafés and Don Bosco cultural wings.',
        image: MEDIA.shillong,
      },
    ],
    dining: [
      {
        name: 'Café Shillong & City Hut Family Dhaba',
        category: 'Live Music Café & Khasi Cuisine',
        area: 'Laitumkhrah & Jail Road',
        signatureDish: 'Dohneiiong black-sesame curries, Bamboo shoot pickles & brewed plateau coffee',
        description:
          'Warm plateau hospitality mixing traditional Khasi flavours with live evening acoustic bands.',
        image: MEDIA.shillong,
      },
    ],
    practicalTips: [
      'Daylight dims earlier across Northeast India (4:30 PM–5:00 PM in winter); begin canyon & Ward’s Lake outings promptly after breakfast.',
    ],
  },
  andaman: {
    whyVisit:
      'Towering padauk rainforest trees meet clear turquoise lagoons, thriving low-tide coral bridges, and tranquil white beaches far out in the Bay of Bengal.',
    specialNote:
      'Island ferry rhythms define pacing across Port Blair, Swaraj Dweep (Havelock), and Shaheed Dweep (Neil Island).',
    sourceReferences: ['Andaman & Nicobar Tourism (andamantourism.gov.in)'],
    stays: [
      {
        name: 'Barefoot / Taj Exotica / Symphony Island Resorts',
        tier: 'Rainforest Beachfront & Eco-Cottages',
        area: 'Radhanagar Shore & Govind Nagar (Havelock)',
        whyStay: 'Thatched timber cottages sheltered steps away from clear Andaman surf.',
        image: MEDIA.andaman,
      },
    ],
    dining: [
      {
        name: 'Anju Coco Resto & Full Moon Café',
        category: 'Fresh Island Catch & Tropical Grills',
        area: 'Havelock Island Jetty Road',
        signatureDish: 'Char-grilled island snapper, coconut curries & green-mango salads',
        description:
          'Relaxed open-deck kitchens highlighting daily local island catch alongside crisp coastal vegetarian curries.',
        image: MEDIA.andaman,
      },
    ],
    routes: [
      {
        title: 'Three-Island Sea Corridor: Port Blair → Havelock → Neil',
        area: 'Andaman Archipelago',
        duration: '5 to 6 Days',
        description:
          'Combines Cellular Jail evening chronicles with serene beach coves and calm reef swimming.',
        image: MEDIA.andaman,
      },
    ],
    practicalTips: [
      'Pre-book Makruzz or Nautika catamaran seats early and check Cellular Jail Sound & Light show tickets 48 hours ahead.',
    ],
  },
  'sikkim-darjeeling': {
    whyVisit:
      'Kanchenjunga’s pink dawn glaciers illuminate terraced single-estate tea gardens, gilded Himalayan monasteries, and misty alpine ridge towns.',
    specialNote:
      'Beloved eastern Himalayan heritage route easily reached from Bagdogra and Kolkata.',
    sourceReferences: ['Sikkim Tourism & West Bengal Tourism'],
    stays: [
      {
        name: 'Windamere Hotel / Elgin Nor-Khill / Glenburn Tea Estate',
        tier: 'Colonial Estate Heritage & Mountain Hotels',
        area: 'Observatory Hill (Darjeeling) & Gangtok Ridge',
        whyStay: 'Open fireplaces, carved wood dining halls, and direct views toward Kanchenjunga summits.',
        image: MEDIA.sikkim,
      },
    ],
    dining: [
      {
        name: 'Glenary’s & Kunga Restaurant',
        category: 'Century-Old Bakery & Tibetan Kitchen',
        area: 'Nehru Road & Gandhi Road, Darjeeling / MG Marg, Gangtok',
        signatureDish: 'Steamed Momos, Thukpa, First-Flush Muscatel Tea & Scones',
        description:
          'Crisp morning tea-room confections overlooking mist-filled mountain valleys.',
        image: MEDIA.darjeeling,
      },
    ],
    shopping: [
      {
        name: 'Lal Market, Nehru Road & Happy Valley Estates',
        area: 'Darjeeling & Gangtok',
        craft: 'First & Second-Flush Darjeeling loose-leaf tea, Dalle Khursani chilli jars & hand-woven thangka textiles',
        image: MEDIA.sikkim,
      },
    ],
    practicalTips: [
      'Indian visitors require advance protected area permits (arranged via registered operators with original Voter ID/Passport) for Tsomgo Lake and Nathula.',
    ],
  },
  darjeeling: {
    whyVisit:
      'Built around single-origin orthodox tea ridges, 1881 narrow-gauge steam locomotives, and early-dawn panoramas over Kanchenjunga.',
    specialNote:
      'Heritage tea hill station closely paired inside the Sikkim–Darjeeling corridor.',
    sourceReferences: ['West Bengal Tourism & Darjeeling Himalayan Railway'],
    stays: [
      {
        name: 'Glenburn Tea Estate & Windamere',
        tier: 'Planter Bunglow & Colonial Inn',
        area: 'Chota Rangit Slope & Chaurasta',
        whyStay: 'True estate hospitality amidst century-old camellia bushes.',
        image: MEDIA.darjeeling,
      },
    ],
    dining: [
      {
        name: 'Keventers Terrace & Nathmulls Tea Room',
        category: 'Heritage Breakfast & Tea Tasting',
        area: 'Nehru Road, Chaurasta',
        signatureDish: 'Single-Estate First Flush Tea & Chocolate Fudge',
        description:
          'Sunlit rooftop decks facing misty Teesta and Rangeet valley drops.',
        image: MEDIA.darjeeling,
      },
    ],
    practicalTips: [
      'Visit Happy Valley Tea Estate between March and October when green leaves are actively plucked and withered inside historic factories.',
    ],
  },
  sikkim: {
    whyVisit:
      'Clean mountain lanes, fluttering prayer flags, glacial high lakes, and serene Kagyu–Nyingma monasteries frame eastern Himalayan vistas.',
    specialNote:
      'Pioneered India’s 100% organic agricultural policy alongside walkable vehicle-free plazas along Gangtok MG Marg.',
    sourceReferences: ['Sikkim Tourism Development Corporation (sikkimtourism.gov.in)'],
    stays: [
      {
        name: 'Elgin Nor-Khill & Pelling Ridge Cottages',
        tier: 'Royal Sikkim Heritage & Ridge Inns',
        area: 'Paljor Stadium Rd, Gangtok & Upper Pelling',
        whyStay: 'Expansive unobstructed dawn views straight across to Khangchendzonga.',
        image: MEDIA.sikkim,
      },
    ],
    dining: [
      {
        name: 'Taste of Tibet & Nimtho',
        category: 'Authentic Sikkimese & Himalayan Kitchen',
        area: 'MG Marg, Gangtok',
        signatureDish: 'Phagshapa, Kinema curry & Gundruk leafy soup',
        description:
          'Seasonal organic farm greens fermented gently alongside warm mountain staples.',
        image: MEDIA.sikkim,
      },
    ],
    practicalTips: [
      'Keep physical original photo ID cards plus passport-size photos ready at all times for East and West Sikkim checkpoints.',
    ],
  },
  uttarakhand: {
    whyVisit:
      'Sacred Himalayan confluences in Rishikesh, oak-rimmed lakes around Nainital, and high alpine flower valleys define Uttarakhand.',
    specialNote:
      'Balances tranquil mountain lake towns in Kumaon with Garhwal riverfronts and pilgrim hills.',
    sourceReferences: ['Uttarakhand Tourism Development Board (uttarakhandtourism.gov.in)'],
    stays: [
      {
        name: 'Riverside Ashram Retreats & Kumaon Heritage Cottages',
        tier: 'Wellness Riverside & Forest Lodges',
        area: 'Tapovan (Rishikesh), Pangot & Binsar',
        whyStay: 'Direct forest trails and early-morning Himalayan chorus overlooking oak ridges.',
        image: MEDIA.uttarakhand,
      },
    ],
    dining: [
      {
        name: 'Chotiwala / Beatles Café & Kumaon Village Kitchens',
        category: 'Sattvic Riverfront & Mountain Thalis',
        area: 'Swargashram, Laxman Jhula & Nainital',
        signatureDish: 'Bhatt Ki Churkani, Kafuli greens & fresh riverfront masala chai',
        description:
          'Iron-pan cooked mountain pulses and fresh herb salads served beside clear river currents.',
        image: MEDIA.rishikesh,
      },
    ],
    practicalTips: [
      'Alpine meadows in Valley of Flowers bloom peak only from mid-July through early September under Forest Department daily limits.',
    ],
  },
  nainital: {
    whyVisit:
      'Framed by an emerald pear-shaped lake at 2,084 metres with bird-rich oak forests rising gently through Pangot and Naina Peak.',
    specialNote:
      'Quiet lake–birding hub inside Uttarakhand’s Kumaon hills.',
    sourceReferences: ['Uttarakhand Tourism — Nainital & Pangot'],
    stays: [
      {
        name: 'Naini Retreat / Manu Maharani / Pangot Eco Lodges',
        tier: 'Lakefront Heritage & Birding Cottages',
        area: 'Ayarpatta Slope & Pangot',
        whyStay: 'Tucked above Mall bustle along shady pine footpaths.',
        image: MEDIA.nainital,
      },
    ],
    dining: [
      {
        name: 'Sakley’s Restaurant & Pastry Shop',
        category: 'Historic Hill Bakery',
        area: 'Mallital',
        signatureDish: 'Kumaoni Ras-Bhat & freshly baked walnut pastries',
        description:
          'Decades-old lakeside bakehouse beloved by walkers along Thandi Sadak.',
        image: MEDIA.nainital,
      },
    ],
    practicalTips: [
      'Stroll along shaded Thandi Sadak opposite the noisy Mall avenue for serene lake views and heritage temples.',
    ],
  },
  mussoorie: {
    whyVisit:
      'Overlooking the Doon valley from forested Landour ridge trails, century-old bookshops, and quiet Camel’s Back sunsets.',
    specialNote:
      'Landour’s higher oak enclave preserves slow literary charm above busy Mall lanes.',
    sourceReferences: ['Uttarakhand Tourism — Mussoorie & Landour'],
    stays: [
      {
        name: 'Rokeby Manor / Savoy Heritage / Landour Cottages',
        tier: 'Hill Station Heritage & Forest Manor',
        area: 'Landour Cantonment & Library Bazar',
        whyStay: '19th-century stone fireplaces enveloped by cool deodar mist.',
        image: MEDIA.mussoorie,
      },
    ],
    dining: [
      {
        name: 'Char Dukan & Landour Bakehouse',
        category: 'Century-Old Mountain Cafés',
        area: 'Sisters Bazaar & St. Paul’s Road, Landour',
        signatureDish: 'Peanut-butter pancakes, Bun Omelette & sticky toffee pudding',
        description:
          'Timeless small mountain tuck shops sitting right beside Ruskin Bond’s beloved oak ridges.',
        image: MEDIA.mussoorie,
      },
    ],
    practicalTips: [
      'Walk the peaceful Chakkar loop through Sisters Bazaar in Landour rather than driving narrow cantonment turns.',
    ],
  },
  rishikesh: {
    whyVisit:
      'Where turquoise Ganga waters spill dramatically out of Himalayan gorges past suspension bridges, cedar temples, and tranquil yoga ashrams.',
    specialNote:
      'Combines evening Triveni river prayer lamps with white-water rafting camps upstream toward Shivpuri.',
    sourceReferences: ['Uttarakhand Tourism — Rishikesh Spiritual Corridor'],
    stays: [
      {
        name: 'Aloha on the Ganges / Parmarth Niketan / Shivpuri Camps',
        tier: 'Ganga Riverfront & Wellness Retreats',
        area: 'Tapovan, Swargashram & Shivpuri',
        whyStay: 'Waking directly to rushing mountain river sound and early dawn courtyard bells.',
        image: MEDIA.rishikesh,
      },
    ],
    dining: [
      {
        name: 'Little Buddha Café & Ganga Beach Kitchens',
        category: 'Sattvic Riverfront Dining',
        area: 'Laxman Jhula & Tapovan Walkways',
        signatureDish: 'Fresh lemon-ginger-honey infusions, millet platters & river-view baked fare',
        description:
          'Peaceful pedestrian cafés cantilevered right above turquoise river currents.',
        image: MEDIA.rishikesh,
      },
    ],
    practicalTips: [
      'Check local pedestrian bridge restoration status across Ram/Laxman Jhula spans; river boats cross easily between banks.',
    ],
  },
  'jaipur-jaisalmer': {
    whyVisit:
      'Follows Rajasthan’s flagship heritage arc connecting Jaipur’s terracotta palaces and Jodhpur’s Mehrangarh fortress with Jaisalmer’s living golden citadel.',
    specialNote:
      'Ideal linear circuit crossing the Aravalli hills out toward the edge of the Thar Desert.',
    sourceReferences: ['Rajasthan Tourism Official Circuit Maps'],
    stays: [
      {
        name: 'Samode Haveli / RAAS Jodhpur / Suryagarh',
        tier: 'Heritage Circuit Boutiques',
        area: 'Jaipur, Jodhpur & Jaisalmer',
        whyStay: 'Authentic local sandstone & fresco havelis anchored in each city’s heritage core.',
        image: MEDIA.jaipur,
      },
    ],
    dining: [
      {
        name: 'LMB (Jaipur) & Trio (Jaisalmer)',
        category: 'Heritage Sweets & Thar Terraces',
        area: 'Johari Bazaar & Gandhi Chowk',
        signatureDish: 'Ghevar, Mirchi Bada & Ker Sangri platters',
        description:
          'Cross-state showcase of royal Rajasthani kitchens from eastern to desert corridors.',
        image: MEDIA.rajasthan,
      },
    ],
    practicalTips: [
      'Overnight rail or private expressway segments minimize tiring long daytime desert drives between Jodhpur and Jaisalmer.',
    ],
  },
}

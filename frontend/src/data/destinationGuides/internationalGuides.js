import { MEDIA } from '../mediaAssets'

export const INTERNATIONAL_GUIDES = {
  japan: {
    whyVisit:
      'Blends quiet timber tea houses in Kyoto’s Gion and Higashiyama, crimson torii mountain trails, and peaceful Nara parks with Tokyo’s precision Shinkansen rail rhythm.',
    specialNote:
      'Exceptionally clean, punctual, and deeply respectful—easy to navigate independently by rail between Tokyo, Hakone, Kyoto, and Osaka.',
    sourceReferences: ['Japan National Tourism Organization (japan.travel)'],
    stays: [
      {
        name: 'Traditional Ryokan (Higashiyama) & Ginza / Shinjuku Boutique',
        tier: 'Ryokan Heritage & City Comfort',
        area: 'Gion (Kyoto), Asakusa & Shinjuku (Tokyo)',
        whyStay: 'Tatami cedar mats and relaxing evening baths juxtaposed against sleek skyline rail hubs.',
        image: MEDIA.kyoto,
      },
    ],
    dining: [
      {
        name: 'Nishiki Market Kitchens, Kyoto Ramen & Indian/Veg Cafés',
        category: 'Regional Japanese & Vegetarian-Friendly Stops',
        area: 'Nishiki Arcade (Kyoto) & Shibuya/Ginza (Tokyo)',
        signatureDish: 'Uji Matcha Sweets, Crispy Vegetable Tempura & Handmade Udon Bowls',
        description:
          'Meticulous seasonal culinary presentation with dedicated plant-based and Indian options across major hubs.',
        image: MEDIA.kyoto,
      },
    ],
    shopping: [
      {
        name: 'Nishiki Arcade, Asakusa Nakamise & Kyoto Craft Lanes',
        area: 'Central Kyoto & Tokyo',
        craft: 'Single-origin Uji Matcha tins, hand-forged Sakai knives, Furoshiki wrapping textiles & ceramic bowls',
        image: MEDIA.kyoto,
      },
    ],
    routes: [
      {
        title: 'Golden Shinkansen Arc: Tokyo → Mt Fuji / Hakone → Kyoto → Nara',
        area: 'Honshu Heritage Rail Axis',
        duration: '7 to 9 Days',
        description:
          'High-speed rail backbone linking dynamic urban wards with alpine Fuji views and temple woodlands.',
        image: MEDIA.kyoto,
      },
    ],
    practicalTips: [
      'Carry an IC card (Suica or Pasmo inside Apple Wallet/physical) for effortless subway tap-and-ride access.',
      'Check dietary broth details carefully when seeking pure vegetarian ramen or udon across smaller counters.',
    ],
  },
  switzerland: {
    whyVisit:
      'Cobalt glacial lakes link directly to panoramic mountain cogwheels ascending Matterhorn ridges in Zermatt and Jungfraujoch’s eternal alpine ice fields.',
    specialNote:
      'Seamless Swiss Travel Pass coordination links boats, trams, and mountain railways effortlessly across car-free alpine villages.',
    sourceReferences: ['Switzerland Tourism Official (myswitzerland.com)'],
    stays: [
      {
        name: 'Lucerne Old-Town Inns, Grindelwald & Zermatt Timber Chalets',
        tier: 'Alpine Chalets & Lakefront Boutique',
        area: 'Chapel Bridge Quarter, Interlaken & Zermatt',
        whyStay: 'Flower-box timber balconies staring straight up at glacier peaks and quiet town squares.',
        image: MEDIA.switzerland,
      },
    ],
    dining: [
      {
        name: 'Swiss Alpine Tea Rooms & Interlaken Vegetarian-Friendly Kitchens',
        category: 'Alpine Fondue, Rösti & Indian-Friendly Options',
        area: 'Zermatt Bahnhofstrasse & Interlaken Höhenweg',
        signatureDish: 'Golden Potato Rösti, Alpine Cheese Fondue & Dark Swiss Chocolates',
        description:
          'Comforting hearth platters served beside sparkling glacial streams and snow overlooks.',
        image: MEDIA.switzerland,
      },
    ],
    shopping: [
      {
        name: 'Lucerne Rathausquai & Bernese Craft Boutiques',
        area: 'Old Town Lucerne & Zermatt',
        craft: 'Bean-to-bar alpine chocolates, authentic Swiss precision timepieces & carved wooden chalets',
        image: MEDIA.switzerland,
      },
    ],
    practicalTips: [
      'Download the SBB Mobile app—live platform numbers and timed lakeside boat connections update to the exact minute.',
    ],
  },
  'france-italy': {
    whyVisit:
      'Connects Parisian Louvre avenues and riverside bistros via high-speed rail straight into Rome’s ancient forums, Florentine Renaissance bridges, and Amalfi cliff towns.',
    specialNote:
      'Iconic European art, history, and Mediterranean cliffside villages easily bridged by direct fast trains.',
    sourceReferences: ['Atout France & ENIT Italia Official Tourism'],
    stays: [
      {
        name: 'Saint-Germain / Montmartre (Paris) & Trastevere / Sorrento Inns',
        tier: 'Walkable Historic Boutique',
        area: 'Left Bank Paris, Oltrarno Florence & Sorrento Coast',
        whyStay: 'Shuttered apartment blocks steps away from artisan bakeries, cobbled bridges, and sea piers.',
        image: MEDIA.paris,
      },
    ],
    dining: [
      {
        name: 'Parisian Boulangeries, Roman Trattorias & Amalfi Lemon Terraces',
        category: 'Classical European Bakeries & Mediterranean Fare',
        area: 'Le Marais, Trastevere & Positano Cliffs',
        signatureDish: 'Wood-Fired Margherita, Fresh Gelato, Butter Croissants & Sorrento Lemon Delights',
        description:
          'Daily fresh seasonal market ingredients across charming sidewalk tables.',
        image: MEDIA.italy,
      },
    ],
    practicalTips: [
      'Reserve Louvre, Colosseum, Vatican Museums, and Eiffel summit slots 4–8 weeks ahead on official attraction portals.',
    ],
  },
  'greece-spain': {
    whyVisit:
      'Blends Mediterranean brilliance—Cycladic whitewashed caldera alleys overlooking Aegean sunsets in Santorini with Antoni Gaudí’s fluid stone architecture in Barcelona.',
    sourceReferences: ['Visit Greece (visitgreece.gr) & Spain Info'],
    stays: [
      {
        name: 'Oia / Fira Cliffside Cave Suites & Eixample Modernist Boutiques',
        tier: 'Caldera Suites & City Modernism',
        area: 'North Santorini & Central Barcelona',
        whyStay: 'Sun-bleached vaulted stone terraces looking cleanly over cobalt Mediterranean bays.',
        image: MEDIA.greece,
      },
    ],
    dining: [
      {
        name: 'Greek Island Tavernas & La Boqueria Tapas Counters',
        category: 'Aegean Vegetarian Plates & Catalan Markets',
        area: 'Fira, Ammoudi Bay & Las Ramblas',
        signatureDish: 'Greek Horiatiki Salad, Spanakopita, Vegetable Paella & Fresh Churros',
        description:
          'Bright olive-oil Mediterranean vegetables, oregano-dusted cheeses, and bustling coastal stalls.',
        image: MEDIA.spain,
      },
    ],
    practicalTips: [
      'Pre-book Sagrada Família timed tower tickets and Santorini fast-ferry connections cleanly prior to peak summer months.',
    ],
  },
  'central-europe': {
    whyVisit:
      'Links Amsterdam’s 17th-century ring canals with Bavaria’s alpine castles, lakeside Hallstatt in Austria, and Prague’s fairytale medieval bridges.',
    sourceReferences: ['CzechTourism, Austria.info, Germany.travel & Holland.com'],
    stays: [
      {
        name: 'Jordaan Canal Houses (Amsterdam), Old Town Prague & Lake Hallstatt Inns',
        tier: 'Canal Heritage & Alpine Guesthouses',
        area: 'Prague 1, Jordaan & Salzkammergut Lakes',
        whyStay: 'Walkable historic cobblestone cores framed by church spires and serene mirror lakes.',
        image: MEDIA.czech,
      },
    ],
    dining: [
      {
        name: 'Viennese Coffee Houses, Amsterdam Pancake Rooms & Bavarian Gardens',
        category: 'Historic Cafés & Hearty Alpine Kitchens',
        area: 'Central Vienna, Old Town Square Prague & Munich',
        signatureDish: 'Warm Apple Strudel, Dutch Stroopwafels & Trdelník Cinnamon Pastries',
        description:
          'Cosy timber-vaulted coffee institutions ideal after crisp walking tours.',
        image: MEDIA.austria,
      },
    ],
    practicalTips: [
      'Intercity ICE and Railjet trains let you travel comfortably downtown-to-downtown without airport transfer delays.',
    ],
  },
  'united-kingdom': {
    whyVisit:
      'Walkable royal parks, world-class free national museums in Kensington, Tower Bridge river piers, and Edinburgh’s volcanic castle skyline anchored along the Royal Mile.',
    sourceReferences: ['VisitBritain Official (visitbritain.com)'],
    stays: [
      {
        name: 'Bloomsbury, Southwark & Edinburgh New Town Georgian Inns',
        tier: 'Georgian Townhouses & Riverside Comfort',
        area: 'Central London Zone 1 & Old Town Edinburgh',
        whyStay: 'Brick-lined garden squares connected straight into London Underground & rail stations.',
        image: MEDIA.uk,
      },
    ],
    dining: [
      {
        name: 'Borough Market, Dishoom & Historic London Tearooms',
        category: 'Global Food Halls & British Comfort',
        area: 'Southwark, Covent Garden & Shoreditch',
        signatureDish: 'Fresh Artisan Scones, Sourdough Market Bowls & Classic Afternoon Tea',
        description:
          'Unmatched variety spanning historic Indian-British Irani cafés and sprawling riverside markets.',
        image: MEDIA.uk,
      },
    ],
    practicalTips: [
      'Tap any contactless credit/debit card directly on London Tube gates for automatic daily fare capping without extra ticket queues.',
    ],
  },
  dubai: {
    whyVisit:
      'A sleek 3.5–4.5 hour flight from India linking historic Al Fahidi coral wind-towers and Creek abras with Lahbab red-dune safaris and Burj Khalifa waterfront fountains.',
    sourceReferences: ['Visit Dubai Official (visitdubai.com)'],
    stays: [
      {
        name: 'Al Seef Heritage Rooms, Downtown & Dubai Marina Stays',
        tier: 'Creek Heritage & Waterfront Comfort',
        area: 'Al Fahidi Creek, Downtown & Marina',
        whyStay: 'Steps from golden wooden abra ferries or illuminated waterfront promenades.',
        image: MEDIA.dubai,
      },
    ],
    dining: [
      {
        name: 'Arabian Tea House (Al Fahidi), Marina Dhows & Indian Kitchens',
        category: 'Emirati Courtyards & Global Dining',
        area: 'Al Fahidi Historical District & Karama',
        signatureDish: 'Luqaimat sweet dumplings, Mezze platters & Arabic Cardamom Coffee',
        description:
          'Shaded white-rattan heritage courtyards paired with extraordinary vegetarian & Indian culinary access.',
        image: MEDIA.dubai,
      },
    ],
    shopping: [
      {
        name: 'Gold & Spice Souks (Deira) & Dubai Mall Waterfront',
        area: 'Dubai Creek & Downtown',
        craft: 'Whole Iranian saffron, Frankincense resins, Medjool stuffed dates & contemporary boutiques',
        image: MEDIA.dubai,
      },
    ],
    practicalTips: [
      'Dubai Metro Red Line runs smoothly from DXB Airport straight down Sheikh Zayed Road to Downtown and Dubai Marina.',
    ],
  },
  'singapore-malaysia': {
    whyVisit:
      'Effortless twin-country Southeast Asia circuit blending Singapore’s Gardens by the Bay and Sentosa coves with Kuala Lumpur skyscrapers, Batu Caves, and cool Genting hills.',
    sourceReferences: ['Visit Singapore (visitsingapore.com) & Tourism Malaysia'],
    stays: [
      {
        name: 'Marina Bay / Bugis Boutique Hotels & KLCC Avenue Inns',
        tier: 'Skyline Waterfront & Central City Stays',
        area: 'Bugis / Clarke Quay (Singapore) & Bukit Bintang (KL)',
        whyStay: 'Connected straight to shaded MRT rail stations and vibrant cultural districts.',
        image: MEDIA.singapore,
      },
    ],
    dining: [
      {
        name: 'Tekka Centre, Lau Pa Sat & Jalan Alor Night Stalls',
        category: 'Heritage Hawker Centres & South Asian Comfort',
        area: 'Little India, Marina & Bukit Bintang',
        signatureDish: 'Kaya Toast with Soft Eggs, Nasi Lemak, Teh Tarik & Fresh Indian Thalis',
        description:
          'UNESCO-celebrated hawker centre variety serving sparkling clean street food all evening.',
        image: MEDIA.malaysia,
      },
    ],
    practicalTips: [
      'Complete digital SG Arrival Card and MDAC Malaysia arrival declarations free online 3 days before departure.',
    ],
  },
  vietnam: {
    whyVisit:
      'Emerald limestone sea stacks tower across Ha Long Bay alongside Hanoi’s lakeside quarters, Ninh Binh sampan river caves, and lantern-draped streets of Hoi An.',
    sourceReferences: ['Vietnam National Authority of Tourism'],
    stays: [
      {
        name: 'Hanoi Old Quarter Boutiques, Ha Long Bay Boats & Hoi An Garden Villas',
        tier: 'Bay Cruise Cabins & Riverside Heritage',
        area: 'Hoan Kiem (Hanoi) & Thu Bon River (Hoi An)',
        whyStay: 'Overnight cabin balconies facing misty limestone islands and tranquil riverside paddy lanes.',
        image: MEDIA.vietnam,
      },
    ],
    dining: [
      {
        name: 'Hanoi Egg Coffee Houses & Hoi An Riverside Kitchens',
        category: 'Vietnamese Herbs & Artisan Coffee',
        area: 'Old Quarter & Hoi An Ancient Town',
        signatureDish: 'Egg Coffee (Cà Phê Trứng), Crispy Banh Xeo pancakes & Fresh Spring Rolls',
        description:
          'Light, herb-rich street recipes easily adapted cleanly with vegetarian-friendly broths.',
        image: MEDIA.vietnam,
      },
    ],
    practicalTips: [
      'Hoi An’s Ancient Town shines brightest around full-moon lantern nights and calm early weekday mornings.',
    ],
  },
  bali: {
    whyVisit:
      'Sacred volcanic springs, emerald stepped Tegallalang paddies around Ubud, soaring Nusa Penida limestone arches, and dramatic sunset cliff shrines at Uluwatu.',
    sourceReferences: ['Indonesia Travel — Wonderful Indonesia (Bali)'],
    stays: [
      {
        name: 'Ubud Rainforest Retreat Villas & Jimbaran / Seminyak Resorts',
        tier: 'Valley Bamboo Villas & Coastal Sanctuaries',
        area: 'Sayan Ridge (Ubud) & Southern Coast',
        whyStay: 'Infinity balconies overhanging deep tropical Ayung river gorges and palm valleys.',
        image: MEDIA.bali,
      },
    ],
    dining: [
      {
        name: 'Ubud Garden Cafés & Jimbaran Beach Grills',
        category: 'Organic Island Harvest & Coastal Dining',
        area: 'Monkey Forest Road & Jimbaran Bay',
        signatureDish: 'Balinese Vegetable Gado-Gado, Smoothie Bowls & Fresh Coconut Grills',
        description:
          'Abundant plant-forward wellness kitchens beside candlelit ocean sand dining.',
        image: MEDIA.bali,
      },
    ],
    practicalTips: [
      'Respect temple dress etiquette—carry or borrow a sarong and waist sash cleanly at every shrine entrance.',
    ],
  },
  thailand: {
    whyVisit:
      'Pairs Bangkok’s shimmering river temples and floating fruit markets with southern Krabi’s soaring karst sea pillars and emerald Andaman lagoons.',
    sourceReferences: ['Tourism Authority of Thailand (tourismthailand.org)'],
    stays: [
      {
        name: 'Chao Phraya Riverfront Inns & Ao Nang / Railay Beach Resorts',
        tier: 'Riverside City & Andaman Cliff Cove Stays',
        area: 'Riverside Bangkok & Ao Nang / Railay',
        whyStay: 'Quick longtail boat hops directly off sandy coves surrounded by jungle cliffs.',
        image: MEDIA.thailand,
      },
    ],
    dining: [
      {
        name: 'Chatuchak & Ao Nang Night Markets + Bangkok Vegetarian Kitchens',
        category: 'Thai Street Wok & Riverside Classics',
        area: 'Old City Bangkok & Ao Nang Promenade',
        signatureDish: 'Pad Thai Tamarind Noodles, Mango Sticky Rice & Tom Kha Coconut Soup',
        description:
          'Sweet-sour aromatic lemongrass and galangal flavours freshly wok-cooked to order.',
        image: MEDIA.thailand,
      },
    ],
    practicalTips: [
      'Ask clearly for “Jay / Mung Sa Wi Rat” (pure vegetarian without fish sauce or shrimp paste) when ordering street dishes.',
    ],
  },
}

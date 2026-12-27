import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { EditorialImage } from '../../components'
import { FALLBACK_BY_REGION, MEDIA } from '../../data/mediaAssets'
import { useGsapContext, usePreferences } from '../../hooks'
import { getDestinationBySlug, matchPackagesForDestination } from '../../services/discoveryService'
import { fetchPackagesWithAvailability } from '../../services/packageService'
import './DestinationsShowcase.css'

const INDIA_PLATES = [
  {
    id: 'kashmir',
    name: 'Kashmir',
    epithet: 'Water, carved walnut & first light',
    description:
      'Sunrise shikara glides on Dal Lake, Pahalgam valleys, Gulmarg meadows & Sonamarg.',
    season: 'Mar – Oct',
    image: MEDIA.kashmir,
    fallbackImage: FALLBACK_BY_REGION.kashmir,
    alt: 'Wooden shikara on mirror-calm Dal Lake in Kashmir with snow peaks',
    ratio: 'landscape',
  },
  {
    id: 'rajasthan',
    name: 'Rajasthan',
    epithet: 'Gold hour in the Thar & lake palaces',
    description:
      'Udaipur lakeside havelis, Jaipur pink-stone courtyards, Jodhpur forts & Jaisalmer dunes.',
    season: 'Oct – Mar',
    image: MEDIA.rajasthan,
    fallbackImage: FALLBACK_BY_REGION.desert,
    alt: 'Indian travelers walking along golden Thar Desert dunes overlooking Jaisalmer Fort',
    ratio: 'portrait',
  },
  {
    id: 'hyderabad',
    name: 'Hyderabad',
    epithet: 'Qutb Shahi arches, pearl bazaars & Deccan kitchens',
    description:
      'Charminar Old City walkways, Golconda hilltop ramparts, Chowmahalla courtyards & Irani chai.',
    season: 'Oct – Mar',
    image: MEDIA.hyderabadCharminar,
    fallbackImage: FALLBACK_BY_REGION.heritage,
    alt: 'Arched minarets of historic Charminar in Hyderabad',
    ratio: 'portrait',
  },
  {
    id: 'kerala',
    name: 'Kerala',
    epithet: 'Slow water & misty tea ridges',
    description:
      'Private timber kettuvallam cruises in Alleppey paired with Munnar planter bungalows & Wayanad.',
    season: 'Sep – Mar',
    image: MEDIA.kerala,
    fallbackImage: FALLBACK_BY_REGION.kerala,
    alt: 'Traditional kettuvallam houseboat gliding along Kerala backwaters',
    ratio: 'portrait',
  },
  {
    id: 'meghalaya',
    name: 'Meghalaya',
    epithet: 'Living root bridges & clear rivers',
    description:
      'Shillong pine hills, Cherrapunji canyons, Nongriat root bridges, and Dawki crystal waters.',
    season: 'Oct – May',
    image: MEDIA.meghalaya,
    fallbackImage: FALLBACK_BY_REGION.northeast,
    alt: 'Moss-draped living root bridge over an emerald stream in Meghalaya',
    ratio: 'portrait',
  },
  {
    id: 'ladakh',
    name: 'Ladakh',
    epithet: 'The high, quiet Indus road',
    description:
      'Cliffside monasteries, Nubra sand dunes, Turtuk orchards, and sapphire Pangong Tso.',
    season: 'May – Sep',
    image: MEDIA.ladakh,
    fallbackImage: FALLBACK_BY_REGION.mountains,
    alt: 'Whitewashed monastery above the Indus valley in Ladakh',
    ratio: 'landscape',
  },
  {
    id: 'andaman',
    name: 'Andaman',
    epithet: 'Emerald coral lagoons & ivory coves',
    description:
      'Havelock’s Radhanagar sands, Neil Island coral bridges, and calm Andaman Sea ferries.',
    season: 'Oct – May',
    image: MEDIA.andaman,
    fallbackImage: FALLBACK_BY_REGION.beach,
    alt: 'Turquoise lagoon and ivory beach on Havelock Island, Andaman',
    ratio: 'landscape',
  },
]

const INTERNATIONAL_PLATES = [
  {
    id: 'japan',
    name: 'Japan',
    epithet: 'Wooden tea alleys & Shinkansen horizons',
    description:
      'Tokyo cedar shrines, Hakone Fuji lake views, Kyoto machiya quarters, and Nara deer parks.',
    season: 'Mar – Nov',
    image: MEDIA.kyoto,
    fallbackImage: FALLBACK_BY_REGION.international,
    alt: 'Indian couple strolling along a sunlit Kyoto machiya street',
    ratio: 'landscape',
  },
  {
    id: 'switzerland',
    name: 'Switzerland',
    epithet: 'Alpine rail passes & glacial peaks',
    description:
      'Lucerne timber bridges, Interlaken valley lakes, Jungfraujoch crest & Matterhorn Zermatt.',
    season: 'May – Oct',
    image: MEDIA.switzerland,
    fallbackImage: FALLBACK_BY_REGION.international,
    alt: 'Matterhorn alpine peak rising behind timber village in Zermatt, Switzerland',
    ratio: 'portrait',
  },
  {
    id: 'france-italy',
    name: 'France & Italy',
    epithet: 'Riverfront ateliers & cliffside coastlines',
    description:
      'Parisian Louvre boulevards linked with Rome ruins, Florence stone bridges & Amalfi coast.',
    season: 'Apr – Oct',
    image: MEDIA.italy,
    fallbackImage: FALLBACK_BY_REGION.international,
    alt: 'Pastel cliffside homes overlooking sunlit Tyrrhenian Sea in Positano, Italy',
    ratio: 'portrait',
  },
  {
    id: 'dubai',
    name: 'Dubai & Abu Dhabi',
    epithet: 'Red desert dunes & creek skylights',
    description:
      'Al Fahidi wind-tower lanes, Dubai Marina twilight dhows, Burj views & Sheikh Zayed Mosque.',
    season: 'Oct – Apr',
    image: MEDIA.dubai,
    fallbackImage: FALLBACK_BY_REGION.international,
    alt: 'Sunset reflections across Dubai Marina skyline',
    ratio: 'landscape',
  },
  {
    id: 'bali',
    name: 'Bali, Indonesia',
    epithet: 'Emerald rice terraces & volcanic calderas',
    description:
      'Ubud rainforest retreats, Tegallalang steps, sacred spring shrines & Nusa Penida sea cliffs.',
    season: 'Apr – Oct',
    image: MEDIA.bali,
    fallbackImage: FALLBACK_BY_REGION.beach,
    alt: 'Terraced emerald rice paddies in Tegallalang, Ubud, Bali',
    ratio: 'portrait',
  },
  {
    id: 'vietnam',
    name: 'Vietnam',
    epithet: 'Karst limestone bays & lantern towns',
    description:
      'Hanoi Old Quarter lakes, overnight Ha Long Bay balconies & riverside Hoi An heritage.',
    season: 'Oct – Apr',
    image: MEDIA.vietnam,
    fallbackImage: FALLBACK_BY_REGION.international,
    alt: 'Traditional cruise boats gliding past limestone karsts in Ha Long Bay, Vietnam',
    ratio: 'landscape',
  },
  {
    id: 'singapore-malaysia',
    name: 'Singapore & Malaysia',
    epithet: 'Conservatory domes & Twin Tower skylines',
    description:
      'Marina Bay gardens, Sentosa cableways, Batu Caves sanctuary & Kuala Lumpur evening avenues.',
    season: 'Nov – Jun',
    image: MEDIA.singapore,
    fallbackImage: FALLBACK_BY_REGION.international,
    alt: 'Marina Bay waterfront skyline viewed from Gardens by the Bay, Singapore',
    ratio: 'landscape',
  },
]

/**
 * Horizontal scroll-driven destination showcase on desktop, clean responsive gallery on mobile.
 * Strictly separates India vs International guides and displays live package prices only when matched on W2 API.
 */
export function DestinationsShowcase() {
  const sectionRef = useRef(null)
  const pinRef = useRef(null)
  const trackRef = useRef(null)
  const { formatPrice } = usePreferences()
  const [regionTab, setRegionTab] = useState('india')
  const [livePackages, setLivePackages] = useState([])

  useEffect(() => {
    let active = true
    fetchPackagesWithAvailability().then(({ items }) => {
      if (active) setLivePackages(items)
    })
    return () => {
      active = false
    }
  }, [])

  const visiblePlates = useMemo(() => {
    const raw = regionTab === 'international' ? INTERNATIONAL_PLATES : INDIA_PLATES
    return raw.map((plate) => {
      const destObj = getDestinationBySlug(plate.id)
      const matched = destObj ? matchPackagesForDestination(destObj, livePackages) : []
      const lowestPkg =
        matched.length > 0
          ? [...matched].sort((a, b) => Number(a.price) - Number(b.price))[0]
          : null
      return {
        ...plate,
        to: `/destinations/${plate.id}`,
        matchedPkg: lowestPkg,
      }
    })
  }, [regionTab, livePackages])

  useGsapContext((_, { gsap }) => {
    const mm = gsap.matchMedia()

    mm.add('(min-width: 960px) and (prefers-reduced-motion: no-preference)', () => {
      const track = trackRef.current
      const pinEl = pinRef.current
      if (!track || !pinEl) return

      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 48)

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: pinEl,
          start: 'top top',
          end: () => `+=${getScrollAmount()}`,
          scrub: 0.75,
          invalidateOnRefresh: true,
        },
      })

      gsap.to('.tt-destinations__progress-fill', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${getScrollAmount()}`,
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
      })
    })
  }, sectionRef)

  return (
    <section
      ref={sectionRef}
      id="destinations"
      className="tt-destinations"
      aria-labelledby="destinations-heading"
    >
      <div ref={pinRef} className="tt-destinations__pin">
        <div ref={trackRef} className="tt-destinations__track">
          {/* Editorial Intro Column */}
          <div className="tt-destinations__intro">
            <span className="tt-eyebrow-label tt-destinations__kicker">
              {regionTab === 'india' ? 'Curated Indian Horizons' : 'Global Collections'}
            </span>
            <h2 id="destinations-heading" className="tt-destinations__heading">
              {regionTab === 'india' ? (
                <>
                  Across India,
                  <br />
                  in <em>unhurried</em>
                  <br />
                  chapter form.
                </>
              ) : (
                <>
                  Global horizons,
                  <br />
                  <em>planned</em>
                  <br />
                  from India.
                </>
              )}
            </h2>

            <div className="tt-destinations__region-switch" role="tablist" aria-label="Choose India or International collection">
              <button
                type="button"
                role="tab"
                aria-selected={regionTab === 'india'}
                onClick={() => setRegionTab('india')}
                className={`tt-destinations__region-btn ${regionTab === 'india' ? 'is-active' : ''}`}
              >
                Explore India
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={regionTab === 'international'}
                onClick={() => setRegionTab('international')}
                className={`tt-destinations__region-btn ${regionTab === 'international' ? 'is-active' : ''}`}
              >
                International
              </button>
            </div>

            <p className="tt-destinations__lead">
              {regionTab === 'india'
                ? 'Explore signature Indian regions spanning North India, Rajasthan, Hyderabad, Kerala, North-East hills, and the Islands.'
                : 'Handpicked international regions explored cleanly with seasonal insights and direct itinerary options.'}
            </p>
            <div className="tt-destinations__actions">
              <Link to={`/destinations?region=${regionTab}`} className="tt-btn tt-btn--primary">
                <span>
                  {regionTab === 'india' ? 'Explore All 40 India Guides' : 'International Guides'}
                </span>
                <ArrowRight size={15} strokeWidth={1.85} aria-hidden="true" />
              </Link>
              <Link to={`/packages?region=${regionTab}`} className="tt-btn tt-btn--outline">
                <span>{regionTab === 'india' ? 'Explore India Packages' : 'International Packages'}</span>
              </Link>
            </div>
          </div>

          {/* Destination Editorial Plates */}
          {visiblePlates.map((item, idx) => (
            <article key={item.id} className="tt-destinations__card">
              <Link
                to={item.to}
                className={`tt-destinations__media ${
                  item.ratio === 'portrait'
                    ? 'tt-destinations__media--portrait'
                    : 'tt-destinations__media--landscape'
                }`}
              >
                <EditorialImage
                  src={item.image}
                  fallbackSrc={item.fallbackImage}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="tt-destinations__img"
                />
              </Link>

              <div className="tt-destinations__body">
                <div className="tt-destinations__meta-row">
                  <span className="tt-destinations__index">
                    {String(idx + 1).padStart(2, '0')} · {regionTab === 'india' ? 'India' : 'International'}
                  </span>
                  {item.matchedPkg ? (
                    <span className="tt-destinations__price">
                      From {formatPrice(item.matchedPkg.price)}
                    </span>
                  ) : (
                    <span className="tt-destinations__season">Destination Guide</span>
                  )}
                </div>

                <h3 className="tt-destinations__name">{item.name}</h3>
                <p className="tt-destinations__epithet">{item.epithet}</p>
                <p className="tt-destinations__desc">{item.description}</p>

                <div className="tt-destinations__card-footer">
                  <span className="tt-destinations__season">Best: {item.season}</span>
                  <Link to={item.to} className="tt-destinations__explore">
                    <span>Explore Guide</span>
                    <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="tt-destinations__progress" aria-hidden="true">
          <div className="tt-destinations__progress-fill" />
        </div>
      </div>
    </section>
  )
}

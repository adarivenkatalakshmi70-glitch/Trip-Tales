import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { EditorialImage } from '../../components'
import { FALLBACK_BY_REGION, MEDIA } from '../../data/mediaAssets'
import { useGsapContext } from '../../hooks'
import './DestinationsShowcase.css'

const REGION_PLATES = [
  {
    id: 'Rajasthan',
    name: 'Rajasthan',
    epithet: 'Gold hour in the Thar & lake palaces',
    description:
      'Udaipur lakeside havelis, Jaipur pink-stone courtyards, and starlit nights in Jaisalmer.',
    season: 'Oct – Mar',
    price: 'From ₹38,500',
    image: MEDIA.rajasthan,
    fallbackImage: FALLBACK_BY_REGION.india,
    alt: 'Indian travelers walking along golden Thar Desert dunes overlooking Jaisalmer Fort',
    ratio: 'portrait',
  },
  {
    id: 'Kashmir',
    name: 'Kashmir',
    epithet: 'Water, carved walnut & first light',
    description:
      'Sunrise shikara glides on Dal Lake, Pahalgam valleys, Gulmarg meadows & Sonamarg.',
    season: 'Mar – Oct',
    price: 'From ₹42,500',
    image: MEDIA.kashmir,
    fallbackImage: FALLBACK_BY_REGION.mountains,
    alt: 'Wooden shikara on mirror-calm Dal Lake in Kashmir with snow peaks',
    ratio: 'landscape',
  },
  {
    id: 'Meghalaya',
    name: 'Meghalaya',
    epithet: 'Living root bridges & clear rivers',
    description:
      'Shillong pine hills, Cherrapunji canyons, Nongriat root bridges, and Dawki crystal waters.',
    season: 'Oct – May',
    price: 'From ₹34,900',
    image: MEDIA.meghalaya,
    fallbackImage: FALLBACK_BY_REGION.india,
    alt: 'Moss-draped living root bridge over an emerald stream in Meghalaya',
    ratio: 'portrait',
  },
  {
    id: 'Ladakh',
    name: 'Ladakh',
    epithet: 'The high, quiet Indus road',
    description:
      'Cliffside monasteries, Nubra sand dunes, Turtuk orchards, and Pangong Tso.',
    season: 'May – Sep',
    price: 'From ₹48,500',
    image: MEDIA.ladakh,
    fallbackImage: FALLBACK_BY_REGION.mountains,
    alt: 'Whitewashed monastery above the Indus valley in Ladakh',
    ratio: 'landscape',
  },
  {
    id: 'Kerala',
    name: 'Kerala',
    epithet: 'Slow water & misty tea ridges',
    description:
      'Private timber kettuvallam cruises in Alleppey paired with Munnar planter bungalows.',
    season: 'Sep – Mar',
    price: 'From ₹24,500',
    image: MEDIA.kerala,
    fallbackImage: FALLBACK_BY_REGION.india,
    alt: 'Traditional kettuvallam houseboat gliding along Kerala backwaters',
    ratio: 'portrait',
  },
  {
    id: 'Sikkim',
    name: 'Sikkim & Darjeeling',
    epithet: 'Kanchenjunga dawn & first-flush estates',
    description:
      'Gangtok monasteries, glacial Tsomgo Lake, Pelling ridges & Darjeeling tea trails.',
    season: 'Mar – Dec',
    price: 'From ₹37,400',
    image: MEDIA.sikkim,
    fallbackImage: FALLBACK_BY_REGION.mountains,
    alt: 'Prayer flags and terraced tea slopes overlooking Kanchenjunga peaks',
    ratio: 'landscape',
  },
  {
    id: 'Andaman',
    to: '/packages?destination=Andaman',
    name: 'Andaman Islands',
    epithet: 'Emerald coral lagoons & ivory coves',
    description:
      'Havelock’s Radhanagar sands, Neil Island coral bridges, and calm Andaman Sea ferries.',
    season: 'Oct – May',
    price: 'From ₹43,200',
    image: MEDIA.andaman,
    fallbackImage: FALLBACK_BY_REGION.beach,
    alt: 'Turquoise lagoon and ivory beach on Havelock Island, Andaman',
    ratio: 'landscape',
  },
  {
    id: 'international',
    to: '/packages?region=international',
    name: 'Europe & Japan',
    epithet: 'Curated global horizons from India',
    description:
      'Swiss Alps panoramic rail, France, Italy, Greece, UK, Dubai, Bali, Singapore & Japan.',
    season: 'Year-round',
    price: 'From ₹61,800',
    image: MEDIA.kyoto,
    fallbackImage: FALLBACK_BY_REGION.international,
    alt: 'Indian couple strolling along a sunlit Kyoto machiya street',
    ratio: 'landscape',
  },
]

/**
 * Horizontal scroll-driven destination showcase on desktop, clean responsive gallery on mobile.
 */
export function DestinationsShowcase() {
  const sectionRef = useRef(null)
  const pinRef = useRef(null)
  const trackRef = useRef(null)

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
              Curated Regions
            </span>
            <h2 id="destinations-heading" className="tt-destinations__heading">
              India, and beyond,
              <br />
              in <em>eight ways</em>
              <br />
              of seeing.
            </h2>
            <p className="tt-destinations__lead">
              Every landscape asks for its own tempo — from Himalayan passes, northeast
              bridges, and island lagoons to Southeast Asia, Japan, and Europe.
            </p>
            <Link to="/packages" className="tt-btn tt-btn--primary">
              <span>Browse All Packages</span>
              <ArrowRight size={15} strokeWidth={1.85} aria-hidden="true" />
            </Link>
          </div>

          {/* Destination Editorial Plates */}
          {REGION_PLATES.map((item, idx) => {
            const targetUrl = item.to || `/packages?destination=${encodeURIComponent(item.id)}`
            return (
              <article key={item.id} className="tt-destinations__card">
                <Link
                  to={targetUrl}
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
                      {String(idx + 1).padStart(2, '0')} /{' '}
                      {String(REGION_PLATES.length).padStart(2, '0')}
                    </span>
                    <span className="tt-destinations__price">{item.price}</span>
                  </div>

                  <h3 className="tt-destinations__name">{item.name}</h3>
                  <p className="tt-destinations__epithet">{item.epithet}</p>
                  <p className="tt-destinations__desc">{item.description}</p>

                  <div className="tt-destinations__card-footer">
                    <span className="tt-destinations__season">Best: {item.season}</span>
                    <Link
                      to={targetUrl}
                      className="tt-destinations__explore"
                    >
                      <span>Explore</span>
                      <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        <div className="tt-destinations__progress" aria-hidden="true">
          <div className="tt-destinations__progress-fill" />
        </div>
      </div>
    </section>
  )
}

import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import destMeghalayaImg from '../../assets/dest-meghalaya.jpg'
import destKashmirImg from '../../assets/dest-kashmir.jpg'
import heroMunnarImg from '../../assets/hero-munnar-layer.jpg'
import destKeralaImg from '../../assets/dest-kerala.jpg'
import { useGsapContext, usePreferences } from '../../hooks'
import './EditorialNarrative.css'

const MANIFESTO_LINES = [
  { words: ['Some', 'journeys'], italic: false },
  { words: ['change', 'the', 'way'], italic: true },
  { words: ['you', 'see', 'the', 'world.'], italic: false },
]

/**
 * Seamless editorial narrative with GSAP ScrollTrigger word reveal and asymmetric travel plates.
 */
export function EditorialNarrative() {
  const sectionRef = useRef(null)
  const { formatPrice } = usePreferences()

  useGsapContext((_, { gsap }) => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        '.tt-narrative__word',
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: '.tt-narrative__manifesto',
            start: 'top 82%',
            end: 'bottom 45%',
            scrub: 0.6,
          },
        },
      )

      gsap.utils.toArray('.tt-narrative__plate-frame').forEach((frame) => {
        gsap.fromTo(
          frame,
          { clipPath: 'inset(18% 0% 0% 0%)', opacity: 0.2 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: frame,
              start: 'top 84%',
              once: true,
            },
          },
        )
      })

      gsap.utils.toArray('.tt-narrative__plate-img').forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.1, yPercent: -4 },
          {
            scale: 1.02,
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: img,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          },
        )
      })
    })
  }, sectionRef)

  return (
    <section
      ref={sectionRef}
      id="editorial-narrative"
      className="tt-narrative"
      aria-labelledby="narrative-heading"
    >
      <div className="tt-container">
        <div className="tt-narrative__header">
          <span className="tt-eyebrow-label tt-narrative__kicker">
            Our Philosophy
          </span>
          <span className="tt-eyebrow-label tt-narrative__origin">
            Crafted in India · Slow Travel
          </span>
        </div>

        <h2 id="narrative-heading" className="tt-narrative__manifesto">
          <span className="tt-sr-only">
            Some journeys change the way you see the world.
          </span>
          {MANIFESTO_LINES.map((line) => (
            <span
              key={line.words.join('-')}
              aria-hidden="true"
              className={`tt-narrative__line ${line.italic ? 'is-accent' : ''}`}
            >
              {line.words.map((word, idx) => (
                <span key={`${word}-${idx}`} className="tt-narrative__word">
                  {word}
                </span>
              ))}
            </span>
          ))}
        </h2>

        {/* First Asymmetric Editorial Pair */}
        <div className="tt-narrative__grid">
          <figure className="tt-narrative__plate tt-narrative__plate--tall">
            <div className="tt-narrative__plate-frame tt-ratio-3-4">
              <img
                src={destMeghalayaImg}
                alt="Living root bridge spanning an emerald stream in Nongriat, Meghalaya"
                className="tt-narrative__plate-img"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="tt-narrative__caption">
              Nongriat, Meghalaya — Living root bridges
            </figcaption>
          </figure>

          <div className="tt-narrative__note tt-narrative__note--right">
            <span className="tt-narrative__roman">01</span>
            <h3>Bridges that are grown, not built</h3>
            <p>
              In the valleys below Sohra, Khasi families have guided the roots of rubber
              fig trees across mountain rivers for generations. You cross them the way
              they were made — slowly, and on foot.
            </p>
            <Link to="/packages/meghalaya-shillong-cherrapunji-dawki" className="tt-narrative__link">
              <span>Read Meghalaya itinerary</span>
              <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </div>

          <div className="tt-narrative__note tt-narrative__note--left">
            <span className="tt-narrative__roman">02</span>
            <h3>Water, carved walnut &amp; first light</h3>
            <p>
              At dawn on Dal Lake, lotus gardens wake before the city stirs. Drift in a
              quiet shikara over mirror-still water while snow ridges catch the earliest
              rose gold above Srinagar.
            </p>
            <Link to="/packages/kashmir-srinagar-pahalgam-gulmarg" className="tt-narrative__link">
              <span>Explore Kashmir stays</span>
              <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </div>

          <figure className="tt-narrative__plate tt-narrative__plate--wide">
            <div className="tt-narrative__plate-frame tt-ratio-16-10">
              <img
                src={destKashmirImg}
                alt="Carved wooden shikara gliding across Dal Lake in Srinagar at dawn"
                className="tt-narrative__plate-img"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="tt-narrative__caption">
              Srinagar, Kashmir — Dawn across Dal Lake
            </figcaption>
          </figure>
        </div>

        {/* Second Editorial Interlude */}
        <div className="tt-narrative__interlude">
          <div className="tt-narrative__interlude-text">
            <p className="tt-narrative__quote">
              We travel the way stories are told: <em>unhurried</em>, close to the
              ground, and in good company.
            </p>

            <div className="tt-narrative__mini-notes">
              <div>
                <h4>Tea ridges above the cloud line</h4>
                <p>
                  Stay in restored 1930s Munnar planter bungalows and walk misty shola
                  trails with local naturalists — from {formatPrice(22500)} per guest.
                </p>
              </div>
              <div>
                <h4>Slow water in Kerala</h4>
                <p>
                  Spend an unhurried afternoon aboard a private timber kettuvallam along
                  palm-fringed Alleppey canals with freshly cooked Malabar fare.
                </p>
              </div>
            </div>
          </div>

          <div className="tt-narrative__dual-plates">
            <figure className="tt-narrative__plate">
              <div className="tt-narrative__plate-frame tt-ratio-3-4">
                <img
                  src={heroMunnarImg}
                  alt="Indian family walking along sunlit tea plantation trails in Munnar"
                  className="tt-narrative__plate-img"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="tt-narrative__caption">
                Munnar, Kerala — Western Ghats morning trails
              </figcaption>
            </figure>

            <figure className="tt-narrative__plate tt-narrative__plate--offset">
              <div className="tt-narrative__plate-frame tt-ratio-3-4">
                <img
                  src={destKeralaImg}
                  alt="Traditional wooden kettuvallam boat on palm-lined Kerala backwaters"
                  className="tt-narrative__plate-img"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="tt-narrative__caption">
                Alleppey, Kerala — Timber kettuvallam canals
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}

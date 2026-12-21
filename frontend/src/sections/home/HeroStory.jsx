import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowDown, ArrowUpRight, Compass } from 'lucide-react'
import heroUdaipurImg from '../../assets/hero-udaipur.jpg'
import { DestinationSearchBar } from '../../components'
import { SPRING_PRESETS } from '../../components/motion/motionPresets'
import { useGsapContext, usePreferences, useScrollControls } from '../../hooks'
import './HeroStory.css'

/**
 * Full-screen sunlit storytelling opening for Trip Tales India.
 */
export function HeroStory() {
  const sectionRef = useRef(null)
  const { scrollTo } = useScrollControls()
  const { formatPrice } = usePreferences()

  useGsapContext((_, { gsap }) => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.fromTo(
        '.tt-story-hero__eyebrow',
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 },
      )
        .fromTo(
          '.tt-story-hero__line',
          { yPercent: 108, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.95, stagger: 0.1 },
          '-=0.45',
        )
        .fromTo(
          ['.tt-story-hero__lead', '.tt-story-hero__actions', '.tt-story-hero__search', '.tt-story-hero__bottom'],
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, stagger: 0.08 },
          '-=0.5',
        )

      gsap.fromTo(
        '.tt-story-hero__img',
        { scale: 1.09, yPercent: 0 },
        {
          scale: 1,
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.75,
          },
        },
      )
    })
  }, sectionRef)

  return (
    <section ref={sectionRef} className="tt-story-hero" aria-labelledby="hero-headline">
      <div className="tt-story-hero__media" aria-hidden="true">
        <img
          src={heroUdaipurImg}
          alt="Young Indian couple on a sunlit Udaipur jharokha terrace overlooking Lake Pichola"
          className="tt-story-hero__img"
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
        <div className="tt-story-hero__scrim" />
        <div className="tt-grain tt-story-hero__grain" />
      </div>

      <div className="tt-story-hero__content tt-container">
        <div className="tt-story-hero__main">
          <div className="tt-story-hero__eyebrow">
            <span className="tt-story-hero__badge">
              <Compass size={13} strokeWidth={1.9} aria-hidden="true" />
              <span>Trip Tales India</span>
            </span>
            <span className="tt-story-hero__submeta">
              Curated in Kolkata · Departures Pan-India
            </span>
          </div>

          <h1 id="hero-headline" className="tt-story-hero__title">
            <span className="tt-story-hero__mask">
              <span className="tt-story-hero__line">THE WORLD</span>
            </span>
            <span className="tt-story-hero__mask">
              <span className="tt-story-hero__line">
                IS <em>YOURS</em>
              </span>
            </span>
            <span className="tt-story-hero__mask">
              <span className="tt-story-hero__line">TO WANDER.</span>
            </span>
          </h1>

          <p className="tt-story-hero__lead">
            Unhurried journeys shaped across India’s palaces, cloud valleys, high Himalayan
            passes, and tranquil backwaters — alongside thoughtfully paced international escapes.
          </p>

          <div className="tt-story-hero__actions">
            <motion.div whileHover={{ scale: 1.02, y: -1 }} whileTap={{ scale: 0.98 }} transition={SPRING_PRESETS.snappy}>
              <Link to="/packages" className="tt-btn tt-btn--marigold">
                <span>Explore All Journeys</span>
                <ArrowUpRight size={16} strokeWidth={1.85} aria-hidden="true" />
              </Link>
            </motion.div>

            <motion.button
              type="button"
              className="tt-story-hero__ghost-btn"
              onClick={() => scrollTo('#journey-composer')}
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={SPRING_PRESETS.snappy}
            >
              <span>Compose Your Route</span>
            </motion.button>
          </div>

          <div className="tt-story-hero__search">
            <DestinationSearchBar
              variant="hero"
              showRegionToggle
              placeholder="Search Hyderabad, Kashmir, Coorg, Kolkata, Jaipur, or plan a custom spot…"
            />
          </div>
        </div>

        <div className="tt-story-hero__bottom">
          <div className="tt-story-hero__location">
            <span className="tt-story-hero__location-name">
              Udaipur, Rajasthan · Lake Pichola
            </span>
            <span className="tt-story-hero__location-meta">
              24.5854° N, 73.6835° E · Curated stays from {formatPrice(21800)}
            </span>
          </div>

          <button
            type="button"
            className="tt-story-hero__scroll"
            onClick={() => scrollTo('#editorial-narrative')}
            aria-label="Scroll to read the Trip Tales philosophy"
          >
            <span>Scroll to explore</span>
            <ArrowDown size={14} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}

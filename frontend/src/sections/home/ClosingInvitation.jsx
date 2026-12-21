import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import destHimachalImg from '../../assets/dest-himachal.jpg'
import { useGsapContext } from '../../hooks'
import './ClosingInvitation.css'

/**
 * Atmospheric closing editorial invitation linking directly to Packages & Bookings.
 */
export function ClosingInvitation() {
  const sectionRef = useRef(null)

  useGsapContext((_, { gsap }) => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        '.tt-closing__img',
        { scale: 1.16, yPercent: -6 },
        {
          scale: 1,
          yPercent: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 0.75,
          },
        },
      )
    })
  }, sectionRef)

  return (
    <section
      ref={sectionRef}
      className="tt-closing"
      aria-labelledby="closing-heading"
    >
      <div className="tt-closing__media" aria-hidden="true">
        <img
          src={destHimachalImg}
          alt="Heritage deodar timber mountain lodge overlooking Himachal Pradesh peaks"
          className="tt-closing__img"
          loading="lazy"
          decoding="async"
        />
        <div className="tt-closing__scrim" />
        <div className="tt-grain tt-closing__grain" />
      </div>

      <div className="tt-closing__content tt-container">
        <p className="tt-eyebrow-label tt-closing__kicker">
          Ready When You Are
        </p>

        <div className="tt-closing__bottom">
          <h2 id="closing-heading" className="tt-closing__title">
            Your next story
            <br />
            <em>starts here.</em>
          </h2>

          <div className="tt-closing__cta-col">
            <p className="tt-closing__copy">
              Explore curated packages across India and select global corridors — complete
              with transparent INR pricing, small-group comfort, and dedicated local hosts.
            </p>
            <div className="tt-closing__actions">
              <Link to="/packages" className="tt-btn tt-btn--marigold">
                <span>Browse All Packages</span>
                <ArrowRight size={15} strokeWidth={1.85} aria-hidden="true" />
              </Link>
              <Link to="/bookings" className="tt-closing__secondary">
                View My Bookings
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

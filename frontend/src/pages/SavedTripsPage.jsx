import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Bookmark, Clock, Compass, MapPin, Sparkles, Trash2 } from 'lucide-react'
import { EditorialImage, WishlistButton } from '../components'
import { useGsapContext, useWishlist } from '../hooks'
import { getAttractionBySlug, getDestinationBySlug } from '../services/discoveryService'
import './SavedTripsPage.css'

/**
 * Saved Destinations & Attractions Wishlist Page (/saved).
 */
export function SavedTripsPage() {
  const pageRef = useRef(null)
  const { destinationSlugs, attractionSlugs, totalCount, clearWishlist } = useWishlist()
  const [filterTab, setFilterTab] = useState('all')

  const savedDestinations = useMemo(
    () => destinationSlugs.map(getDestinationBySlug).filter(Boolean),
    [destinationSlugs],
  )

  const savedAttractions = useMemo(
    () => attractionSlugs.map(getAttractionBySlug).filter(Boolean),
    [attractionSlugs],
  )

  useGsapContext((_, { gsap }) => {
    const cards = pageRef.current?.querySelectorAll('.tt-saved-card')
    if (!cards || cards.length === 0) return

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        cards,
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.04,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        },
      )
    })
  }, pageRef)

  const showDestinations = filterTab === 'all' || filterTab === 'destinations'
  const showAttractions = filterTab === 'all' || filterTab === 'attractions'

  return (
    <div ref={pageRef} className="tt-page">
      <div className="tt-container">
        <header className="tt-page-header tt-saved-header">
          <div>
            <p className="tt-eyebrow-label tt-saved-kicker">Personal Field Notes &amp; Wishlist</p>
            <h1 className="tt-page-title">Saved Destinations &amp; Attractions</h1>
          </div>

          <div className="tt-saved-header-aside">
            <p className="tt-saved-lead">
              Keep your shortlisted regions, seasonal sights, and cultural experiences together while
              you plan your upcoming journey.
            </p>
            <div className="tt-saved-controls">
              <div className="tt-saved-tabs" role="tablist" aria-label="Filter saved items">
                <button
                  type="button"
                  role="tab"
                  aria-selected={filterTab === 'all'}
                  className={`tt-saved-tab ${filterTab === 'all' ? 'is-active' : ''}`}
                  onClick={() => setFilterTab('all')}
                >
                  All
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={filterTab === 'destinations'}
                  className={`tt-saved-tab ${filterTab === 'destinations' ? 'is-active' : ''}`}
                  onClick={() => setFilterTab('destinations')}
                >
                  Destinations
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={filterTab === 'attractions'}
                  className={`tt-saved-tab ${filterTab === 'attractions' ? 'is-active' : ''}`}
                  onClick={() => setFilterTab('attractions')}
                >
                  Attractions
                </button>
              </div>

              {totalCount > 0 && (
                <button
                  type="button"
                  onClick={clearWishlist}
                  className="tt-saved-clear-btn"
                  aria-label="Clear all saved places"
                >
                  <Trash2 size={14} strokeWidth={1.8} aria-hidden="true" />
                  <span>Clear All</span>
                </button>
              )}
            </div>
          </div>
        </header>

        {totalCount === 0 ? (
          <div className="tt-saved-empty">
            <span className="tt-saved-empty__icon" aria-hidden="true">
              <Bookmark size={28} strokeWidth={1.6} />
            </span>
            <h2>Your travel wishlist is currently empty</h2>
            <p>
              Tap Save on any Indian or international destination or landmark sight to shortlist
              ideas locally in this browser.
            </p>
            <div className="tt-saved-empty__actions">
              <Link to="/destinations" className="tt-btn tt-btn--primary">
                <Compass size={15} strokeWidth={1.85} aria-hidden="true" />
                <span>Explore Destination Atlas</span>
              </Link>
              <Link to="/destinations?view=attractions" className="tt-btn tt-btn--outline">
                <Sparkles size={15} strokeWidth={1.85} aria-hidden="true" />
                <span>Browse Signature Attractions</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="tt-saved-sections">
            {showDestinations && savedDestinations.length > 0 && (
              <section className="tt-saved-group" aria-labelledby="saved-dest-heading">
                <div className="tt-saved-group__head">
                  <h2 id="saved-dest-heading">Saved Destinations</h2>
                  <Link to="/destinations" className="tt-saved-group__link">
                    <span>Add more destinations</span>
                    <ArrowRight size={14} strokeWidth={1.85} aria-hidden="true" />
                  </Link>
                </div>

                <div className="tt-saved-grid">
                  {savedDestinations.map((dest) => (
                    <article key={dest.id} className="tt-saved-card">
                      <Link to={`/destinations/${dest.slug}`} className="tt-saved-card__media">
                        <EditorialImage
                          src={dest.heroImage}
                          fallbackSrc={dest.fallbackImage}
                          alt={`${dest.name}, ${dest.stateOrCountry}`}
                        />
                        <WishlistButton
                          type="destination"
                          slug={dest.slug}
                          label={dest.name}
                          variant="icon"
                          stopPropagation
                          className="tt-saved-card__wish"
                        />
                        <span className="tt-saved-card__badge">{dest.bestSeason}</span>
                      </Link>

                      <div className="tt-saved-card__body">
                        <p className="tt-saved-card__sub">
                          <MapPin size={13} strokeWidth={1.8} aria-hidden="true" />
                          <span>{dest.stateOrCountry}</span>
                        </p>
                        <h3>
                          <Link to={`/destinations/${dest.slug}`}>{dest.name}</Link>
                        </h3>
                        <p className="tt-saved-card__summary">{dest.summary}</p>
                        <div className="tt-saved-card__footer">
                          <Link
                            to={`/planner?destination=${dest.slug}`}
                            className="tt-saved-card__meta"
                          >
                            <Compass size={13} strokeWidth={1.8} aria-hidden="true" />
                            <span>Plan {dest.idealDuration.split(' ')[0]}+ Days</span>
                          </Link>
                          <Link to={`/destinations/${dest.slug}`} className="tt-saved-card__cta">
                            <span>Open Guide</span>
                            <ArrowRight size={14} strokeWidth={1.85} aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {showAttractions && savedAttractions.length > 0 && (
              <section className="tt-saved-group" aria-labelledby="saved-attr-heading">
                <div className="tt-saved-group__head">
                  <h2 id="saved-attr-heading">Saved Attractions</h2>
                  <Link to="/destinations?view=attractions" className="tt-saved-group__link">
                    <span>Add more attractions</span>
                    <ArrowRight size={14} strokeWidth={1.85} aria-hidden="true" />
                  </Link>
                </div>

                <div className="tt-saved-grid">
                  {savedAttractions.map((attr) => (
                    <article key={attr.id} className="tt-saved-card">
                      <Link to={`/attractions/${attr.slug}`} className="tt-saved-card__media">
                        <EditorialImage
                          src={attr.image}
                          fallbackSrc={attr.fallbackImage}
                          alt={`${attr.name} in ${attr.destinationName}`}
                        />
                        <WishlistButton
                          type="attraction"
                          slug={attr.slug}
                          label={attr.name}
                          variant="icon"
                          stopPropagation
                          className="tt-saved-card__wish"
                        />
                        <span className="tt-saved-card__badge">{attr.interest}</span>
                      </Link>

                      <div className="tt-saved-card__body">
                        <p className="tt-saved-card__sub">
                          <MapPin size={13} strokeWidth={1.8} aria-hidden="true" />
                          <Link to={`/destinations/${attr.destinationSlug}`}>
                            {attr.destinationName}
                          </Link>
                        </p>
                        <h3>
                          <Link to={`/attractions/${attr.slug}`}>{attr.name}</Link>
                        </h3>
                        <p className="tt-saved-card__summary">{attr.shortSummary}</p>
                        <div className="tt-saved-card__footer">
                          <span className="tt-saved-card__meta">
                            <Clock size={13} strokeWidth={1.8} aria-hidden="true" />
                            {attr.visitDuration}
                          </span>
                          <Link to={`/attractions/${attr.slug}`} className="tt-saved-card__cta">
                            <span>View Sight &amp; Reviews</span>
                            <ArrowRight size={14} strokeWidth={1.85} aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {((filterTab === 'destinations' && savedDestinations.length === 0) ||
              (filterTab === 'attractions' && savedAttractions.length === 0)) && (
              <div className="tt-saved-empty">
                <p>No saved {filterTab} yet in this category.</p>
                <button
                  type="button"
                  onClick={() => setFilterTab('all')}
                  className="tt-btn tt-btn--outline"
                >
                  Show All Saved Items
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

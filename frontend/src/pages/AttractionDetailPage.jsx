import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Info,
  MapPin,
  Maximize2,
  Sparkles,
  Sun,
  X,
} from 'lucide-react'
import { AttractionReviewsSection, EditorialImage, InteractiveRouteMap, WishlistButton } from '../components'
import { getAttractionCoordinates } from '../data/attractionCoordinates'
import { useGsapContext, usePreferences } from '../hooks'
import {
  getAttractionBySlug,
  getAttractions,
  getDestinationBySlug,
  getNearbyDestinations,
  matchPackagesForDestination,
} from '../services/discoveryService'
import { fetchPackagesWithAvailability } from '../services/packageService'
import './AttractionDetailPage.css'

/**
 * Individual Attraction Detail Page (/attractions/:slug).
 */
export function AttractionDetailPage() {
  const { slug } = useParams()
  return <AttractionDetailContent key={slug || 'none'} slug={slug} />
}

function AttractionDetailContent({ slug }) {
  const pageRef = useRef(null)
  const { formatPrice } = usePreferences()
  const [activePhotoIndex, setActivePhotoIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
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

  const attraction = useMemo(() => getAttractionBySlug(slug), [slug])
  const parentDestination = useMemo(
    () => (attraction ? getDestinationBySlug(attraction.destinationSlug) : null),
    [attraction],
  )

  const siblingAttractions = useMemo(() => {
    if (!attraction) return []
    return getAttractions({ destinationSlug: attraction.destinationSlug }).filter(
      (item) => item.slug !== attraction.slug,
    )
  }, [attraction])

  const nearbySiblingPlaces = useMemo(
    () => (parentDestination ? getNearbyDestinations(parentDestination, 3) : []),
    [parentDestination],
  )

  const linkedPackages = useMemo(
    () => matchPackagesForDestination(parentDestination, livePackages),
    [parentDestination, livePackages],
  )

  const attractionMapStops = useMemo(() => {
    if (!attraction) return []
    const primary = {
      id: attraction.id,
      markerNumber: 1,
      title: attraction.name,
      category: attraction.category,
      areaLabel: attraction.destinationName,
      visitDuration: attraction.visitDuration,
      image: attraction.image,
      fallbackImage: attraction.fallbackImage,
      coordinates: getAttractionCoordinates(attraction.slug, attraction.destinationSlug),
    }
    const nearbyStops = siblingAttractions.slice(0, 4).map((sib, idx) => ({
      id: sib.id,
      attractionSlug: sib.slug,
      markerNumber: idx + 2,
      title: sib.name,
      category: sib.category,
      areaLabel: sib.destinationName,
      visitDuration: sib.visitDuration,
      image: sib.image,
      fallbackImage: sib.fallbackImage,
      coordinates: getAttractionCoordinates(sib.slug, sib.destinationSlug),
    }))
    return [primary, ...nearbyStops]
  }, [attraction, siblingAttractions])

  const galleryPhotos = useMemo(() => {
    if (!attraction) return []
    if (attraction.gallery?.length) return attraction.gallery
    return [{ src: attraction.image, caption: attraction.name }]
  }, [attraction])

  useEffect(() => {
    if (!lightboxOpen || galleryPhotos.length === 0) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLightboxOpen(false)
      } else if (event.key === 'ArrowRight') {
        setActivePhotoIndex((i) => (i + 1) % galleryPhotos.length)
      } else if (event.key === 'ArrowLeft') {
        setActivePhotoIndex((i) => (i - 1 + galleryPhotos.length) % galleryPhotos.length)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxOpen, galleryPhotos.length])

  useGsapContext((_, { gsap }) => {
    const blocks = pageRef.current?.querySelectorAll('.tt-attr-reveal')
    if (!blocks || blocks.length === 0) return

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        blocks,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.48,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: pageRef.current,
            start: 'top 84%',
            once: true,
          },
        },
      )
    })
  }, pageRef)

  if (!attraction) {
    return (
      <div className="tt-page">
        <div className="tt-container">
          <div className="tt-attr-notfound">
            <h1>Attraction not found</h1>
            <p>The requested landmark guide could not be located in our atlas.</p>
            <Link to="/destinations?view=attractions" className="tt-btn tt-btn--primary">
              <span>Explore Attractions Atlas</span>
              <ArrowRight size={15} strokeWidth={1.85} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const activePhoto = galleryPhotos[activePhotoIndex] || galleryPhotos[0]

  return (
    <div ref={pageRef} className="tt-page tt-attr-detail">
      <div className="tt-container">
        <nav className="tt-attr-breadcrumb" aria-label="Breadcrumb">
          <Link to="/destinations" className="tt-attr-back">
            <ArrowLeft size={15} strokeWidth={1.85} aria-hidden="true" />
            <span>Destinations</span>
          </Link>
          <span aria-hidden="true">/</span>
          {parentDestination ? (
            <Link to={`/destinations/${parentDestination.slug}`} className="tt-attr-parent-link">
              {parentDestination.name}
            </Link>
          ) : (
            <span>{attraction.destinationName}</span>
          )}
          <span aria-hidden="true">/</span>
          <span aria-current="page">{attraction.name}</span>
        </nav>

        {/* Attraction Hero */}
        <header className="tt-attr-hero">
          <div className="tt-attr-hero__text">
            <div className="tt-attr-tags">
              <span className="tt-attr-tag">{attraction.category}</span>
              <Link
                to={`/destinations?view=attractions&interest=${encodeURIComponent(
                  attraction.interest,
                )}`}
                className="tt-attr-interest-link"
              >
                {attraction.interest}
              </Link>
            </div>

            <h1 className="tt-attr-title">{attraction.name}</h1>

            <div className="tt-attr-meta-strip">
              <span>
                <MapPin size={15} strokeWidth={1.8} aria-hidden="true" />
                {parentDestination ? (
                  <Link
                    to={`/destinations/${parentDestination.slug}`}
                    className="tt-attr-parent-link"
                  >
                    {parentDestination.name}, {parentDestination.stateOrCountry}
                  </Link>
                ) : (
                  attraction.destinationName
                )}
              </span>
              <span>
                <Clock size={15} strokeWidth={1.8} aria-hidden="true" />
                Visit window: {attraction.visitDuration}
              </span>
            </div>

            <p className="tt-attr-lead">{attraction.description}</p>

            <div className="tt-attr-hero__actions">
              <WishlistButton
                type="attraction"
                slug={attraction.slug}
                label={attraction.name}
                variant="pill"
              />
              <a href="#reviews" className="tt-btn tt-btn--outline">
                <span>Traveller Reviews</span>
              </a>
              {parentDestination && (
                <Link
                  to={`/destinations/${parentDestination.slug}`}
                  className="tt-btn tt-btn--outline"
                >
                  <Compass size={15} strokeWidth={1.85} aria-hidden="true" />
                  <span>Full {parentDestination.name} Guide</span>
                </Link>
              )}
              <Link to="/saved" className="tt-attr-saved-link">
                View Wishlist
              </Link>
            </div>
          </div>

          <div className="tt-attr-gallery">
            <button
              type="button"
              className="tt-attr-gallery__main"
              onClick={() => setLightboxOpen(true)}
              aria-label="Open enlarged attraction photograph"
            >
              <EditorialImage
                src={activePhoto.src}
                fallbackSrc={attraction.fallbackImage}
                alt={activePhoto.caption}
                loading="eager"
                fetchPriority="high"
              />
              <span className="tt-attr-gallery__zoom">
                <Maximize2 size={14} strokeWidth={1.85} aria-hidden="true" />
                <span>View Large</span>
              </span>
              <span className="tt-attr-gallery__caption">{activePhoto.caption}</span>
            </button>

            {galleryPhotos.length > 1 && (
              <div className="tt-attr-gallery__thumbs" role="tablist" aria-label="Attraction photos">
                {galleryPhotos.map((photo, idx) => (
                  <button
                    key={`${photo.caption}-${idx}`}
                    type="button"
                    role="tab"
                    aria-selected={idx === activePhotoIndex}
                    onClick={() => setActivePhotoIndex(idx)}
                    className={`tt-attr-thumb ${idx === activePhotoIndex ? 'is-active' : ''}`}
                  >
                    <EditorialImage
                      src={photo.src}
                      fallbackSrc={attraction.fallbackImage}
                      alt={photo.caption}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </header>

        {/* Highlights + Practical On-Ground Visitor Guidance */}
        <section className="tt-attr-panels" aria-label="Highlights and practical visitor guidance">
          <div className="tt-attr-panel tt-attr-reveal">
            <p className="tt-eyebrow-label tt-attr-panel__kicker">Why It Matters</p>
            <h2>Experience Highlights</h2>
            <ul className="tt-attr-highlights">
              {attraction.highlights.map((item) => (
                <li key={item}>
                  <Sparkles size={15} strokeWidth={1.8} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="tt-attr-panel tt-attr-panel--sky tt-attr-reveal">
            <p className="tt-eyebrow-label tt-attr-panel__kicker">Before You Arrive</p>
            <h2>Visitor Guidance</h2>

            <dl className="tt-attr-guidance-list">
              <div>
                <dt>
                  <Sun size={14} strokeWidth={1.8} aria-hidden="true" />
                  <span>Best Time of Day</span>
                </dt>
                <dd>{attraction.bestTimeOfDay}</dd>
              </div>
              <div>
                <dt>
                  <Clock size={14} strokeWidth={1.8} aria-hidden="true" />
                  <span>Suggested Duration</span>
                </dt>
                <dd>{attraction.visitDuration}</dd>
              </div>
              <div>
                <dt>
                  <Info size={14} strokeWidth={1.8} aria-hidden="true" />
                  <span>Access &amp; Practical Etiquette</span>
                </dt>
                <dd>{attraction.visitorGuidance}</dd>
              </div>
            </dl>
          </aside>
        </section>

        {/* Interactive Landmark Map */}
        {attractionMapStops.length > 0 && (
          <section className="tt-attr-section" aria-label={`Map around ${attraction.name}`}>
            <InteractiveRouteMap
              mode="discovery"
              destinationName={attraction.name}
              stops={attractionMapStops}
            />
          </section>
        )}

        {/* Traveller Reviews & Community Notes */}
        <AttractionReviewsSection
          attractionSlug={attraction.slug}
          attractionName={attraction.name}
          fallbackImage={attraction.fallbackImage}
        />

        {/* Nearby Sights in Same Destination */}
        {siblingAttractions.length > 0 && (
          <section className="tt-attr-section" aria-labelledby="sibling-sights-heading">
            <div className="tt-attr-section__head">
              <div>
                <p className="tt-eyebrow-label">Continue Exploring</p>
                <h2 id="sibling-sights-heading">More in {attraction.destinationName}</h2>
              </div>
              {parentDestination && (
                <Link
                  to={`/destinations/${parentDestination.slug}`}
                  className="tt-attr-inline-link"
                >
                  <span>Back to {parentDestination.name}</span>
                  <ArrowRight size={14} strokeWidth={1.85} aria-hidden="true" />
                </Link>
              )}
            </div>

            <div className="tt-attr-siblings-grid">
              {siblingAttractions.map((sibling) => (
                <article key={sibling.id} className="tt-attr-sibling-card tt-attr-reveal">
                  <Link to={`/attractions/${sibling.slug}`} className="tt-attr-sibling-card__media">
                    <EditorialImage
                      src={sibling.image}
                      fallbackSrc={sibling.fallbackImage}
                      alt={sibling.name}
                    />
                  </Link>
                  <div className="tt-attr-sibling-card__body">
                    <p className="tt-attr-sibling-card__cat">
                      {sibling.category} · {sibling.interest}
                    </p>
                    <h3>
                      <Link to={`/attractions/${sibling.slug}`}>{sibling.name}</Link>
                    </h3>
                    <p>{sibling.shortSummary}</p>
                    <Link to={`/attractions/${sibling.slug}`} className="tt-attr-sibling-card__cta">
                      <span>Read Landmark Notes</span>
                      <ArrowRight size={14} strokeWidth={1.85} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Linked Curated Packages */}
        <section className="tt-attr-section" aria-labelledby="attr-pkg-heading">
          <div className="tt-attr-section__head">
            <div>
              <p className="tt-eyebrow-label">
                {linkedPackages.length > 0 ? 'Confirmed Parent Package' : 'Custom Route Planning'}
              </p>
              <h2 id="attr-pkg-heading">
                {linkedPackages.length > 0
                  ? `Packages Covering ${attraction.destinationName}`
                  : `Plan a Visit Around ${attraction.name}`}
              </h2>
            </div>
            <Link to="/packages" className="tt-btn tt-btn--outline">
              <span>Browse All Packages</span>
              <ArrowRight size={14} strokeWidth={1.85} aria-hidden="true" />
            </Link>
          </div>

          {linkedPackages.length > 0 ? (
            <div className="tt-attr-pkg-grid">
              {linkedPackages.map((pkg) => (
                <article key={pkg.package_id} className="tt-attr-pkg-card tt-attr-reveal">
                  <div className="tt-attr-pkg-card__info">
                    <p className="tt-attr-pkg-card__meta">
                      {pkg.duration} · {pkg.destination}
                    </p>
                    <h3>
                      <Link to={`/packages/${pkg.package_id}`}>{pkg.title}</Link>
                    </h3>
                    <p>{pkg.description}</p>
                  </div>
                  <div className="tt-attr-pkg-card__action">
                    <div>
                      <span className="tt-attr-pkg-card__price">{formatPrice(pkg.price)}</span>
                      <span className="tt-attr-pkg-card__per"> / person</span>
                    </div>
                    <Link to={`/book/${pkg.package_id}`} className="tt-btn tt-btn--primary">
                      <span>Book Now</span>
                      <ArrowRight size={14} strokeWidth={1.85} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="tt-attr-custom-box tt-attr-reveal">
              <p>
                No dedicated standalone package is currently listed for {attraction.destinationName}.
                Explore nearby destinations or plan a custom route with our conversational trip assistant.
              </p>
              <Link
                to={`/planner?destination=${encodeURIComponent(attraction.destinationSlug)}`}
                className="tt-btn tt-btn--primary"
              >
                <span>Plan Custom Route</span>
                <ArrowRight size={14} strokeWidth={1.85} aria-hidden="true" />
              </Link>
            </div>
          )}

          {nearbySiblingPlaces.length > 0 && (
            <div style={{ marginTop: '1.25rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
              <strong>Nearby destinations in same region:</strong>{' '}
              {nearbySiblingPlaces.map((p, idx) => (
                <span key={p.slug}>
                  {idx > 0 ? ' · ' : ''}
                  <Link to={`/destinations/${p.slug}`} style={{ textDecoration: 'underline', color: 'var(--color-forest)' }}>
                    {p.name}
                  </Link>
                </span>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && activePhoto && (
          <motion.div
            className="tt-attr-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged attraction photograph"
          >
            <div className="tt-attr-lightbox__inner" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="tt-attr-lightbox__close"
                aria-label="Close gallery"
                onClick={() => setLightboxOpen(false)}
              >
                <X size={20} />
              </button>

              <div className="tt-attr-lightbox__stage">
                <EditorialImage
                  src={activePhoto.src}
                  fallbackSrc={attraction.fallbackImage}
                  alt={activePhoto.caption}
                  className="tt-attr-lightbox__img"
                />
              </div>

              <div className="tt-attr-lightbox__bar">
                <p>{activePhoto.caption}</p>
                {galleryPhotos.length > 1 && (
                  <div className="tt-attr-lightbox__nav">
                    <button
                      type="button"
                      aria-label="Previous photograph"
                      onClick={() =>
                        setActivePhotoIndex(
                          (i) => (i - 1 + galleryPhotos.length) % galleryPhotos.length,
                        )
                      }
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <span>
                      {activePhotoIndex + 1} / {galleryPhotos.length}
                    </span>
                    <button
                      type="button"
                      aria-label="Next photograph"
                      onClick={() =>
                        setActivePhotoIndex((i) => (i + 1) % galleryPhotos.length)
                      }
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

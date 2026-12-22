import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  CloudSun,
  Compass,
  MapPin,
  Maximize2,
  PlaneTakeoff,
  RefreshCw,
  Sparkles,
  X,
} from 'lucide-react'
import {
  AgencyItinerarySection,
  AttractionReviewsSection,
  DestinationTravelGuideSections,
  EditorialImage,
  InteractiveRouteMap,
  WishlistButton,
} from '../components'
import { getAttractionCoordinates } from '../data/attractionCoordinates'
import { getDestinationGuide } from '../data/destinationGuides'
import { buildPackageAgencyItinerary } from '../data/editorialItineraries'
import { SUB_LOCATION_COORDS } from '../data/subLocationsCatalog'
import { useGsapContext, usePreferences } from '../hooks'
import {
  getAttractions,
  getChildSubLocations,
  getDestinationBySlug,
  getNearbyDestinations,
  matchPackagesForDestination,
} from '../services/discoveryService'
import { fetchPackagesWithAvailability } from '../services/packageService'
import './DestinationDetailPage.css'

/**
 * Destination Detail Page (/destinations/:slug).
 */
export function DestinationDetailPage() {
  const { slug } = useParams()
  return <DestinationDetailContent key={slug || 'none'} slug={slug} />
}

function DestinationDetailContent({ slug }) {
  const pageRef = useRef(null)
  const { formatDate, formatPrice } = usePreferences()
  const [activePhotoIndex, setActivePhotoIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [selectedMapStopId, setSelectedMapStopId] = useState(null)

  const [livePackages, setLivePackages] = useState([])
  const [loadingPkgs, setLoadingPkgs] = useState(true)
  const [pkgsUnavailable, setPkgsUnavailable] = useState(false)
  const [pkgsMessage, setPkgsMessage] = useState('')
  const [pkgReloadCount, setPkgReloadCount] = useState(0)

  const destination = useMemo(() => getDestinationBySlug(slug), [slug])
  const parentDestination = useMemo(
    () => (destination?.parentSlug ? getDestinationBySlug(destination.parentSlug) : null),
    [destination],
  )
  const childSubLocations = useMemo(
    () => (destination ? getChildSubLocations(destination.slug) : []),
    [destination],
  )

  useEffect(() => {
    let active = true
    fetchPackagesWithAvailability()
      .then(({ items, unavailable, message }) => {
        if (active) {
          setLivePackages(items)
          setPkgsUnavailable(unavailable)
          setPkgsMessage(message)
        }
      })
      .finally(() => {
        if (active) setLoadingPkgs(false)
      })
    return () => {
      active = false
    }
  }, [pkgReloadCount])

  const retryLoadPackages = useCallback(() => {
    setLoadingPkgs(true)
    setPkgsMessage('')
    setPkgReloadCount((c) => c + 1)
  }, [])

  const attractions = useMemo(() => {
    if (!destination) return []
    return getAttractions({ destinationSlug: destination.slug })
  }, [destination])

  const mapStops = useMemo(() => {
    if (!destination) return []
    if (attractions.length > 0) {
      return attractions.map((attr, idx) => ({
        id: attr.id,
        attractionSlug: attr.slug,
        markerNumber: idx + 1,
        title: attr.name,
        category: attr.category,
        areaLabel: `${destination.name} · ${destination.stateOrCountry}`,
        visitDuration: attr.visitDuration,
        estimatedCostInr: attr.estimatedCostInr ?? null,
        image: attr.image,
        fallbackImage: attr.fallbackImage,
        coordinates: getAttractionCoordinates(attr.slug, destination.slug),
      }))
    }
    const coord = SUB_LOCATION_COORDS[destination.slug] || getAttractionCoordinates(null, destination.slug)
    return [
      {
        id: `hub-${destination.slug}`,
        markerNumber: 1,
        title: destination.name,
        category: destination.isSubLocation
          ? `Sub-location of ${destination.parentName}`
          : 'Destination Overview',
        areaLabel: destination.stateOrCountry,
        visitDuration: destination.idealDuration,
        image: destination.heroImage,
        fallbackImage: destination.fallbackImage,
        coordinates: { lat: coord.lat, lng: coord.lng },
      },
    ]
  }, [attractions, destination])

  const nearbyDestinations = useMemo(
    () => (destination ? getNearbyDestinations(destination, 4) : []),
    [destination],
  )

  const linkedPackages = useMemo(
    () => matchPackagesForDestination(destination, livePackages),
    [destination, livePackages],
  )

  const parentPackages = useMemo(
    () => (parentDestination ? matchPackagesForDestination(parentDestination, livePackages) : []),
    [parentDestination, livePackages],
  )

  const featuredDestinationItinerary = useMemo(() => {
    if (!destination) return { isConfirmedFromSpec: false, days: [] }
    const primaryPkg = linkedPackages[0] || null
    return buildPackageAgencyItinerary(
      primaryPkg || {
        destination: destination.name,
        region: destination.region,
        duration_days: null,
        inclusions: [],
        mealPlan: '',
      },
      destination,
    )
  }, [destination, linkedPackages])

  const destinationGuide = useMemo(() => getDestinationGuide(destination), [destination])

  const galleryPhotos = useMemo(() => {
    if (!destination) return []
    if (destination.gallery?.length) return destination.gallery
    return [{ src: destination.heroImage, caption: destination.name }]
  }, [destination])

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
    const cards = pageRef.current?.querySelectorAll('.tt-dest-reveal')
    if (!cards || cards.length === 0) return

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        cards,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: pageRef.current,
            start: 'top 82%',
            once: true,
          },
        },
      )
    })
  }, pageRef)

  if (!destination) {
    return (
      <div className="tt-page">
        <div className="tt-container">
          <div className="tt-dest-notfound">
            <h1>Destination not found</h1>
            <p>The requested destination guide is unavailable or may have been moved.</p>
            <Link to="/destinations" className="tt-btn tt-btn--primary">
              <span>Back to Destination Atlas</span>
              <ArrowRight size={15} strokeWidth={1.85} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const activePhoto = galleryPhotos[activePhotoIndex] || galleryPhotos[0]

  return (
    <div ref={pageRef} className="tt-page tt-dest-detail">
      <div className="tt-container">
        <nav className="tt-dest-breadcrumb" aria-label="Breadcrumb">
          <Link to="/destinations" className="tt-dest-back">
            <ArrowLeft size={15} strokeWidth={1.85} aria-hidden="true" />
            <span>Explore Destinations</span>
          </Link>
          <span aria-hidden="true">/</span>
          <span>{destination.region === 'india' ? 'India' : 'International'}</span>
          {parentDestination && (
            <>
              <span aria-hidden="true">/</span>
              <Link to={`/destinations/${parentDestination.slug}`} className="tt-dest-back">
                {parentDestination.name}
              </Link>
            </>
          )}
          <span aria-hidden="true">/</span>
          <span aria-current="page">{destination.name}</span>
        </nav>

        {/* Editorial Hero Header + Interactive Gallery */}
        <header className="tt-dest-hero">
          <div className="tt-dest-hero__text">
            <div className="tt-dest-tags">
              <span className="tt-dest-tag">
                {destination.isSubLocation && parentDestination
                  ? `Sub-location · ${parentDestination.name}`
                  : destination.region === 'india'
                    ? 'India Heartland'
                    : 'International'}
              </span>
              <span className="tt-dest-season">Best Season: {destination.bestSeason}</span>
            </div>

            <h1 className="tt-dest-title">{destination.name}</h1>
            <p className="tt-dest-epithet">{destination.epithet}</p>

            <div className="tt-dest-meta-strip">
              <span>
                <MapPin size={15} strokeWidth={1.8} aria-hidden="true" />
                {destination.stateOrCountry}
              </span>
              <span>
                <Calendar size={15} strokeWidth={1.8} aria-hidden="true" />
                Ideal: {destination.idealDuration}
              </span>
              <span>
                <Compass size={15} strokeWidth={1.8} aria-hidden="true" />
                {destination.coordinates}
              </span>
            </div>

            <p className="tt-dest-summary">{destination.description}</p>

            <ul className="tt-dest-interests" aria-label="Travel interests">
              {destination.travelInterests.map((interest) => (
                <li key={interest}>
                  <Link
                    to={`/destinations?interest=${encodeURIComponent(interest)}`}
                    className="tt-dest-interest-pill"
                  >
                    {interest}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="tt-dest-hero__actions">
              <WishlistButton
                type="destination"
                slug={destination.slug}
                label={destination.name}
                variant="pill"
              />
              <Link
                to={`/planner?destination=${destination.slug}`}
                className="tt-btn tt-btn--primary"
              >
                <span>Plan Custom Trip</span>
                <ArrowRight size={15} strokeWidth={1.85} aria-hidden="true" />
              </Link>
              <a href="#reviews" className="tt-btn tt-btn--outline">
                <span>Traveller Reviews</span>
              </a>
              <Link to="/saved" className="tt-btn tt-btn--outline">
                <span>Saved Wishlist</span>
              </Link>
            </div>
          </div>

          <div className="tt-dest-gallery">
            <button
              type="button"
              className="tt-dest-gallery__main"
              onClick={() => setLightboxOpen(true)}
              aria-label="Open enlarged destination photograph"
            >
              <EditorialImage
                src={activePhoto.src}
                fallbackSrc={destination.fallbackImage}
                alt={activePhoto.caption}
                loading="eager"
                fetchPriority="high"
              />
              <span className="tt-dest-gallery__zoom">
                <Maximize2 size={14} strokeWidth={1.85} aria-hidden="true" />
                <span>View Large</span>
              </span>
              <span className="tt-dest-gallery__caption">{activePhoto.caption}</span>
            </button>

            {galleryPhotos.length > 1 && (
              <div className="tt-dest-gallery__thumbs" role="tablist" aria-label="Gallery photos">
                {galleryPhotos.map((photo, idx) => (
                  <button
                    key={`${photo.caption}-${idx}`}
                    type="button"
                    role="tab"
                    aria-selected={idx === activePhotoIndex}
                    onClick={() => setActivePhotoIndex(idx)}
                    className={`tt-dest-thumb ${idx === activePhotoIndex ? 'is-active' : ''}`}
                  >
                    <EditorialImage
                      src={photo.src}
                      fallbackSrc={destination.fallbackImage}
                      alt={photo.caption}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </header>

        {/* Highlights + Seasonal Planning Panel */}
        <section className="tt-dest-grid-two" aria-label="Why visit and practical planning tips">
          <div className="tt-dest-panel tt-dest-reveal">
            <p className="tt-eyebrow-label tt-dest-panel__kicker">Why Visit {destination.name}</p>
            <h2>Signature Experiences &amp; Highlights</h2>
            <ul className="tt-dest-highlights">
              {destination.highlights.map((item) => (
                <li key={item}>
                  <Sparkles size={15} strokeWidth={1.8} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="tt-dest-panel tt-dest-panel--sage tt-dest-reveal">
            <p className="tt-eyebrow-label tt-dest-panel__kicker">Practical Travel Information</p>
            <h2>When &amp; How to Plan</h2>

            <dl className="tt-dest-facts">
              <div>
                <dt>
                  <Calendar size={14} strokeWidth={1.8} aria-hidden="true" />
                  <span>Best Time to Visit</span>
                </dt>
                <dd>{destination.bestSeason}</dd>
              </div>
              <div>
                <dt>
                  <Clock size={14} strokeWidth={1.8} aria-hidden="true" />
                  <span>Recommended Duration</span>
                </dt>
                <dd>{destination.idealDuration}</dd>
              </div>
              <div>
                <dt>
                  <CloudSun size={14} strokeWidth={1.8} aria-hidden="true" />
                  <span>Travel Tips &amp; Weather Notes</span>
                </dt>
                <dd>{destination.climateNotes}</dd>
              </div>
              <div>
                <dt>
                  <PlaneTakeoff size={14} strokeWidth={1.8} aria-hidden="true" />
                  <span>Common Indian Departure Hubs</span>
                </dt>
                <dd>{destination.departureHubs.join(' · ')}</dd>
              </div>
            </dl>
          </aside>
        </section>

        {/* Interactive Attraction Map */}
        {mapStops.length > 0 && (
          <section className="tt-dest-section tt-dest-map-section" aria-label={`Map of ${destination.name}`}>
            <InteractiveRouteMap
              mode="discovery"
              destinationName={destination.name}
              stops={mapStops}
              selectedStopId={selectedMapStopId}
              onSelectStop={setSelectedMapStopId}
            />
          </section>
        )}

        {/* Places Covered Inside Main Destination (e.g. Rajasthan -> Udaipur/Jaipur/Jaisalmer/Jodhpur) */}
        {childSubLocations.length > 0 && (
          <section className="tt-dest-section" aria-labelledby="sublocations-heading">
            <div className="tt-dest-section__head">
              <div>
                <p className="tt-eyebrow-label">Included Locations Within {destination.name}</p>
                <h2 id="sublocations-heading">Places Covered in the {destination.name} Experience</h2>
              </div>
              <Link
                to={`/planner?destination=${destination.slug}`}
                className="tt-dest-inline-link"
              >
                <span>Combine places in Custom Planner</span>
                <ArrowRight size={14} strokeWidth={1.85} aria-hidden="true" />
              </Link>
            </div>

            <div className="tt-places-covered-grid">
              {childSubLocations.map((sub, idx) => {
                const placeAttrs = getAttractions({ destinationSlug: sub.slug }).slice(0, 2)
                return (
                  <article key={sub.slug} className="tt-place-covered-card tt-dest-reveal">
                    <Link to={`/destinations/${sub.slug}`} className="tt-place-covered-card__media">
                      <EditorialImage
                        src={sub.heroImage}
                        fallbackSrc={sub.fallbackImage}
                        alt={`${sub.name}, ${sub.stateOrCountry}`}
                      />
                      <span className="tt-place-covered-card__num">
                        {String(idx + 1).padStart(2, '0')} · Included Stop
                      </span>
                    </Link>

                    <div className="tt-place-covered-card__body">
                      <p className="tt-place-covered-card__epithet">{sub.epithet}</p>
                      <h3>
                        <Link to={`/destinations/${sub.slug}`}>{sub.name}</Link>
                      </h3>
                      <p className="tt-place-covered-card__summary">{sub.summary}</p>

                      {sub.highlights?.length > 0 && (
                        <ul className="tt-place-covered-card__highlights">
                          {sub.highlights.slice(0, 2).map((item) => (
                            <li key={item}>
                              <Sparkles size={12} strokeWidth={1.85} aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {placeAttrs.length > 0 && (
                        <div className="tt-place-covered-card__attrs">
                          <strong>Key Sights &amp; What to See:</strong>
                          <ul style={{ marginTop: '0.25rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                            {placeAttrs.map((a) => (
                              <li key={a.slug}>
                                <Link to={`/attractions/${a.slug}`} style={{ fontWeight: 600, color: 'var(--color-forest)', textDecoration: 'underline' }}>
                                  {a.name}
                                </Link>{' '}
                                — {a.shortSummary}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="tt-place-covered-card__footer">
                        <span className="tt-place-covered-card__role">
                          Part of {destination.name} circuit
                        </span>
                        <Link to={`/destinations/${sub.slug}`} className="tt-dest-inline-link">
                          <span>Guide &amp; Sample Reviews</span>
                          <ArrowRight size={13} strokeWidth={1.85} aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </section>
        )}

        {/* Premium Day-Wise Agency Itinerary on Main Destinations & City Hubs */}
        {featuredDestinationItinerary.days?.length > 0 && !destination.isSubLocation && (
          <section className="tt-dest-section" aria-label={`Sample journey itinerary for ${destination.name}`}>
            <AgencyItinerarySection
              title={
                linkedPackages[0]
                  ? `${destination.name} Package Day-by-Day Itinerary`
                  : `${destination.name} Sightseeing Itinerary`
              }
              durationLabel={
                linkedPackages[0]?.duration ||
                `${featuredDestinationItinerary.days.length} Days`
              }
              days={featuredDestinationItinerary.days}
              isConfirmedFromSpec={featuredDestinationItinerary.isConfirmedFromSpec}
            />
          </section>
        )}

        {/* Curated Hotels, Dining, Markets, Routes & Practical Tips */}
        <DestinationTravelGuideSections
          destination={destination}
          guide={destinationGuide}
        />

        {/* Popular Attractions */}
        {attractions.length > 0 && (
          <section id="attractions-section" className="tt-dest-section" aria-labelledby="dest-attractions-heading">
            <div className="tt-dest-section__head">
              <div>
                <p className="tt-eyebrow-label">On the Ground</p>
                <h2 id="dest-attractions-heading">Signature Attractions in {destination.name}</h2>
              </div>
              <Link
                to={`/destinations?view=attractions&destination=${destination.slug}`}
                className="tt-dest-inline-link"
              >
                <span>Browse all attractions</span>
                <ArrowRight size={14} strokeWidth={1.85} aria-hidden="true" />
              </Link>
            </div>

            <div className="tt-attractions-grid">
              {attractions.map((attr) => (
                <article key={attr.id} className="tt-attr-card tt-dest-reveal">
                  <Link to={`/attractions/${attr.slug}`} className="tt-attr-card__media">
                    <EditorialImage
                      src={attr.image}
                      fallbackSrc={attr.fallbackImage}
                      alt={attr.name}
                    />
                    <span className="tt-attr-card__badge">{attr.interest}</span>
                    <WishlistButton
                      type="attraction"
                      slug={attr.slug}
                      label={attr.name}
                      variant="icon"
                      stopPropagation
                      className="tt-attr-card__wish"
                    />
                  </Link>

                  <div className="tt-attr-card__body">
                    <p className="tt-attr-card__category">{attr.category}</p>
                    <h3 className="tt-attr-card__title">
                      <Link to={`/attractions/${attr.slug}`}>{attr.name}</Link>
                    </h3>
                    <p className="tt-attr-card__summary">{attr.shortSummary}</p>

                    <div className="tt-attr-card__footer">
                      <span className="tt-attr-card__duration">
                        <Clock size={13} strokeWidth={1.8} aria-hidden="true" />
                        {attr.visitDuration}
                      </span>
                      <Link to={`/attractions/${attr.slug}`} className="tt-attr-card__cta">
                        <span>Attraction Guide</span>
                        <ArrowRight size={14} strokeWidth={1.85} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Package Availability OR Honest Parent-Package / Custom Itinerary Guidance */}
        <section className="tt-dest-section tt-dest-section--packages" aria-labelledby="dest-pkg-heading">
          <div className="tt-dest-section__head">
            <div>
              <p className="tt-eyebrow-label">
                {linkedPackages.length > 0
                  ? 'Available Bookable Package'
                  : destination.isSubLocation && parentDestination && parentPackages.length > 0
                    ? `Covered Under ${parentDestination.name}`
                    : 'Package Booking & Availability'}
              </p>
              <h2 id="dest-pkg-heading">
                {linkedPackages.length > 0
                  ? `${destination.name} Packages on Booking Desk`
                  : destination.isSubLocation && parentDestination && parentPackages.length > 0
                    ? `Bookable via ${parentDestination.name} Package`
                    : `${destination.name} Package Desk Status`}
              </h2>
            </div>
            <Link to={`/packages?region=${destination.region}`} className="tt-btn tt-btn--outline">
              <span>All {destination.region === 'india' ? 'India' : 'International'} Packages</span>
              <ArrowRight size={14} strokeWidth={1.85} aria-hidden="true" />
            </Link>
          </div>

          {loadingPkgs ? (
            <div className="tt-dest-custom-note">
              <p>Checking confirmed package availability for {destination.name}…</p>
            </div>
          ) : linkedPackages.length > 0 ? (
            <div className="tt-dest-pkg-grid">
              {linkedPackages.map((pkg) => (
                <article key={pkg.package_id} className="tt-dest-pkg-card tt-dest-reveal">
                  <Link to={`/packages/${pkg.package_id}`} className="tt-dest-pkg-card__media">
                    <EditorialImage
                      src={pkg.image}
                      fallbackSrc={pkg.fallbackImage}
                      alt={pkg.title}
                    />
                  </Link>
                  <div className="tt-dest-pkg-card__body">
                    <p className="tt-dest-pkg-card__meta">
                      {pkg.duration} · Package #{pkg.package_id}
                      {pkg.created_at ? ` · Listed ${formatDate(pkg.created_at)}` : ''}
                    </p>
                    <h3>
                      <Link to={`/packages/${pkg.package_id}`}>{pkg.title}</Link>
                    </h3>
                    <p className="tt-dest-pkg-card__desc">{pkg.description}</p>
                    <div className="tt-dest-pkg-card__bottom">
                      <div>
                        <span className="tt-dest-pkg-card__price">{formatPrice(pkg.price)}</span>
                        <span className="tt-dest-pkg-card__per"> / person</span>
                      </div>
                      <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                        <Link to={`/packages/${pkg.package_id}`} className="tt-btn tt-btn--outline">
                          <span>Details</span>
                        </Link>
                        <Link to={`/book/${pkg.package_id}`} className="tt-btn tt-btn--primary">
                          <span>Book Now</span>
                          <ArrowRight size={14} strokeWidth={1.85} aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : destination.isSubLocation && parentDestination && parentPackages.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="tt-dest-custom-note tt-dest-reveal" role="note">
                <p>
                  <strong>{destination.name}</strong> is a sub-location under{' '}
                  <Link to={`/destinations/${parentDestination.slug}`} style={{ textDecoration: 'underline', fontWeight: 600 }}>
                    {parentDestination.name}
                  </Link>{' '}
                  and does not have its own standalone package. Below is the confirmed{' '}
                  <strong>{parentDestination.name}</strong> package that covers this region, or you
                  can add {destination.name} directly to a custom itinerary.
                </p>
                <Link
                  to={`/planner?destination=${destination.slug}`}
                  className="tt-btn tt-btn--outline"
                >
                  <span>Add {destination.name} to Custom Itinerary</span>
                  <ArrowRight size={14} strokeWidth={1.85} aria-hidden="true" />
                </Link>
              </div>

              <div className="tt-dest-pkg-grid">
                {parentPackages.map((pkg) => (
                  <article key={pkg.package_id} className="tt-dest-pkg-card tt-dest-reveal">
                    <Link to={`/packages/${pkg.package_id}`} className="tt-dest-pkg-card__media">
                      <EditorialImage
                        src={pkg.image}
                        fallbackSrc={pkg.fallbackImage}
                        alt={pkg.title}
                      />
                    </Link>
                    <div className="tt-dest-pkg-card__body">
                      <p className="tt-dest-pkg-card__meta">
                        Parent Package ({parentDestination.name}) · {pkg.duration} · Package #{pkg.package_id}
                      </p>
                      <h3>
                        <Link to={`/packages/${pkg.package_id}`}>{pkg.title}</Link>
                      </h3>
                      <p className="tt-dest-pkg-card__desc">{pkg.description}</p>
                      <div className="tt-dest-pkg-card__bottom">
                        <div>
                          <span className="tt-dest-pkg-card__price">{formatPrice(pkg.price)}</span>
                          <span className="tt-dest-pkg-card__per"> / person</span>
                        </div>
                        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                          <Link to={`/packages/${pkg.package_id}`} className="tt-btn tt-btn--outline">
                            <span>View {parentDestination.name} Package</span>
                          </Link>
                          <Link to={`/book/${pkg.package_id}`} className="tt-btn tt-btn--primary">
                            <span>Book {parentDestination.name}</span>
                            <ArrowRight size={14} strokeWidth={1.85} aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ) : (
            <div className="tt-dest-custom-note tt-dest-reveal">
              <div>
                <p>
                  {pkgsUnavailable && livePackages.length === 0
                    ? pkgsMessage ||
                      'Package availability is temporarily unavailable. You can still explore destinations and plan your trip.'
                    : destination.isSubLocation && parentDestination
                      ? `${destination.name} is a sub-location under ${parentDestination.name} and currently has no standalone confirmed package. `
                      : `No dedicated standalone package is currently active for ${destination.name}. `}
                  Build a custom day-by-day itinerary around {destination.name} in the Trip Planner
                  (custom route planning only, not a confirmed supplier package booking).
                </p>
              </div>
              <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                <Link
                  to={`/planner?destination=${destination.slug}`}
                  className="tt-btn tt-btn--primary"
                >
                  <span>Add {destination.name} to Custom Itinerary</span>
                  <ArrowRight size={14} strokeWidth={1.85} aria-hidden="true" />
                </Link>
                {parentDestination && (
                  <Link
                    to={`/destinations/${parentDestination.slug}`}
                    className="tt-btn tt-btn--outline"
                  >
                    <span>View Parent: {parentDestination.name}</span>
                  </Link>
                )}
                {pkgsUnavailable && (
                  <button type="button" onClick={retryLoadPackages} className="tt-btn tt-btn--outline">
                    <RefreshCw size={14} aria-hidden="true" />
                    <span>Retry Availability</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </section>

        {/* Nearby Destinations */}
        {nearbyDestinations.length > 0 && (
          <section className="tt-dest-section" aria-labelledby="nearby-dest-heading">
            <div className="tt-dest-section__head">
              <div>
                <p className="tt-eyebrow-label">Continue Across the Region</p>
                <h2 id="nearby-dest-heading">Nearby Destinations to Combine</h2>
              </div>
              <Link to="/destinations" className="tt-dest-inline-link">
                <span>Explore Full Atlas</span>
                <ArrowRight size={14} strokeWidth={1.85} aria-hidden="true" />
              </Link>
            </div>

            <div className="tt-nearby-grid">
              {nearbyDestinations.map((near) => (
                <Link key={near.id} to={`/destinations/${near.slug}`} className="tt-nearby-card">
                  <div className="tt-nearby-card__media">
                    <EditorialImage
                      src={near.heroImage}
                      fallbackSrc={near.fallbackImage}
                      alt={`${near.name}, ${near.stateOrCountry}`}
                    />
                    <span className="tt-nearby-card__dist">
                      ~{near.approxDistanceKm.toLocaleString('en-IN')} km away
                    </span>
                  </div>
                  <div className="tt-nearby-card__body">
                    <p className="tt-nearby-card__state">{near.stateOrCountry}</p>
                    <h3>{near.name}</h3>
                    <p className="tt-nearby-card__epithet">{near.epithet}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Visible Traveller Reviews & Community Notes Section */}
        <AttractionReviewsSection
          id="reviews"
          attractionSlug={attractions[0]?.slug || `dest-${destination.slug}`}
          extraSlugs={attractions.map((a) => a.slug)}
          attractionName={destination.name}
          fallbackImage={destination.fallbackImage}
        />
      </div>

      {/* Click-to-View Lightbox */}
      <AnimatePresence>
        {lightboxOpen && activePhoto && (
          <motion.div
            className="tt-dest-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged destination gallery"
          >
            <div className="tt-dest-lightbox__inner" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="tt-dest-lightbox__close"
                aria-label="Close gallery"
                onClick={() => setLightboxOpen(false)}
              >
                <X size={20} />
              </button>

              <div className="tt-dest-lightbox__stage">
                <EditorialImage
                  src={activePhoto.src}
                  fallbackSrc={destination.fallbackImage}
                  alt={activePhoto.caption}
                  className="tt-dest-lightbox__img"
                />
              </div>

              <div className="tt-dest-lightbox__bar">
                <p>{activePhoto.caption}</p>
                {galleryPhotos.length > 1 && (
                  <div className="tt-dest-lightbox__nav">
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

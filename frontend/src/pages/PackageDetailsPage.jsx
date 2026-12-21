import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Maximize2,
  Minus,
  Plus,
  Scale,
  ShieldAlert,
  Utensils,
  X,
} from 'lucide-react'
import { AgencyItinerarySection, EditorialImage } from '../components'
import { MOTION_EASE } from '../components/motion/motionPresets'
import { buildPackageAgencyItinerary } from '../data/editorialItineraries'
import { useCompare, useGsapContext, usePreferences } from '../hooks'
import { findDestinationForPackage } from '../services/discoveryService'
import { fetchPackageById } from '../services/packageService'
import {
  computePackageBreakdown,
  DEFAULT_CANCELLATION_POLICY,
  HOTEL_CATEGORIES,
  ROOM_SHARING_OPTIONS,
} from '../services/pricingCalculator'
import { formatINR, getTodayIsoDate } from '../utils/formatters'
import './PackageDetailsPage.css'

/**
 * Package Details page with interactive photo gallery, fullscreen lightbox,
 * complete day-wise itinerary breakdown, meals/pricing clarity, and reservation summary.
 */
export function PackageDetailsPage() {
  const { id } = useParams()
  return <PackageDetailsContent key={id} id={id} />
}

function PackageDetailsContent({ id }) {
  const pageRef = useRef(null)
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { currency, isDefaultCurrency, formatPrice } = usePreferences()
  const { isComparing, toggleCompare } = useCompare()

  const [pkg, setPkg] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [errorStatus, setErrorStatus] = useState(null)
  const [reloadCount, setReloadCount] = useState(0)
  const [activePhotoIndex, setActivePhotoIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const [travelDate, setTravelDate] = useState(searchParams.get('date') || '')
  const [travelers, setTravelers] = useState(
    Math.max(1, Number(searchParams.get('travelers') || 2)),
  )
  const [hotelCategory, setHotelCategory] = useState('standard')
  const [roomSharing, setRoomSharing] = useState('twin')

  useEffect(() => {
    let active = true
    fetchPackageById(id)
      .then(({ item }) => {
        if (active) {
          setPkg(item)
          setError('')
          setErrorStatus(null)
        }
      })
      .catch((err) => {
        if (active) {
          setPkg(null)
          setError(err.message || 'Unable to load package details.')
          setErrorStatus(err.status ?? null)
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [id, reloadCount])

  const retryLoad = () => {
    setLoading(true)
    setError('')
    setErrorStatus(null)
    setReloadCount((c) => c + 1)
  }

  const galleryPhotos = useMemo(() => {
    if (!pkg) return []
    const base = [{ src: pkg.image, caption: pkg.name }]
    const extra = Array.isArray(pkg.gallery) ? pkg.gallery : []
    const merged = [...base, ...extra].filter(
      (item, index, arr) =>
        item?.src && arr.findIndex((other) => other.src === item.src) === index,
    )
    return merged
  }, [pkg])

  useEffect(() => {
    if (!lightboxOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setLightboxOpen(false)
      else if (event.key === 'ArrowRight') {
        setActivePhotoIndex((i) => (i + 1) % galleryPhotos.length)
      } else if (event.key === 'ArrowLeft') {
        setActivePhotoIndex((i) => (i - 1 + galleryPhotos.length) % galleryPhotos.length)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxOpen, galleryPhotos.length])

  useGsapContext((_, { gsap }) => {
    if (!pkg) return
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        '.tt-itinerary-item',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.06,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.tt-itinerary-list',
            start: 'top 85%',
            once: true,
          },
        },
      )
    })
  }, pageRef)

  const handleBookNow = () => {
    if (!pkg) return
    const params = new URLSearchParams()
    if (travelDate) params.set('date', travelDate)
    params.set('travelers', String(travelers))
    params.set('hotel', hotelCategory)
    params.set('room', roomSharing)
    navigate(`/book/${pkg.slug}?${params.toString()}`)
  }

  if (loading) {
    return (
      <div className="tt-page">
        <div className="tt-container">
          <div className="tt-details-skeleton" />
        </div>
      </div>
    )
  }

  if (error || !pkg) {
    const isNotFound = errorStatus === 404 || (!error && !pkg)
    return (
      <div className="tt-page">
        <div className="tt-container">
          <div className="tt-state-box" role="alert">
            <h1>{isNotFound ? 'Journey not found' : 'Unable to load journey details'}</h1>
            <p>{error || 'The requested travel package does not exist.'}</p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              {!isNotFound && (
                <button type="button" onClick={retryLoad} className="tt-btn tt-btn--primary">
                  Retry Request
                </button>
              )}
              <Link to="/packages" className={isNotFound ? 'tt-btn tt-btn--primary' : 'tt-btn tt-btn--outline'}>
                Back to All Packages
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const activePhoto = galleryPhotos[activePhotoIndex] || galleryPhotos[0]
  const pricing = computePackageBreakdown(pkg, { hotelCategory, roomSharing, travelers })
  const matchedDestination = findDestinationForPackage(pkg)
  const agencyItinerary = buildPackageAgencyItinerary(pkg, matchedDestination)

  return (
    <div ref={pageRef} className="tt-page tt-details-page">
      <div className="tt-container">
        <Link to="/packages" className="tt-details-back">
          <ArrowLeft size={15} strokeWidth={1.85} aria-hidden="true" />
          <span>Back to all packages</span>
        </Link>

        {/* Editorial Hero Header + Interactive Gallery */}
        <header className="tt-details-hero">
          <div className="tt-details-hero__text">
            <div className="tt-details-tags">
              <span className="tt-details-tag">{pkg.category}</span>
              <span className="tt-details-season">Best: {pkg.season}</span>
            </div>
            <h1 className="tt-details-title">{pkg.name}</h1>
            <p className="tt-details-epithet">{pkg.epithet}</p>

            <div className="tt-details-meta-strip">
              <span>
                <MapPin size={15} strokeWidth={1.8} aria-hidden="true" />
                {pkg.locationLabel}
              </span>
              <span>
                <Calendar size={15} strokeWidth={1.8} aria-hidden="true" />
                {pkg.duration}
              </span>
              <span>
                <Utensils size={15} strokeWidth={1.8} aria-hidden="true" />
                {pkg.mealPlan}
              </span>
            </div>
          </div>

          <div className="tt-details-gallery">
            <div
              className="tt-details-hero__media"
              role="button"
              tabIndex={0}
              aria-label="Open enlarged destination photograph"
              onClick={() => setLightboxOpen(true)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') setLightboxOpen(true)
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePhoto?.src}
                  initial={{ opacity: 0.4, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.45, ease: MOTION_EASE }}
                  style={{ width: '100%', height: '100%' }}
                >
                  <EditorialImage
                    src={activePhoto?.src}
                    fallbackSrc={pkg.fallbackImage}
                    alt={activePhoto?.caption || pkg.alt}
                    className="tt-details-hero__img"
                  />
                </motion.div>
              </AnimatePresence>

              <span className="tt-gallery-expand-pill">
                <Maximize2 size={13} aria-hidden="true" />
                <span>View Larger</span>
              </span>
            </div>

            {galleryPhotos.length > 1 && (
              <div className="tt-gallery-thumbs" role="group" aria-label="Destination gallery">
                {galleryPhotos.map((photo, idx) => (
                  <button
                    key={photo.src}
                    type="button"
                    className={`tt-gallery-thumb ${
                      idx === activePhotoIndex ? 'is-active' : ''
                    }`}
                    onClick={() => setActivePhotoIndex(idx)}
                    aria-label={`View image ${idx + 1}: ${photo.caption}`}
                  >
                    <EditorialImage
                      src={photo.src}
                      fallbackSrc={pkg.fallbackImage}
                      alt={photo.caption}
                    />
                  </button>
                ))}
              </div>
            )}
            {activePhoto?.caption && (
              <p className="tt-gallery-caption">{activePhoto.caption}</p>
            )}
          </div>
        </header>

        {/* Two-Column Detailed Itinerary + Reservation Sidebar */}
        <div className="tt-details-layout">
          <div className="tt-details-content">
            <section className="tt-details-block">
              <h2>Overview &amp; Package Details</h2>
              <p className="tt-details-desc">{pkg.description}</p>
              {pkg.departureCities?.length > 0 && (
                <p className="tt-details-departures">
                  <strong>Recommended departures from:</strong>{' '}
                  {pkg.departureCities.join(' · ')}
                </p>
              )}
            </section>

            {pkg.highlights?.length > 0 && (
              <section className="tt-details-block">
                <h2>Journey Highlights</h2>
                <ul className="tt-highlights-list">
                  {pkg.highlights.map((item) => (
                    <li key={item}>
                      <Check size={16} strokeWidth={2} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <AgencyItinerarySection
              title="Day-by-Day Journey Roadmap"
              durationLabel={pkg.duration}
              days={agencyItinerary.days}
              isConfirmedFromSpec={agencyItinerary.isConfirmedFromSpec}
            />

            {(pkg.inclusions?.length > 0 || pkg.exclusions?.length > 0) && (
              <section className="tt-details-block tt-inclusions-grid">
                {pkg.inclusions?.length > 0 && (
                  <div className="tt-inc-card tt-inc-card--included">
                    <h3>What’s Included</h3>
                    <ul>
                      {pkg.inclusions.map((inc) => (
                        <li key={inc}>
                          <Check size={15} strokeWidth={2} aria-hidden="true" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {pkg.exclusions?.length > 0 && (
                  <div className="tt-inc-card tt-inc-card--excluded">
                    <h3>Exclusions &amp; Extra Charges</h3>
                    <ul>
                      {pkg.exclusions.map((exc) => (
                        <li key={exc}>
                          <X size={15} strokeWidth={2} aria-hidden="true" />
                          <span>{exc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            )}

            {/* Cancellation Policy & Pricing Disclaimers */}
            <section className="tt-details-block tt-cancellation-block" aria-labelledby="pkg-cancel-heading">
              <div className="tt-cancellation-block__head">
                <ShieldAlert size={18} strokeWidth={1.85} aria-hidden="true" />
                <h2 id="pkg-cancel-heading">Cancellation Terms &amp; Pricing Notes</h2>
              </div>

              <div className="tt-cancellation-grid">
                {DEFAULT_CANCELLATION_POLICY.map((item) => (
                  <div key={item.window} className="tt-cancellation-item">
                    <strong>{item.window}</strong>
                    <p>{item.terms}</p>
                  </div>
                ))}
              </div>

              <p className="tt-cancellation-disclaimer">
                All displayed tariffs are indicative demo estimates assuming partner availability.
                Final confirmation, room inventory, and seasonal permits/ferry surcharges are verified
                prior to supplier booking.
              </p>
            </section>
          </div>

          {/* Sticky Reservation Panel */}
          <aside className="tt-details-sidebar">
            <div className="tt-reserve-box">
              <div className="tt-reserve-box__head">
                <span className="tt-eyebrow-label">Estimated Land Tariff</span>
                <p className="tt-reserve-box__price">
                  {formatPrice(pricing.adjustedUnitInr)} <span>/ person</span>
                </p>
                <p className="tt-reserve-box__sub">
                  {pricing.hotel.shortLabel} · {pricing.room.label}
                  {!isDefaultCurrency
                    ? ` · Base INR: ${formatINR(pricing.adjustedUnitInr)}`
                    : ''}
                </p>
              </div>

              <div className="tt-reserve-box__meals">
                <Utensils size={14} aria-hidden="true" />
                <span>{pkg.mealPlan}</span>
              </div>

              <div className="tt-reserve-box__fields">
                <label className="tt-field">
                  <span className="tt-field__label">Preferred Departure Date</span>
                  <input
                    type="date"
                    min={getTodayIsoDate()}
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="tt-input"
                  />
                </label>

                <div className="tt-field">
                  <span className="tt-field__label">Travellers</span>
                  <div className="tt-stepper">
                    <button
                      type="button"
                      aria-label="Decrease travellers"
                      disabled={travelers <= 1}
                      onClick={() => setTravelers((n) => Math.max(1, n - 1))}
                    >
                      <Minus size={15} />
                    </button>
                    <span>
                      {travelers} {travelers === 1 ? 'Guest' : 'Guests'}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase travellers"
                      disabled={travelers >= 12}
                      onClick={() => setTravelers((n) => Math.min(12, n + 1))}
                    >
                      <Plus size={15} />
                    </button>
                  </div>
                </div>

                <label className="tt-field">
                  <span className="tt-field__label">Hotel Category</span>
                  <select
                    value={hotelCategory}
                    onChange={(e) => setHotelCategory(e.target.value)}
                    className="tt-select"
                  >
                    {HOTEL_CATEGORIES.map((h) => (
                      <option key={h.id} value={h.id}>
                        {h.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="tt-field">
                  <span className="tt-field__label">Room Sharing</span>
                  <select
                    value={roomSharing}
                    onChange={(e) => setRoomSharing(e.target.value)}
                    className="tt-select"
                  >
                    {ROOM_SHARING_OPTIONS.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="tt-reserve-box__breakdown">
                <div>
                  <span>Accommodation ({pricing.hotel.shortLabel})</span>
                  <span>{formatPrice(pricing.components.accommodationInr)}</span>
                </div>
                <div>
                  <span>Transport &amp; Transfers</span>
                  <span>{formatPrice(pricing.components.transportInr)}</span>
                </div>
                <div>
                  <span>Meals &amp; Snacks</span>
                  <span>{formatPrice(pricing.components.mealsInr)}</span>
                </div>
                <div>
                  <span>Activities, Guides &amp; Operations</span>
                  <span>
                    {formatPrice(
                      pricing.components.activitiesInr + pricing.components.operationsInr,
                    )}
                  </span>
                </div>
                {pricing.groupDiscountPct > 0 && (
                  <div className="is-saving">
                    <span>Shared Transport Benefit ({pricing.groupDiscountPct}%)</span>
                    <span>Applied</span>
                  </div>
                )}
                <div>
                  <span>GST (5%)</span>
                  <span>{formatPrice(pricing.gstInr)}</span>
                </div>
                <div className="is-total">
                  <span>Group Total ({travelers} guests · {currency})</span>
                  <span>{formatPrice(pricing.grandTotalInr)}</span>
                </div>
              </div>

              <button
                type="button"
                className="tt-btn tt-btn--primary tt-reserve-box__cta"
                onClick={handleBookNow}
              >
                <span>Proceed to Book</span>
                <ArrowRight size={16} strokeWidth={1.85} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => toggleCompare(pkg.slug)}
                aria-pressed={isComparing(pkg.slug)}
                className="tt-btn tt-btn--outline tt-reserve-box__compare"
              >
                <Scale size={14} strokeWidth={1.85} aria-hidden="true" />
                <span>{isComparing(pkg.slug) ? 'In Compare List' : 'Compare Package'}</span>
              </button>

              <p className="tt-reserve-box__note">
                Estimated demo land tariff ({formatINR(pricing.grandTotalInr)} INR total for{' '}
                {travelers}). Supplier availability is checked at booking request.
              </p>
            </div>
          </aside>
        </div>
      </div>

      {/* Click-to-View Fullscreen Image Lightbox */}
      <AnimatePresence>
        {lightboxOpen && activePhoto && (
          <motion.div
            className="tt-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged destination gallery"
          >
            <div className="tt-lightbox__inner" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="tt-lightbox__close"
                aria-label="Close gallery"
                onClick={() => setLightboxOpen(false)}
              >
                <X size={20} />
              </button>

              <div className="tt-lightbox__stage">
                <EditorialImage
                  src={activePhoto.src}
                  fallbackSrc={pkg.fallbackImage}
                  alt={activePhoto.caption}
                  className="tt-lightbox__img"
                />
              </div>

              <div className="tt-lightbox__bar">
                <p>{activePhoto.caption}</p>
                {galleryPhotos.length > 1 && (
                  <div className="tt-lightbox__nav">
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

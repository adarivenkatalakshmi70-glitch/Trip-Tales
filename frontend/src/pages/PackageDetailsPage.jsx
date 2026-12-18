import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Calendar,
  Car,
  Check,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Maximize2,
  Minus,
  Moon,
  Plus,
  Sparkles,
  Users,
  Utensils,
  X,
} from 'lucide-react'
import { EditorialImage } from '../components'
import { MOTION_EASE } from '../components/motion/motionPresets'
import { useGsapContext } from '../hooks'
import { fetchPackageById } from '../services/packageService'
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

  const [pkg, setPkg] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activePhotoIndex, setActivePhotoIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const [travelDate, setTravelDate] = useState(searchParams.get('date') || '')
  const [travelers, setTravelers] = useState(
    Math.max(1, Number(searchParams.get('travelers') || 2)),
  )

  useEffect(() => {
    let active = true
    fetchPackageById(id)
      .then(({ item }) => {
        if (active) setPkg(item)
      })
      .catch((err) => {
        if (active) setError(err.message || 'Unable to load package details.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [id])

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
    return (
      <div className="tt-page">
        <div className="tt-container">
          <div className="tt-state-box">
            <h1>Journey not found</h1>
            <p>{error || 'The requested travel package does not exist.'}</p>
            <Link to="/packages" className="tt-btn tt-btn--primary">
              Back to All Packages
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const activePhoto = galleryPhotos[activePhotoIndex] || galleryPhotos[0]
  const baseFare = pkg.price * travelers
  const gst = Math.round(baseFare * 0.05)
  const totalPayable = baseFare + gst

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
                <Users size={15} strokeWidth={1.8} aria-hidden="true" />
                {pkg.available_slots} slots open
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
              <h2>Overview &amp; Departures</h2>
              <p className="tt-details-desc">{pkg.description}</p>
              <p className="tt-details-departures">
                <strong>Recommended departures from:</strong>{' '}
                {pkg.departureCities.join(' · ')}
              </p>
            </section>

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

            <section className="tt-details-block">
              <div className="tt-itinerary-header">
                <h2>Detailed Day-by-Day Itinerary</h2>
                <span>{pkg.duration}</span>
              </div>

              <div className="tt-itinerary-list">
                {pkg.itinerary.map((step) => (
                  <article key={step.day} className="tt-itinerary-item tt-itinerary-item--rich">
                    <div className="tt-itinerary-day-col">
                      <span className="tt-itinerary-day">{step.day}</span>
                      {step.overnight && (
                        <span className="tt-itinerary-overnight">
                          <Moon size={12} aria-hidden="true" /> {step.overnight}
                        </span>
                      )}
                    </div>

                    <div className="tt-itinerary-body">
                      <h3>{step.title}</h3>

                      <div className="tt-itinerary-schedule">
                        {step.morning && (
                          <p>
                            <strong>Morning:</strong> {step.morning}
                          </p>
                        )}
                        {step.afternoon && (
                          <p>
                            <strong>Afternoon:</strong> {step.afternoon}
                          </p>
                        )}
                        {step.evening && (
                          <p>
                            <strong>Evening:</strong> {step.evening}
                          </p>
                        )}
                      </div>

                      <div className="tt-itinerary-logistics">
                        {step.transport && (
                          <span>
                            <Car size={13} aria-hidden="true" />
                            <span>
                              <strong>Transport:</strong> {step.transport}
                            </span>
                          </span>
                        )}
                        {step.stay && (
                          <span>
                            <BedDouble size={13} aria-hidden="true" />
                            <span>
                              <strong>Stay:</strong> {step.stay}
                            </span>
                          </span>
                        )}
                        {step.meals && (
                          <span>
                            <Utensils size={13} aria-hidden="true" />
                            <span>
                              <strong>Meals:</strong> {step.meals}
                            </span>
                          </span>
                        )}
                      </div>

                      {step.optional && step.optional !== 'None' && (
                        <p className="tt-itinerary-optional">
                          <Sparkles size={13} aria-hidden="true" />
                          <span>
                            <strong>Optional / Extra:</strong> {step.optional}
                          </span>
                        </p>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="tt-details-block tt-inclusions-grid">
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
            </section>
          </div>

          {/* Sticky Reservation Panel */}
          <aside className="tt-details-sidebar">
            <div className="tt-reserve-box">
              <div className="tt-reserve-box__head">
                <span className="tt-eyebrow-label">Package Tariff</span>
                <p className="tt-reserve-box__price">
                  {formatINR(pkg.price)} <span>/ person</span>
                </p>
                <p className="tt-reserve-box__sub">{pkg.pricingNote}</p>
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
                      disabled={travelers >= Math.min(12, pkg.available_slots)}
                      onClick={() =>
                        setTravelers((n) => Math.min(12, pkg.available_slots, n + 1))
                      }
                    >
                      <Plus size={15} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="tt-reserve-box__breakdown">
                <div>
                  <span>
                    {formatINR(pkg.price)} × {travelers}
                  </span>
                  <span>{formatINR(baseFare)}</span>
                </div>
                <div>
                  <span>GST (5%)</span>
                  <span>{formatINR(gst)}</span>
                </div>
                <div className="is-total">
                  <span>Estimated Total</span>
                  <span>{formatINR(totalPayable)}</span>
                </div>
              </div>

              <button
                type="button"
                className="tt-btn tt-btn--primary tt-reserve-box__cta"
                disabled={pkg.available_slots <= 0}
                onClick={handleBookNow}
              >
                <span>
                  {pkg.available_slots > 0 ? 'Proceed to Book' : 'Sold Out'}
                </span>
                <ArrowRight size={16} strokeWidth={1.85} aria-hidden="true" />
              </button>

              <p className="tt-reserve-box__note">
                Curated by Trip Tales India, Kolkata. Optional activities &amp; entry tickets
                noted per day are payable as opted.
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

import { useCallback, useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, Calendar, CheckCircle2, Info, MapPin, ShieldCheck } from 'lucide-react'
import { useAuth, usePreferences } from '../hooks'
import { createBooking } from '../services/bookingService'
import { fetchPackageById, fetchPackages } from '../services/packageService'
import {
  computePackageBreakdown,
  DEFAULT_CANCELLATION_POLICY,
  HOTEL_CATEGORIES,
  ROOM_SHARING_OPTIONS,
} from '../services/pricingCalculator'
import { formatINR, getTodayIsoDate } from '../utils/formatters'
import './BookingPage.css'

/**
 * Validated Traveler Booking Form supporting direct package links (/book/:id) or package selection (/book).
 */
export function BookingPage() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const routeKey = `${id || 'default'}-${searchParams.toString()}`
  return <BookingPageContent key={routeKey} id={id} searchParams={searchParams} />
}

const DEFAULT_DEPARTURE_CITIES = [
  'Kolkata',
  'New Delhi',
  'Mumbai',
  'Bengaluru',
  'Hyderabad',
  'Chennai',
]

function BookingPageContent({ id, searchParams }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, isAuthenticated } = useAuth()
  const { currency, isDefaultCurrency, formatPrice } = usePreferences()

  const [catalog, setCatalog] = useState([])
  const [selectedSlug, setSelectedSlug] = useState(id ? String(id) : '')
  const [loadingPkg, setLoadingPkg] = useState(true)
  const [pkgLoadError, setPkgLoadError] = useState('')
  const [reloadCount, setReloadCount] = useState(0)

  const [travelDate, setTravelDate] = useState(searchParams.get('date') || '')
  const [numTravelers, setNumTravelers] = useState(
    Math.max(1, Number(searchParams.get('travelers') || 2)),
  )
  const [hotelCategory, setHotelCategory] = useState(
    HOTEL_CATEGORIES.some((h) => h.id === searchParams.get('hotel'))
      ? searchParams.get('hotel')
      : 'standard',
  )
  const [roomSharing, setRoomSharing] = useState(
    ROOM_SHARING_OPTIONS.some((r) => r.id === searchParams.get('room'))
      ? searchParams.get('room')
      : 'twin',
  )
  const [departureCity, setDepartureCity] = useState(user?.city || 'Kolkata')
  const [leadName, setLeadName] = useState(user?.name || user?.full_name || '')
  const [leadEmail, setLeadEmail] = useState(user?.email || '')
  const [leadPhone, setLeadPhone] = useState(user?.phone || '')
  const [specialRequests, setSpecialRequests] = useState('')
  const [policyAccepted, setPolicyAccepted] = useState(false)

  const [fieldErrors, setFieldErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    let active = true
    const load = async () => {
      try {
        const [{ items }, directResult] = await Promise.all([
          fetchPackages(),
          id ? fetchPackageById(id).catch(() => null) : Promise.resolve(null),
        ])
        if (!active) return

        const merged = [...items]
        if (
          directResult?.item &&
          !merged.some(
            (p) =>
              String(p.id) === String(directResult.item.id) ||
              p.slug === directResult.item.slug,
          )
        ) {
          merged.unshift(directResult.item)
        }

        setCatalog(merged)
        setPkgLoadError('')
        if (merged.length > 0) {
          const matched = id
            ? merged.find(
                (p) => String(p.id) === String(id) || String(p.slug) === String(id),
              )
            : merged[0]
          setSelectedSlug((matched || merged[0]).slug)
        }
      } catch (err) {
        if (active) {
          setPkgLoadError(err.message || 'Unable to load packages from server.')
        }
      } finally {
        if (active) setLoadingPkg(false)
      }
    }

    load()
    return () => {
      active = false
    }
  }, [id, reloadCount])

  const retryLoadPackages = useCallback(() => {
    setLoadingPkg(true)
    setPkgLoadError('')
    setReloadCount((c) => c + 1)
  }, [])

  const selectedPkg =
    catalog.find((p) => p.slug === selectedSlug || String(p.id) === String(selectedSlug)) ||
    catalog[0] ||
    null

  const pricing = computePackageBreakdown(selectedPkg || { price: 0 }, {
    hotelCategory,
    roomSharing,
    travelers: numTravelers,
  })
  const grandTotal = pricing.grandTotalInr

  const validate = () => {
    const errs = {}
    if (!selectedPkg) {
      errs.package = 'Select an available travel package.'
    }
    if (!travelDate) {
      errs.travelDate = 'Select a departure date.'
    } else if (travelDate < getTodayIsoDate()) {
      errs.travelDate = 'Departure date must be today or in the future.'
    }
    if (numTravelers < 1 || numTravelers > 12) {
      errs.numTravelers = 'Choose between 1 and 12 travellers.'
    }
    if (!leadName.trim()) errs.leadName = 'Enter the lead traveller name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(leadEmail.trim())) {
      errs.leadEmail = 'Enter a valid email for itinerary confirmation.'
    }
    if (!/^[6-9]\d{9}$/.test(leadPhone.trim())) {
      errs.leadPhone = 'Enter a valid 10-digit Indian mobile number.'
    }
    if (!policyAccepted) {
      errs.policyAccepted = 'Please acknowledge cancellation terms before submitting.'
    }
    setFieldErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitError('')

    if (!isAuthenticated) {
      navigate(
        `/login?redirect=${encodeURIComponent(`${location.pathname}${location.search}`)}`,
      )
      return
    }

    if (!validate()) return

    setSubmitting(true)
    try {
      const { item } = await createBooking({
        userId: user.id,
        packageId: selectedPkg.id,
        packageObj: selectedPkg,
        travelDate,
        numTravelers,
        hotelCategory,
        roomSharing,
        departureCity,
        leadName: leadName.trim(),
        leadEmail: leadEmail.trim(),
        leadPhone: leadPhone.trim(),
        specialRequests: specialRequests.trim(),
        totalAmount: grandTotal,
      })
      navigate(`/bookings/${item.id}?created=1`)
    } catch (err) {
      setSubmitError(err.message || 'Could not confirm booking. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const returnUrl = encodeURIComponent(`${location.pathname}${location.search}`)

  if (loadingPkg) {
    return (
      <div className="tt-page tt-booking-page">
        <div className="tt-container">
          <div className="tt-details-skeleton" />
        </div>
      </div>
    )
  }

  if (pkgLoadError || !selectedPkg) {
    return (
      <div className="tt-page tt-booking-page">
        <div className="tt-container">
          <div className="tt-state-box" role="alert">
            <h1>{pkgLoadError ? 'Unable to load booking package' : 'No packages available'}</h1>
            <p className="tt-banner tt-banner--error">
              {pkgLoadError || 'No active travel packages are currently available for booking.'}
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <button type="button" onClick={retryLoadPackages} className="tt-btn tt-btn--primary">
                Retry
              </button>
              <Link to="/packages" className="tt-btn tt-btn--outline">
                Back to Explore Journeys
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const departureOptions =
    selectedPkg.departureCities?.length > 0
      ? selectedPkg.departureCities
      : DEFAULT_DEPARTURE_CITIES

  return (
    <div className="tt-page tt-booking-page">
      <div className="tt-container">
        <Link to={`/packages/${selectedPkg.slug}`} className="tt-details-back">
          <ArrowLeft size={15} strokeWidth={1.85} aria-hidden="true" />
          <span>Back to itinerary</span>
        </Link>

        <header className="tt-page-header">
          <p className="tt-eyebrow-label" style={{ color: 'var(--color-terracotta-deep)' }}>
            Reservation Desk
          </p>
          <h1 className="tt-page-title">Confirm your journey</h1>
        </header>

        {!isAuthenticated && (
          <div className="tt-banner tt-banner--warn tt-booking-auth-banner">
            <div>
              <strong>Sign in required to lock slots:</strong> You can review your fare
              below, then sign in or register to submit this reservation under your traveler
              profile.
            </div>
            <div className="tt-booking-auth-links">
              <Link to={`/login?redirect=${returnUrl}`} className="tt-btn tt-btn--primary">
                Sign In
              </Link>
              <Link to={`/register?redirect=${returnUrl}`} className="tt-btn tt-btn--outline">
                Register
              </Link>
            </div>
          </div>
        )}

        <div className="tt-booking-grid">
          <form onSubmit={handleSubmit} className="tt-booking-form" noValidate>
            {submitError && (
              <div className="tt-banner tt-banner--error" role="alert">
                {submitError}
              </div>
            )}

            <section className="tt-booking-section">
              <h2>1. Journey, Stay &amp; Room Sharing</h2>

              <div className="tt-booking-row">
                <label className="tt-field">
                  <span className="tt-field__label">Selected Package</span>
                  <select
                    value={selectedPkg.slug}
                    disabled={loadingPkg}
                    onChange={(e) => setSelectedSlug(e.target.value)}
                    className="tt-select"
                  >
                    {catalog.map((pkg) => (
                      <option key={pkg.id} value={pkg.slug}>
                        {pkg.name} ({formatPrice(pkg.price)})
                      </option>
                    ))}
                  </select>
                </label>

                <label className="tt-field">
                  <span className="tt-field__label">Departure City</span>
                  <select
                    value={departureCity}
                    onChange={(e) => setDepartureCity(e.target.value)}
                    className="tt-select"
                  >
                    {departureOptions.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="tt-booking-row">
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
                  <span className="tt-field__helper">{pricing.hotel.note}</span>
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
                  <span className="tt-field__helper">{pricing.room.note}</span>
                </label>
              </div>

              <div className="tt-booking-row">
                <label className="tt-field">
                  <span className="tt-field__label">Travel Date</span>
                  <input
                    type="date"
                    min={getTodayIsoDate()}
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className={`tt-input ${fieldErrors.travelDate ? 'tt-input--error' : ''}`}
                  />
                  {fieldErrors.travelDate && (
                    <span className="tt-field__error">{fieldErrors.travelDate}</span>
                  )}
                </label>

                <label className="tt-field">
                  <span className="tt-field__label">Number of Travellers</span>
                  <input
                    type="number"
                    min={1}
                    max={12}
                    value={numTravelers}
                    onChange={(e) =>
                      setNumTravelers(Math.max(1, Number(e.target.value) || 1))
                    }
                    className={`tt-input ${fieldErrors.numTravelers ? 'tt-input--error' : ''}`}
                  />
                  {fieldErrors.numTravelers && (
                    <span className="tt-field__error">{fieldErrors.numTravelers}</span>
                  )}
                </label>
              </div>
            </section>

            <section className="tt-booking-section">
              <h2>2. Lead Traveller Details</h2>

              <div className="tt-booking-row">
                <label className="tt-field">
                  <span className="tt-field__label">Full Name (as per ID)</span>
                  <input
                    type="text"
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    placeholder="Lead traveller full name"
                    className={`tt-input ${fieldErrors.leadName ? 'tt-input--error' : ''}`}
                  />
                  {fieldErrors.leadName && (
                    <span className="tt-field__error">{fieldErrors.leadName}</span>
                  )}
                </label>

                <label className="tt-field">
                  <span className="tt-field__label">Email Address</span>
                  <input
                    type="email"
                    value={leadEmail}
                    onChange={(e) => setLeadEmail(e.target.value)}
                    placeholder="traveller@example.com"
                    className={`tt-input ${fieldErrors.leadEmail ? 'tt-input--error' : ''}`}
                  />
                  {fieldErrors.leadEmail && (
                    <span className="tt-field__error">{fieldErrors.leadEmail}</span>
                  )}
                </label>
              </div>

              <label className="tt-field">
                <span className="tt-field__label">Indian Mobile Number (+91)</span>
                <input
                  type="tel"
                  value={leadPhone}
                  onChange={(e) => setLeadPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className={`tt-input ${fieldErrors.leadPhone ? 'tt-input--error' : ''}`}
                />
                {fieldErrors.leadPhone && (
                  <span className="tt-field__error">{fieldErrors.leadPhone}</span>
                )}
              </label>

              <label className="tt-field">
                <span className="tt-field__label">
                  Dietary / Room Preferences (Optional)
                </span>
                <textarea
                  rows={3}
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="Vegetarian / Jain meals, adjoining family rooms, senior accessibility notes..."
                  className="tt-textarea"
                />
              </label>

              <div className="tt-booking-policy-box">
                <h3>Inclusions Summary &amp; Cancellation Schedule</h3>
                <p>
                  <strong>Included:</strong> {selectedPkg.mealPlan}, hotel stay ({pricing.hotel.label}),
                  private/guided sightseeing transport as listed.
                </p>
                <p>
                  <strong>Excludes:</strong> {selectedPkg.exclusions[0]} ·{' '}
                  {selectedPkg.exclusions[1]}
                </p>
                <ul>
                  {DEFAULT_CANCELLATION_POLICY.slice(0, 3).map((c) => (
                    <li key={c.window}>
                      <strong>{c.window}:</strong> {c.terms}
                    </li>
                  ))}
                </ul>

                <label className="tt-booking-ack">
                  <input
                    type="checkbox"
                    checked={policyAccepted}
                    onChange={(e) => setPolicyAccepted(e.target.checked)}
                  />
                  <span>
                    Displayed tariffs are estimates. This saves a local-preview request in this
                    browser only; it is not sent to or confirmed by the backend.
                  </span>
                </label>
                {fieldErrors.policyAccepted && (
                  <span className="tt-field__error">{fieldErrors.policyAccepted}</span>
                )}
              </div>
            </section>

            <button
              type="submit"
              className="tt-btn tt-btn--primary tt-booking-submit"
              disabled={submitting}
            >
              <CheckCircle2 size={17} strokeWidth={1.9} aria-hidden="true" />
              <span>
                {!isAuthenticated
                  ? 'Sign In to Submit Request'
                  : submitting
                    ? 'Submitting Request...'
                    : `Save Local-Preview Request · ${formatPrice(grandTotal)}`}
              </span>
            </button>
          </form>

          {/* Fare Summary Card */}
          <aside className="tt-booking-summary">
            <div className="tt-summary-card">
              <div className="tt-summary-card__media">
                <img src={selectedPkg.image} alt={selectedPkg.alt} />
              </div>

              <div className="tt-summary-card__body">
                <h3>{selectedPkg.name}</h3>
                <div className="tt-summary-card__meta">
                  <span>
                    <MapPin size={14} aria-hidden="true" />
                    {selectedPkg.locationLabel}
                  </span>
                  <span>
                    <Calendar size={14} aria-hidden="true" />
                    {selectedPkg.duration}
                  </span>
                </div>

                <div className="tt-reserve-box__breakdown">
                  <div>
                    <span>Adjusted Rate ({formatPrice(pricing.adjustedUnitInr)} × {numTravelers})</span>
                    <span>{formatPrice(pricing.groupBaseTotalInr)}</span>
                  </div>
                  <div>
                    <span>Accommodation ({pricing.hotel.shortLabel})</span>
                    <span>{formatPrice(pricing.components.accommodationInr)}</span>
                  </div>
                  <div>
                    <span>Transport &amp; Transfers</span>
                    <span>{formatPrice(pricing.components.transportInr)}</span>
                  </div>
                  <div>
                    <span>Meals &amp; Sightseeing</span>
                    <span>
                      {formatPrice(
                        pricing.components.mealsInr +
                          pricing.components.activitiesInr +
                          pricing.components.operationsInr,
                      )}
                    </span>
                  </div>
                  {pricing.groupDiscountPct > 0 && (
                    <div>
                      <span>Group Transport Benefit</span>
                      <span>-{pricing.groupDiscountPct}%</span>
                    </div>
                  )}
                  <div>
                    <span>GST (5%)</span>
                    <span>{formatPrice(pricing.gstInr)}</span>
                  </div>
                  <div className="is-total">
                    <span>Estimated Group Total ({currency})</span>
                    <span>{formatPrice(grandTotal)}</span>
                  </div>
                  <div>
                    <span>Net Per Person</span>
                    <span>{formatPrice(pricing.perPersonInclusiveInr)}</span>
                  </div>
                  {!isDefaultCurrency && (
                    <div>
                      <span>Authoritative Base Billing (INR)</span>
                      <span>{formatINR(grandTotal)}</span>
                    </div>
                  )}
                </div>

                <div className="tt-summary-trust">
                  <ShieldCheck size={16} strokeWidth={1.85} aria-hidden="true" />
                  <span>
                    Estimated demo tariff ({pricing.room.label}). No automatic payment charge
                    or live supplier booking occurs until our Kolkata desk confirms partner space.
                  </span>
                </div>

                <div className="tt-summary-demo-note">
                  <Info size={14} strokeWidth={1.8} aria-hidden="true" />
                  <span>Excludes airfare/visa unless stated · GST/TCS per Indian rules.</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

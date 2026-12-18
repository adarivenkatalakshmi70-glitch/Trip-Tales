import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, Calendar, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react'
import { PACKAGES_CATALOG } from '../data/packagesCatalog'
import { useAuth } from '../hooks'
import { createBooking } from '../services/bookingService'
import { fetchPackages, findCatalogPackage } from '../services/packageService'
import { formatINR, getTodayIsoDate } from '../utils/formatters'
import './BookingPage.css'

/**
 * Validated Traveler Booking Form supporting direct package links (/book/:id) or package selection (/book).
 */
export function BookingPage() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const location = useLocation()
  const navigate = useNavigate()
  const { user, isAuthenticated } = useAuth()

  const [catalog, setCatalog] = useState(PACKAGES_CATALOG)
  const initialMatched = id ? findCatalogPackage(id) : null
  const [selectedSlug, setSelectedSlug] = useState(
    initialMatched?.slug || PACKAGES_CATALOG[0].slug,
  )
  const [loadingPkg, setLoadingPkg] = useState(true)

  const [travelDate, setTravelDate] = useState(searchParams.get('date') || '')
  const [numTravelers, setNumTravelers] = useState(
    Math.max(1, Number(searchParams.get('travelers') || 2)),
  )
  const [departureCity, setDepartureCity] = useState(user?.city || 'Kolkata')
  const [leadName, setLeadName] = useState(user?.full_name || 'Nirmalya Raja')
  const [leadEmail, setLeadEmail] = useState(
    user?.email || 'work.nirmalyaraja@gmail.com',
  )
  const [leadPhone, setLeadPhone] = useState(user?.phone || '9932218464')
  const [specialRequests, setSpecialRequests] = useState('')

  const [fieldErrors, setFieldErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetchPackages()
      .then(({ items }) => {
        if (items.length > 0) {
          setCatalog(items)
          if (id) {
            const matched =
              items.find((p) => p.slug === id || String(p.id) === String(id)) ||
              findCatalogPackage(id)
            if (matched) setSelectedSlug(matched.slug)
          }
        }
      })
      .finally(() => setLoadingPkg(false))
  }, [id])

  const selectedPkg =
    catalog.find((p) => p.slug === selectedSlug || String(p.id) === String(selectedSlug)) ||
    catalog[0]

  const baseTotal = selectedPkg.price * numTravelers
  const gstAmount = Math.round(baseTotal * 0.05)
  const grandTotal = baseTotal + gstAmount

  const validate = () => {
    const errs = {}
    if (!travelDate) {
      errs.travelDate = 'Select a departure date.'
    } else if (travelDate < getTodayIsoDate()) {
      errs.travelDate = 'Departure date must be today or in the future.'
    }
    if (numTravelers < 1 || numTravelers > selectedPkg.available_slots) {
      errs.numTravelers = `Choose between 1 and ${selectedPkg.available_slots} available slots.`
    }
    if (!leadName.trim()) errs.leadName = 'Enter the lead traveller name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(leadEmail.trim())) {
      errs.leadEmail = 'Enter a valid email for itinerary confirmation.'
    }
    if (!/^[6-9]\d{9}$/.test(leadPhone.trim())) {
      errs.leadPhone = 'Enter a valid 10-digit Indian mobile number.'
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
        travelDate,
        numTravelers,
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
              <h2>1. Journey &amp; Dates</h2>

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
                        {pkg.name} ({formatINR(pkg.price)})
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
                    {selectedPkg.departureCities.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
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
                  <span className="tt-field__label">
                    Number of Travellers (Max {selectedPkg.available_slots})
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={selectedPkg.available_slots}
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
            </section>

            <button
              type="submit"
              className="tt-btn tt-btn--primary tt-booking-submit"
              disabled={submitting || selectedPkg.available_slots <= 0}
            >
              <CheckCircle2 size={17} strokeWidth={1.9} aria-hidden="true" />
              <span>
                {!isAuthenticated
                  ? 'Sign In to Confirm Booking'
                  : submitting
                    ? 'Confirming Reservation...'
                    : `Confirm Booking · ${formatINR(grandTotal)}`}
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
                    <span>
                      Base fare ({formatINR(selectedPkg.price)} × {numTravelers})
                    </span>
                    <span>{formatINR(baseTotal)}</span>
                  </div>
                  <div>
                    <span>GST (5%)</span>
                    <span>{formatINR(gstAmount)}</span>
                  </div>
                  <div className="is-total">
                    <span>Total Amount (INR)</span>
                    <span>{formatINR(grandTotal)}</span>
                  </div>
                </div>

                <div className="tt-summary-trust">
                  <ShieldCheck size={16} strokeWidth={1.85} aria-hidden="true" />
                  <span>
                    Includes daily breakfast, dinner &amp; evening snacks. Final confirmation
                    is issued once verified by our Kolkata reservations desk.
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

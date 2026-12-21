import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, Calendar, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react'
import { useAuth } from '../hooks'
import { createBooking } from '../services/bookingService'
import { fetchPackages } from '../services/packageService'
import { formatINR, getTomorrowIsoDate } from '../utils/formatters'
import './PackageDetailsPage.css'
import './BookingPage.css'

/**
 * Booking form for /book and /book/:id. The server stores the package, travel
 * date and number of travellers; the traveller's details come from the account.
 */
export function BookingPage() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const location = useLocation()
  const navigate = useNavigate()
  const { user, isAuthenticated } = useAuth()

  const [packages, setPackages] = useState([])
  const [selectedKey, setSelectedKey] = useState(id || '')
  const [loadingPkg, setLoadingPkg] = useState(true)
  const [loadError, setLoadError] = useState('')

  const [travelDate, setTravelDate] = useState(searchParams.get('date') || '')
  const [numTravelers, setNumTravelers] = useState(
    Math.min(12, Math.max(1, Number(searchParams.get('travelers') || 2))),
  )

  const [fieldErrors, setFieldErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    let active = true
    fetchPackages()
      .then(({ items }) => {
        if (active) setPackages(items)
      })
      .catch((err) => {
        if (active) setLoadError(err.message)
      })
      .finally(() => {
        if (active) setLoadingPkg(false)
      })
    return () => {
      active = false
    }
  }, [])

  const selectedPkg =
    packages.find((p) => p.slug === selectedKey || p.id === selectedKey) || packages[0]

  if (loadingPkg || !selectedPkg) {
    return (
      <div className="tt-page">
        <div className="tt-container">
          {loadingPkg ? (
            <div className="tt-details-skeleton" />
          ) : (
            <div className="tt-state-box">
              <h1>Booking is not available</h1>
              <p>{loadError || 'There are no packages to book yet.'}</p>
              <Link to="/packages" className="tt-btn tt-btn--primary">
                Back to All Packages
              </Link>
            </div>
          )}
        </div>
      </div>
    )
  }

  const total = selectedPkg.price * numTravelers

  const validate = () => {
    const errs = {}
    if (!travelDate) {
      errs.travelDate = 'Select a departure date.'
    } else if (travelDate < getTomorrowIsoDate()) {
      errs.travelDate = 'Departure date must be in the future.'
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
        packageId: selectedPkg.id,
        travelDate,
        numTravelers,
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
              <strong>Sign in required to book:</strong> You can review your fare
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
                    onChange={(e) => setSelectedKey(e.target.value)}
                    className="tt-select"
                  >
                    {packages.map((pkg) => (
                      <option key={pkg.id} value={pkg.slug}>
                        {pkg.name} ({formatINR(pkg.price)})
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
                    min={getTomorrowIsoDate()}
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className={`tt-input ${fieldErrors.travelDate ? 'tt-input--error' : ''}`}
                  />
                  {fieldErrors.travelDate && (
                    <span className="tt-field__error">{fieldErrors.travelDate}</span>
                  )}
                </label>

                <label className="tt-field">
                  <span className="tt-field__label">Number of Travellers (Max 12)</span>
                  <input
                    type="number"
                    min={1}
                    max={12}
                    value={numTravelers}
                    onChange={(e) =>
                      setNumTravelers(Math.min(12, Math.max(1, Math.round(Number(e.target.value)) || 1)))
                    }
                    className="tt-input"
                  />
                </label>
              </div>
            </section>

            {isAuthenticated && (
              <section className="tt-booking-section">
                <h2>2. Lead Traveller</h2>
                <p>
                  <strong>{user.full_name}</strong> · {user.email}
                  {user.phone ? ` · ${user.phone}` : ''}
                </p>
              </section>
            )}

            <button
              type="submit"
              className="tt-btn tt-btn--primary tt-booking-submit"
              disabled={submitting}
            >
              <CheckCircle2 size={17} strokeWidth={1.9} aria-hidden="true" />
              <span>
                {!isAuthenticated
                  ? 'Sign In to Confirm Booking'
                  : submitting
                    ? 'Confirming Reservation...'
                    : `Confirm Booking · ${formatINR(total)}`}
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
                    <span>{formatINR(total)}</span>
                  </div>
                  <div className="is-total">
                    <span>Total (before 5% GST)</span>
                    <span>{formatINR(total)}</span>
                  </div>
                </div>

                <div className="tt-summary-trust">
                  <ShieldCheck size={16} strokeWidth={1.85} aria-hidden="true" />
                  <span>
                    5% GST is not included in this total. Your booking stays pending until
                    the Trip Tales desk confirms it.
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

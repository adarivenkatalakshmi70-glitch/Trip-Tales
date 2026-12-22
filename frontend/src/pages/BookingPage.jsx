import { useCallback, useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, Calendar, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react'
import { useAuth, usePreferences } from '../hooks'
import { createBooking } from '../services/bookingService'
import { fetchPackageById, fetchPackages } from '../services/packageService'
import { DEFAULT_CANCELLATION_POLICY } from '../services/pricingCalculator'
import { formatINR, getTomorrowIsoDate } from '../utils/formatters'
import './PackageDetailsPage.css'
import './BookingPage.css'

/**
 * Booking form for /book and /book/:id. The server stores the package, travel date and
 * number of travellers; the traveller's details come from the account.
 */
export function BookingPage() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const routeKey = `${id || 'default'}-${searchParams.toString()}`
  return <BookingPageContent key={routeKey} id={id} searchParams={searchParams} />
}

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
    Math.min(12, Math.max(1, Math.round(Number(searchParams.get('travelers'))) || 2)),
  )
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

  const total = selectedPkg ? selectedPkg.price * numTravelers : 0

  const validate = () => {
    const errs = {}
    if (!selectedPkg) {
      errs.package = 'Select an available travel package.'
    }
    if (!travelDate) {
      errs.travelDate = 'Select a departure date.'
    } else if (travelDate < getTomorrowIsoDate()) {
      errs.travelDate = 'Departure date must be in the future.'
    }
    if (numTravelers < 1 || numTravelers > 12) {
      errs.numTravelers = 'Choose between 1 and 12 travellers.'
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
              <h2>1. Journey &amp; Travel Date</h2>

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
                  <span className="tt-field__label">Number of Travellers</span>
                  <input
                    type="number"
                    min={1}
                    max={12}
                    value={numTravelers}
                    onChange={(e) =>
                      setNumTravelers(Math.min(12, Math.max(1, Math.round(Number(e.target.value)) || 1)))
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
              <h2>2. Lead Traveller</h2>
              {isAuthenticated ? (
                <p>
                  <strong>{user.name}</strong> · {user.email}
                  {user.phone ? ` · ${user.phone}` : ''}
                </p>
              ) : (
                <p>Your name, email and phone number come from your account.</p>
              )}

              <div className="tt-booking-policy-box">
                <h3>Inclusions Summary &amp; Cancellation Schedule</h3>
                {selectedPkg.inclusions.length > 0 && (
                  <p>
                    <strong>Included:</strong> {selectedPkg.inclusions.slice(0, 2).join(' · ')}
                  </p>
                )}
                {selectedPkg.exclusions.length > 0 && (
                  <p>
                    <strong>Excludes:</strong> {selectedPkg.exclusions.slice(0, 2).join(' · ')}
                  </p>
                )}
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
                    I have read the cancellation terms. No payment is taken online.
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
                  ? 'Sign In to Confirm Booking'
                  : submitting
                    ? 'Confirming Reservation...'
                    : `Confirm Booking · ${formatPrice(total)}`}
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
                      Base fare ({formatPrice(selectedPkg.price)} × {numTravelers})
                    </span>
                    <span>{formatPrice(total)}</span>
                  </div>
                  <div className="is-total">
                    <span>Total before 5% GST ({currency})</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                  {!isDefaultCurrency && (
                    <div>
                      <span>Charged in INR</span>
                      <span>{formatINR(total)}</span>
                    </div>
                  )}
                </div>

                <div className="tt-summary-trust">
                  <ShieldCheck size={16} strokeWidth={1.85} aria-hidden="true" />
                  <span>
                    5% GST is not included in this total. Your booking stays pending until the
                    Trip Tales desk confirms it.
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

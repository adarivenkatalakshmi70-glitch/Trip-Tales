import { useCallback, useEffect, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, Check, RefreshCw } from 'lucide-react'
import { useAuth, usePreferences } from '../hooks'
import { cancelBooking, fetchBookingById } from '../services/bookingService'
import { formatINR } from '../utils/formatters'
import './BookingsPages.css'

const TIMELINE_MILESTONES = [
  {
    step: 1,
    title: 'Reservation Logged',
    detail: 'Your booking request and guest count have been recorded.',
  },
  {
    step: 2,
    title: 'Curator Verification',
    detail: 'Trip Tales India destination desk checks hotel & permit availability.',
  },
  {
    step: 3,
    title: 'Confirmed & Slots Locked',
    detail: 'Stays, transfers, and departure slots are reserved in your name.',
  },
  {
    step: 4,
    title: 'Pre-Departure Brief Issued',
    detail: 'Packing notes, host contacts, and final e-voucher shared 7 days prior.',
  },
  {
    step: 5,
    title: 'Journey Completed',
    detail: 'Trip concluded and archived in your Booking History.',
  },
]

/**
 * Live Booking Status tracker & itemized INR receipt page.
 */
export function BookingStatusPage() {
  const { bookingId } = useParams()
  return <BookingStatusContent key={bookingId} bookingId={bookingId} />
}

function BookingStatusContent({ bookingId }) {
  const [searchParams] = useSearchParams()
  const { isAuthenticated } = useAuth()
  const { currency, isDefaultCurrency, formatPrice, formatDate } = usePreferences()
  const justCreated = searchParams.get('created') === '1'

  const [booking, setBooking] = useState(null)
  const [loading, setLoading] = useState(() => Boolean(isAuthenticated))
  const [error, setError] = useState('')
  const [updating, setUpdating] = useState(false)
  const [reloadCount, setReloadCount] = useState(0)

  useEffect(() => {
    if (!isAuthenticated) return undefined
    let active = true
    fetchBookingById(bookingId)
      .then(({ item }) => {
        if (active) setBooking(item)
      })
      .catch((err) => {
        if (active) setError(err.message || 'Unable to load booking status.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [isAuthenticated, bookingId, reloadCount])

  const refreshStatus = useCallback(() => {
    setLoading(true)
    setError('')
    setReloadCount((c) => c + 1)
  }, [])

  const handleCancel = async () => {
    if (!booking) return
    setUpdating(true)
    try {
      const { item } = await cancelBooking(booking.id)
      setBooking(item)
    } catch (err) {
      setError(err.message || 'Unable to cancel this booking.')
    } finally {
      setUpdating(false)
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="tt-page">
        <div className="tt-container">
          <div className="tt-state-box">
            <h1>Sign in to view booking status</h1>
            <Link
              to={`/login?redirect=${encodeURIComponent(`/bookings/${bookingId}`)}`}
              className="tt-btn tt-btn--primary"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="tt-page">
      <div className="tt-container">
        <Link to="/bookings" className="tt-details-back">
          <ArrowLeft size={15} strokeWidth={1.85} aria-hidden="true" />
          <span>Back to My Bookings</span>
        </Link>

        {loading && <div className="tt-details-skeleton" />}

        {!loading && error && (
          <div className="tt-state-box">
            <p className="tt-banner tt-banner--error">{error}</p>
            <Link to="/bookings" className="tt-btn tt-btn--primary">
              Return to My Bookings
            </Link>
          </div>
        )}

        {!loading && !error && booking && (
          <>
            <header className="tt-page-header tt-bookings-header">
              <div>
                <p className="tt-eyebrow-label" style={{ color: 'var(--color-terracotta-deep)' }}>
                  Booking Reference · {booking.id}
                </p>
                <h1 className="tt-page-title">{booking.packageName}</h1>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <span className={`tt-status-pill tt-status-pill--${booking.status}`}>
                  {booking.status}
                </span>
                <button
                  type="button"
                  className="tt-btn tt-btn--outline"
                  onClick={refreshStatus}
                >
                  <RefreshCw size={14} aria-hidden="true" />
                  <span>Refresh</span>
                </button>
              </div>
            </header>

            {justCreated && (
              <div
                className={`tt-banner ${
                  booking.isLocalPreview ? 'tt-banner--warn' : 'tt-banner--success'
                }`}
                style={{ marginBottom: '1.75rem' }}
              >
                {booking.isLocalPreview ? (
                  <>
                    <strong>Local Demo Booking Request ({booking.id}):</strong> Saved in your
                    browser preview only—no live hotel/airline supplier reservation or payment has
                    been executed.
                  </>
                ) : (
                  <>
                    <strong>Reservation Logged ({booking.id}):</strong> Your booking
                    request has been submitted to our Kolkata reservation server.
                  </>
                )}
              </div>
            )}

            <div className="tt-status-shell">
              <section className="tt-status-panel">
                <h2>Live Reservation Progress</h2>

                {booking.status === 'cancelled' ? (
                  <div className="tt-banner tt-banner--error">
                    This reservation was cancelled. Slots have been released. You may
                    rebook anytime from the package page.
                  </div>
                ) : (
                  <div className="tt-timeline">
                    {TIMELINE_MILESTONES.map((milestone) => {
                      const done = booking.timelineStep >= milestone.step
                      return (
                        <div
                          key={milestone.step}
                          className={`tt-timeline-step ${done ? 'is-done' : ''}`}
                        >
                          <span className="tt-timeline-dot">
                            {done ? <Check size={14} /> : milestone.step}
                          </span>
                          <div>
                            <h3>{milestone.title}</h3>
                            <p>{milestone.detail}</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}

                <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
                  <Link
                    to={`/packages/${booking.packageSlug}`}
                    className="tt-btn tt-btn--outline"
                  >
                    View Package Itinerary
                  </Link>

                  {(booking.status === 'pending' || booking.status === 'confirmed') && (
                    <button
                      type="button"
                      className="tt-btn tt-btn--secondary"
                      disabled={updating}
                      onClick={handleCancel}
                    >
                      {updating ? 'Cancelling...' : 'Cancel Booking'}
                    </button>
                  )}
                </div>
              </section>

              <aside className="tt-receipt-box">
                <h2>Reservation Summary</h2>
                <div className="tt-receipt-rows">
                  <div>
                    <span>Booking ID</span>
                    <strong>{booking.id}</strong>
                  </div>
                  <div>
                    <span>Lead Traveller</span>
                    <strong>{booking.leadName}</strong>
                  </div>
                  <div>
                    <span>Destination</span>
                    <strong>{booking.destination}</strong>
                  </div>
                  <div>
                    <span>Departure City</span>
                    <strong>{booking.departureCity}</strong>
                  </div>
                  <div>
                    <span>Travel Date</span>
                    <strong>{formatDate(booking.travelDate)}</strong>
                  </div>
                  <div>
                    <span>Travellers</span>
                    <strong>{booking.numTravelers}</strong>
                  </div>
                  <div>
                    <span>Hotel Category</span>
                    <strong>{booking.hotelCategoryLabel || '3-Star Boutique & Heritage'}</strong>
                  </div>
                  <div>
                    <span>Room Sharing</span>
                    <strong>{booking.roomSharingLabel || 'Twin / Double Sharing'}</strong>
                  </div>
                  {booking.pricingBreakdown?.components && (
                    <>
                      <div>
                        <span>Accommodation Est.</span>
                        <strong>{formatPrice(booking.pricingBreakdown.components.accommodationInr)}</strong>
                      </div>
                      <div>
                        <span>Transport &amp; Transfers</span>
                        <strong>{formatPrice(booking.pricingBreakdown.components.transportInr)}</strong>
                      </div>
                      <div>
                        <span>Meals, Guides &amp; Ops</span>
                        <strong>
                          {formatPrice(
                            booking.pricingBreakdown.components.mealsInr +
                              booking.pricingBreakdown.components.activitiesInr +
                              booking.pricingBreakdown.components.operationsInr,
                          )}
                        </strong>
                      </div>
                    </>
                  )}
                  <div>
                    <span>Land Tariff Subtotal</span>
                    <strong>{formatPrice(booking.unitPrice * booking.numTravelers)}</strong>
                  </div>
                  <div>
                    <span>GST (5%)</span>
                    <strong>{formatPrice(booking.gstAmount)}</strong>
                  </div>
                  <div>
                    <span>Total Amount ({currency})</span>
                    <strong>{formatPrice(booking.totalAmount)}</strong>
                  </div>
                  {!isDefaultCurrency && (
                    <div>
                      <span>Authoritative Base Billing (INR)</span>
                      <strong>{formatINR(booking.totalAmount)}</strong>
                    </div>
                  )}
                </div>

                {booking.specialRequests && (
                  <div className="tt-banner tt-banner--info">
                    <strong>Notes:</strong> {booking.specialRequests}
                  </div>
                )}
              </aside>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

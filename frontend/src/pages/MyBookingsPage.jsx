import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Calendar, History, MapPin, Users } from 'lucide-react'
import { useAuth, usePreferences } from '../hooks'
import { cancelBooking, fetchUserBookings } from '../services/bookingService'
import './BookingsPages.css'

const STATUS_TABS = [
  { id: 'all', label: 'All Bookings' },
  { id: 'active', label: 'Active & Upcoming' },
  { id: 'completed', label: 'Completed' },
  { id: 'cancelled', label: 'Cancelled' },
]

/**
 * Traveler's My Bookings page with live status pills, cancellation, and status tracking links.
 */
export function MyBookingsPage() {
  const { user, isAuthenticated } = useAuth()
  const { formatPrice, formatDate } = usePreferences()
  const [bookings, setBookings] = useState([])
  const [tab, setTab] = useState('all')
  const [loading, setLoading] = useState(() => Boolean(isAuthenticated && user?.id))
  const [error, setError] = useState('')
  const [cancellingId, setCancellingId] = useState('')
  const [reloadCount, setReloadCount] = useState(0)

  const userId = user?.id

  useEffect(() => {
    if (!isAuthenticated || !userId) return undefined
    let active = true
    fetchUserBookings(userId)
      .then((result) => {
        if (!active) return
        setBookings(result.items)
      })
      .catch((err) => {
        if (active) setError(err.message || 'Unable to load your bookings.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [isAuthenticated, userId, reloadCount])

  const retryLoad = useCallback(() => {
    setLoading(true)
    setError('')
    setReloadCount((c) => c + 1)
  }, [])

  const handleCancel = async (bookingId) => {
    setCancellingId(bookingId)
    try {
      const { item } = await cancelBooking(bookingId)
      setBookings((prev) => prev.map((b) => (b.id === bookingId ? item : b)))
    } catch (err) {
      setError(err.message || 'Could not cancel booking.')
    } finally {
      setCancellingId('')
    }
  }

  const visibleBookings = useMemo(() => {
    if (tab === 'active') {
      return bookings.filter((b) => b.status === 'pending' || b.status === 'confirmed')
    }
    if (tab === 'completed') return bookings.filter((b) => b.status === 'completed')
    if (tab === 'cancelled') return bookings.filter((b) => b.status === 'cancelled')
    return bookings
  }, [bookings, tab])

  if (!isAuthenticated) {
    return (
      <div className="tt-page">
        <div className="tt-container">
          <div className="tt-state-box">
            <p className="tt-eyebrow-label" style={{ color: 'var(--color-terracotta-deep)' }}>
              Traveler Account Required
            </p>
            <h1>Sign in to view your bookings</h1>
            <p>
              Access upcoming departures, check live reservation status, or review past
              journeys across India.
            </p>
            <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <Link to="/login?redirect=%2Fbookings" className="tt-btn tt-btn--primary">
                Sign In
              </Link>
              <Link to="/register?redirect=%2Fbookings" className="tt-btn tt-btn--outline">
                Create Account
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="tt-page">
      <div className="tt-container">
        <header className="tt-page-header tt-bookings-header">
          <div>
            <p className="tt-eyebrow-label" style={{ color: 'var(--color-terracotta-deep)' }}>
              Traveler Desk · {user?.name || user?.full_name || user?.email}
            </p>
            <h1 className="tt-page-title">My Bookings</h1>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <Link to="/bookings/history" className="tt-btn tt-btn--outline">
              <History size={15} aria-hidden="true" />
              <span>Booking History</span>
            </Link>
            <Link to="/packages" className="tt-btn tt-btn--primary">
              <span>Book New Journey</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </header>

        <div className="tt-bookings-tabs">
          <div className="tt-tab-row" role="tablist" aria-label="Filter bookings">
            {STATUS_TABS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={tab === item.id}
                className={`tt-tab-btn ${tab === item.id ? 'is-active' : ''}`}
                onClick={() => setTab(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {loading && <div className="tt-details-skeleton" />}

        {!loading && error && (
          <div className="tt-state-box">
            <p className="tt-banner tt-banner--error">{error}</p>
            <button type="button" className="tt-btn tt-btn--primary" onClick={retryLoad}>
              Retry
            </button>
          </div>
        )}

        {!loading && !error && visibleBookings.length === 0 && (
          <div className="tt-state-box">
            <h2>No bookings in this view</h2>
            <p>Explore curated journeys across Rajasthan, Kashmir, Meghalaya, Kerala, and beyond.</p>
            <Link to="/packages" className="tt-btn tt-btn--primary">
              Explore Packages
            </Link>
          </div>
        )}

        {!loading && !error && visibleBookings.length > 0 && (
          <div className="tt-bookings-list">
            {visibleBookings.map((booking) => (
              <article key={booking.id} className="tt-booking-card">
                <div className="tt-booking-card__media">
                  <img src={booking.packageImage} alt={booking.packageName} />
                </div>

                <div className="tt-booking-card__info">
                  <div className="tt-booking-card__top">
                    <span className="tt-booking-ref">{booking.id}</span>
                    <span className={`tt-status-pill tt-status-pill--${booking.status}`}>
                      {booking.status}
                    </span>
                    {booking.isLocalPreview && (
                      <span className="tt-status-pill tt-status-pill--pending">
                        Local Demo Request
                      </span>
                    )}
                  </div>

                  <h2>
                    <Link to={`/bookings/${booking.id}`}>{booking.packageName}</Link>
                  </h2>

                  <div className="tt-booking-card__meta">
                    <span>
                      <MapPin size={13} style={{ display: 'inline', verticalAlign: '-2px' }} />{' '}
                      {booking.locationLabel}
                    </span>
                    <span>
                      <Calendar size={13} style={{ display: 'inline', verticalAlign: '-2px' }} />{' '}
                      Departure: {formatDate(booking.travelDate)}
                    </span>
                    <span>
                      <Users size={13} style={{ display: 'inline', verticalAlign: '-2px' }} />{' '}
                      {booking.numTravelers}{' '}
                      {booking.numTravelers === 1 ? 'traveller' : 'travellers'}
                    </span>
                  </div>
                </div>

                <div className="tt-booking-card__aside">
                  <span className="tt-booking-card__total">
                    {formatPrice(booking.totalAmount)}
                  </span>

                  <div className="tt-booking-card__actions">
                    {(booking.status === 'pending' || booking.status === 'confirmed') && (
                      <button
                        type="button"
                        className="tt-btn tt-btn--outline"
                        disabled={cancellingId === booking.id}
                        onClick={() => handleCancel(booking.id)}
                      >
                        {cancellingId === booking.id ? 'Cancelling...' : 'Cancel'}
                      </button>
                    )}

                    <Link to={`/bookings/${booking.id}`} className="tt-btn tt-btn--primary">
                      View Status
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

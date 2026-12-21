import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, RotateCcw } from 'lucide-react'
import { useAuth, usePreferences } from '../hooks'
import { fetchBookingHistory } from '../services/bookingService'
import './BookingsPages.css'

/**
 * Chronological Booking History archive with INR spend metrics and rebooking links.
 */
export function BookingHistoryPage() {
  const { user, isAuthenticated } = useAuth()
  const { currency, formatPrice, formatDate } = usePreferences()
  const [history, setHistory] = useState([])
  const [filterText, setFilterText] = useState('')
  const [loading, setLoading] = useState(() => Boolean(isAuthenticated && user?.id))
  const [error, setError] = useState('')
  const [reloadCount, setReloadCount] = useState(0)

  const userId = user?.id

  useEffect(() => {
    if (!isAuthenticated || !userId) return undefined
    let active = true
    fetchBookingHistory(userId)
      .then(({ items }) => {
        if (active) setHistory(items)
      })
      .catch((err) => {
        if (active) setError(err.message || 'Unable to load booking history.')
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

  const stats = useMemo(() => {
    const activeOrCompleted = history.filter((b) => b.status !== 'cancelled')
    const totalSpent = activeOrCompleted.reduce((sum, b) => sum + b.totalAmount, 0)
    const completedCount = history.filter((b) => b.status === 'completed').length
    return {
      totalBookings: history.length,
      completedCount,
      totalSpent,
    }
  }, [history])

  const filtered = useMemo(() => {
    const q = filterText.trim().toLowerCase()
    if (!q) return history
    return history.filter((item) =>
      [item.id, item.packageName, item.destination, item.status]
        .join(' ')
        .toLowerCase()
        .includes(q),
    )
  }, [history, filterText])

  if (!isAuthenticated) {
    return (
      <div className="tt-page">
        <div className="tt-container">
          <div className="tt-state-box">
            <h1>Sign in to view booking history</h1>
            <p>Access your chronological archive of completed and past reservations.</p>
            <Link to="/login?redirect=%2Fbookings%2Fhistory" className="tt-btn tt-btn--primary">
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
        <header className="tt-page-header tt-bookings-header">
          <div>
            <p className="tt-eyebrow-label" style={{ color: 'var(--color-terracotta-deep)' }}>
              Traveler Archive
            </p>
            <h1 className="tt-page-title">Booking History</h1>
          </div>

          <Link to="/bookings" className="tt-btn tt-btn--outline">
            Back to My Bookings
          </Link>
        </header>

        <div className="tt-history-stats">
          <div className="tt-stat-tile">
            <span>Total Reservations</span>
            <strong>{stats.totalBookings}</strong>
          </div>
          <div className="tt-stat-tile">
            <span>Completed Journeys</span>
            <strong>{stats.completedCount}</strong>
          </div>
          <div className="tt-stat-tile">
            <span>Total Value ({currency})</span>
            <strong>{formatPrice(stats.totalSpent)}</strong>
          </div>
        </div>

        <div className="tt-bookings-tabs">
          <label className="tt-search-box" style={{ maxWidth: '380px' }}>
            <span className="tt-sr-only">Filter history</span>
            <input
              type="search"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="Search reference ID or destination..."
              className="tt-search-box__input"
            />
          </label>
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

        {!loading && !error && filtered.length === 0 && (
          <div className="tt-state-box">
            <h2>No history entries match your search</h2>
            <Link to="/packages" className="tt-btn tt-btn--primary">
              Browse Journeys
            </Link>
          </div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <div className="tt-bookings-list">
            {filtered.map((item) => (
              <article key={item.id} className="tt-booking-card">
                <div className="tt-booking-card__media">
                  <img src={item.packageImage} alt={item.packageName} />
                </div>

                <div className="tt-booking-card__info">
                  <div className="tt-booking-card__top">
                    <span className="tt-booking-ref">{item.id}</span>
                    <span className={`tt-status-pill tt-status-pill--${item.status}`}>
                      {item.status}
                    </span>
                  </div>
                  <h2>{item.packageName}</h2>
                  <div className="tt-booking-card__meta">
                    <span>Booked on {formatDate(item.bookingDate)}</span>
                    <span>Travel date: {formatDate(item.travelDate)}</span>
                    <span>Departure: {item.departureCity}</span>
                  </div>
                </div>

                <div className="tt-booking-card__aside">
                  <span className="tt-booking-card__total">{formatPrice(item.totalAmount)}</span>
                  <div className="tt-booking-card__actions">
                    <Link
                      to={`/book/${item.packageSlug}`}
                      className="tt-btn tt-btn--outline"
                    >
                      <RotateCcw size={14} aria-hidden="true" />
                      <span>Book Again</span>
                    </Link>
                    <Link to={`/bookings/${item.id}`} className="tt-btn tt-btn--primary">
                      <span>Status</span>
                      <ArrowRight size={14} aria-hidden="true" />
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

import { useEffect, useMemo, useState } from 'react'
import { Check, Search, X } from 'lucide-react'
import { fetchAllBookings, updateBookingStatus } from '../../services/adminService'
import { formatINR, formatTravelDate } from '../../utils/formatters'
import './AdminPages.css'

const STATUS_TABS = ['All', 'Pending', 'Confirmed', 'Cancelled']

function statusPillClass(status) {
  const s = String(status || '').toLowerCase()
  if (s === 'confirmed') return 'tt-status-pill tt-status-pill--confirmed'
  if (s === 'cancelled') return 'tt-status-pill tt-status-pill--cancelled'
  return 'tt-status-pill tt-status-pill--pending'
}

/**
 * Admin Bookings Oversight & Status Update page (W3 PATCH /api/bookings/{id}/status).
 */
export function AdminBookingsPage() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState('All')
  const [query, setQuery] = useState('')
  const [updatingId, setUpdatingId] = useState(null)
  const [feedback, setFeedback] = useState({ type: '', message: '' })

  useEffect(() => {
    let active = true
    fetchAllBookings()
      .then(({ items }) => {
        if (active) setBookings(items)
      })
      .catch((err) => {
        if (active) {
          setFeedback({
            type: 'error',
            message: err.message || 'Unable to load customer bookings.',
          })
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const filteredBookings = useMemo(() => {
    const q = query.trim().toLowerCase()
    return bookings.filter((b) => {
      if (statusFilter !== 'All' && b.status !== statusFilter) return false
      if (!q) return true
      return (
        String(b.booking_id).toLowerCase().includes(q) ||
        b.package_title.toLowerCase().includes(q) ||
        b.traveler_name.toLowerCase().includes(q) ||
        b.traveler_email.toLowerCase().includes(q)
      )
    })
  }, [bookings, statusFilter, query])

  const handleStatusChange = async (bookingId, nextStatus) => {
    setUpdatingId(bookingId)
    setFeedback({ type: '', message: '' })
    try {
      const { item } = await updateBookingStatus(bookingId, nextStatus)
      setBookings((prev) =>
        prev.map((b) => (b.booking_id === bookingId ? item : b)),
      )
      setFeedback({
        type: 'success',
        message: `Booking #${bookingId} marked as ${item.status}.`,
      })
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err.message || 'Unable to update booking status.',
      })
    } finally {
      setUpdatingId(null)
    }
  }

  return (
    <div className="tt-page">
      <div className="tt-container">
        <header className="tt-page-header">
          <p className="tt-eyebrow-label" style={{ color: 'var(--color-terracotta-deep)' }}>
            Reservations &amp; Approvals
          </p>
          <h1 className="tt-page-title">Customer Bookings</h1>
        </header>

        {feedback.message && (
          <div
            className={`tt-banner mb-4 ${
              feedback.type === 'error' ? 'tt-banner--error' : 'tt-banner--success'
            }`}
            role="status"
          >
            {feedback.message}
          </div>
        )}

        <div className="tt-admin-toolbar">
          <div className="tt-admin-tabs" role="tablist" aria-label="Filter by booking status">
            {STATUS_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={statusFilter === tab}
                className={`tt-admin-tab ${statusFilter === tab ? 'is-active' : ''}`}
                onClick={() => setStatusFilter(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="tt-admin-search">
            <Search size={16} className="tt-admin-search__icon" aria-hidden="true" />
            <input
              type="search"
              className="tt-input tt-admin-search__input"
              placeholder="Search booking ID, traveler, or package..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search bookings"
            />
          </div>
        </div>

        <section className="tt-admin-panel">
          {loading ? (
            <div className="tt-admin-empty">Loading customer bookings...</div>
          ) : filteredBookings.length === 0 ? (
            <div className="tt-admin-empty">
              No bookings match the selected status or search filter.
            </div>
          ) : (
            <div className="table-responsive">
              <table className="tt-admin-table">
                <thead>
                  <tr>
                    <th>Booking ID</th>
                    <th>Package</th>
                    <th>Traveler</th>
                    <th>Travel Date</th>
                    <th>Travelers</th>
                    <th>Total Price</th>
                    <th>Status</th>
                    <th className="text-end">Update Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.map((booking) => {
                    const isBusy = updatingId === booking.booking_id
                    return (
                      <tr key={booking.booking_id}>
                        <td className="fw-semibold">#{booking.booking_id}</td>
                        <td className="fw-medium">{booking.package_title}</td>
                        <td>
                          <div>{booking.traveler_name}</div>
                          {booking.traveler_email && (
                            <div className="small text-muted">{booking.traveler_email}</div>
                          )}
                        </td>
                        <td>{formatTravelDate(booking.travel_date)}</td>
                        <td>{booking.travelers_count}</td>
                        <td className="fw-semibold">{formatINR(booking.total_price)}</td>
                        <td>
                          <span className={statusPillClass(booking.status)}>
                            {booking.status}
                          </span>
                        </td>
                        <td className="text-end">
                          <div className="d-inline-flex gap-2">
                            <button
                              type="button"
                              className="tt-btn tt-btn--primary tt-btn--sm"
                              disabled={isBusy || booking.status === 'Confirmed'}
                              onClick={() =>
                                handleStatusChange(booking.booking_id, 'Confirmed')
                              }
                            >
                              <Check size={13} aria-hidden="true" />
                              <span>Confirm</span>
                            </button>
                            <button
                              type="button"
                              className="tt-btn tt-btn--danger tt-btn--sm"
                              disabled={isBusy || booking.status === 'Cancelled'}
                              onClick={() =>
                                handleStatusChange(booking.booking_id, 'Cancelled')
                              }
                            >
                              <X size={13} aria-hidden="true" />
                              <span>Cancel</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

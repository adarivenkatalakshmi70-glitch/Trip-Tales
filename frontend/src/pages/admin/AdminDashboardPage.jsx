import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CalendarCheck,
  Check,
  Clock,
  IndianRupee,
  Package,
  Plus,
  X,
} from 'lucide-react'
import {
  fetchAdminPackages,
  fetchAllBookings,
  updateBookingStatus,
} from '../../services/adminService'
import { formatINR, formatTravelDate } from '../../utils/formatters'
import './AdminPages.css'

function statusPillClass(status) {
  const s = String(status || '').toLowerCase()
  if (s === 'confirmed') return 'tt-status-pill tt-status-pill--confirmed'
  if (s === 'cancelled') return 'tt-status-pill tt-status-pill--cancelled'
  return 'tt-status-pill tt-status-pill--pending'
}

/**
 * Admin Dashboard Overview: KPIs, recent customer bookings, and quick actions.
 */
export function AdminDashboardPage() {
  const [packages, setPackages] = useState([])
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatingId, setUpdatingId] = useState(null)

  const loadOverview = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const [pkgRes, bookRes] = await Promise.all([
        fetchAdminPackages(),
        fetchAllBookings(),
      ])
      setPackages(pkgRes.items)
      setBookings(bookRes.items)
    } catch (err) {
      setError(err.message || 'Unable to load dashboard metrics.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadOverview()
  }, [loadOverview])

  const stats = useMemo(() => {
    const pendingCount = bookings.filter((b) => b.status === 'Pending').length
    const confirmedRevenue = bookings
      .filter((b) => b.status === 'Confirmed')
      .reduce((sum, b) => sum + (Number(b.total_price) || 0), 0)

    return {
      totalPackages: packages.length,
      totalBookings: bookings.length,
      pendingCount,
      confirmedRevenue,
    }
  }, [packages, bookings])

  const handleQuickStatus = async (bookingId, nextStatus) => {
    setUpdatingId(bookingId)
    setError('')
    try {
      const { item } = await updateBookingStatus(bookingId, nextStatus)
      setBookings((prev) =>
        prev.map((b) => (b.booking_id === bookingId ? item : b)),
      )
    } catch (err) {
      setError(err.message || 'Failed to update booking status.')
    } finally {
      setUpdatingId(null)
    }
  }

  const recentBookings = bookings.slice(0, 6)

  return (
    <div className="tt-page">
      <div className="tt-container">
        <header className="tt-page-header d-flex flex-wrap justify-content-between align-items-end gap-3">
          <div>
            <p className="tt-eyebrow-label" style={{ color: 'var(--color-terracotta-deep)' }}>
              Agency Operations
            </p>
            <h1 className="tt-page-title">Admin Overview</h1>
          </div>

          <div className="d-flex flex-wrap gap-2">
            <Link to="/admin/bookings" className="tt-btn tt-btn--outline">
              <span>Review All Bookings</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link to="/admin/packages?new=1" className="tt-btn tt-btn--primary">
              <Plus size={15} aria-hidden="true" />
              <span>Add Package</span>
            </Link>
          </div>
        </header>

        {error && (
          <div className="tt-banner tt-banner--error mb-4" role="alert">
            {error}
          </div>
        )}

        <div className="row g-3 mb-4">
          <div className="col-sm-6 col-xl-3">
            <div className="tt-kpi-card">
              <div className="tt-kpi-card__top">
                <span className="tt-eyebrow-label">Active Packages</span>
                <span className="tt-kpi-card__icon">
                  <Package size={18} aria-hidden="true" />
                </span>
              </div>
              <div className="tt-kpi-card__value">
                {loading ? '—' : stats.totalPackages}
              </div>
            </div>
          </div>

          <div className="col-sm-6 col-xl-3">
            <div className="tt-kpi-card">
              <div className="tt-kpi-card__top">
                <span className="tt-eyebrow-label">Total Bookings</span>
                <span className="tt-kpi-card__icon">
                  <CalendarCheck size={18} aria-hidden="true" />
                </span>
              </div>
              <div className="tt-kpi-card__value">
                {loading ? '—' : stats.totalBookings}
              </div>
            </div>
          </div>

          <div className="col-sm-6 col-xl-3">
            <div className="tt-kpi-card tt-kpi-card--highlight">
              <div className="tt-kpi-card__top">
                <span className="tt-eyebrow-label">Pending Approvals</span>
                <span className="tt-kpi-card__icon">
                  <Clock size={18} aria-hidden="true" />
                </span>
              </div>
              <div className="tt-kpi-card__value">
                {loading ? '—' : stats.pendingCount}
              </div>
            </div>
          </div>

          <div className="col-sm-6 col-xl-3">
            <div className="tt-kpi-card">
              <div className="tt-kpi-card__top">
                <span className="tt-eyebrow-label">Confirmed Revenue</span>
                <span className="tt-kpi-card__icon">
                  <IndianRupee size={18} aria-hidden="true" />
                </span>
              </div>
              <div className="tt-kpi-card__value">
                {loading ? '—' : formatINR(stats.confirmedRevenue)}
              </div>
            </div>
          </div>
        </div>

        <section className="tt-admin-panel" aria-labelledby="recent-bookings-heading">
          <div className="tt-admin-panel__header">
            <div>
              <h2 id="recent-bookings-heading" style={{ fontSize: '1.65rem' }}>
                Recent Customer Bookings
              </h2>
              <p className="small">
                Approve pending reservations or review upcoming travel dates.
              </p>
            </div>
            <Link to="/admin/bookings" className="tt-btn tt-btn--secondary tt-btn--sm">
              View All ({bookings.length})
            </Link>
          </div>

          {loading ? (
            <div className="tt-admin-empty">Loading recent bookings...</div>
          ) : recentBookings.length === 0 ? (
            <div className="tt-admin-empty">No bookings recorded yet.</div>
          ) : (
            <div className="table-responsive">
              <table className="tt-admin-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Package</th>
                    <th>Traveler</th>
                    <th>Travel Date</th>
                    <th>Guests</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th className="text-end">Quick Action</th>
                  </tr>
                </thead>
                <tbody>
                  {recentBookings.map((booking) => {
                    const isBusy = updatingId === booking.booking_id
                    return (
                      <tr key={booking.booking_id}>
                        <td className="fw-semibold">#{booking.booking_id}</td>
                        <td>{booking.package_title}</td>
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
                          {booking.status === 'Pending' ? (
                            <div className="d-inline-flex gap-2">
                              <button
                                type="button"
                                className="tt-btn tt-btn--primary tt-btn--sm"
                                disabled={isBusy}
                                onClick={() =>
                                  handleQuickStatus(booking.booking_id, 'Confirmed')
                                }
                              >
                                <Check size={13} aria-hidden="true" />
                                <span>Confirm</span>
                              </button>
                              <button
                                type="button"
                                className="tt-btn tt-btn--danger tt-btn--sm"
                                disabled={isBusy}
                                onClick={() =>
                                  handleQuickStatus(booking.booking_id, 'Cancelled')
                                }
                              >
                                <X size={13} aria-hidden="true" />
                                <span>Cancel</span>
                              </button>
                            </div>
                          ) : (
                            <span className="small text-muted">Updated</span>
                          )}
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

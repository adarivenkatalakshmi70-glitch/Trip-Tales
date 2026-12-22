import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { ShieldAlert } from 'lucide-react'
import { useAuth } from '../../hooks'

/**
 * Protects W5 Admin routes. Redirects unauthenticated visitors to /admin/login
 * and blocks non-admin roles with an editorial access-denied notice.
 */
export function AdminRouteGuard() {
  const { isAuthenticated, isAdmin, user, logout } = useAuth()
  const location = useLocation()

  if (!isAuthenticated) {
    const redirect = encodeURIComponent(`${location.pathname}${location.search}`)
    return <Navigate to={`/admin/login?redirect=${redirect}`} replace />
  }

  if (!isAdmin) {
    return (
      <div className="tt-page">
        <div className="tt-container">
          <div className="tt-admin-denied">
            <ShieldAlert size={36} strokeWidth={1.5} aria-hidden="true" />
            <p className="tt-eyebrow-label" style={{ color: 'var(--color-terracotta-deep)' }}>
              Restricted Workspace
            </p>
            <h1>Administrator access required</h1>
            <p>
              Signed in as <strong>{user?.email}</strong> ({user?.role}). Only agency
              administrators can manage tour packages and approve bookings.
            </p>
            <div className="d-flex flex-wrap gap-2 justify-content-center mt-2">
              <button
                type="button"
                className="tt-btn tt-btn--primary"
                onClick={logout}
              >
                Sign out &amp; switch account
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return <Outlet />
}

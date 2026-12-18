import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  CalendarCheck,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  UserCheck,
  X,
} from 'lucide-react'
import { useAuth } from '../../hooks'
import './AdminLayout.css'

const ADMIN_LINKS = [
  { label: 'Overview', to: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Packages', to: '/admin/packages', icon: Package },
  { label: 'Bookings', to: '/admin/bookings', icon: CalendarCheck },
]

/**
 * Shared editorial shell for all W5 Admin Dashboard views.
 */
export function AdminLayout() {
  const { user, authMode, logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()

  const handleLogout = () => {
    setMobileOpen(false)
    logout()
    navigate('/admin/login')
  }

  return (
    <div className="tt-admin-shell">
      <header className="tt-admin-nav">
        <div className="tt-admin-nav__inner tt-container">
          <NavLink to="/admin" className="tt-admin-brand" aria-label="Trip Tales Admin Home">
            <span className="tt-admin-brand__dot" aria-hidden="true" />
            <span className="tt-admin-brand__wordmark">Trip Tales</span>
            <span className="tt-admin-brand__badge">Admin Desk</span>
          </NavLink>

          <nav className="tt-admin-nav__links" aria-label="Admin Navigation">
            {ADMIN_LINKS.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `tt-admin-nav__link ${isActive ? 'is-active' : ''}`
                  }
                >
                  <Icon size={15} strokeWidth={1.85} aria-hidden="true" />
                  <span>{item.label}</span>
                </NavLink>
              )
            })}
          </nav>

          <div className="tt-admin-nav__actions">
            <span className="tt-admin-mode-pill" title="Active data source mode">
              {authMode === 'api' ? 'Django API' : 'Local Preview'}
            </span>

            <span className="tt-admin-user-chip">
              <UserCheck size={15} strokeWidth={1.85} aria-hidden="true" />
              <span>{user?.name || 'Admin'}</span>
            </span>

            <button
              type="button"
              className="tt-admin-signout"
              onClick={handleLogout}
              aria-label="Sign out"
              title="Sign out"
            >
              <LogOut size={15} strokeWidth={1.8} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="tt-admin-menu-btn"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((open) => !open)}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="tt-admin-drawer">
            <div className="tt-container d-flex flex-column gap-2">
              {ADMIN_LINKS.map((item) => {
                const Icon = item.icon
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `tt-admin-nav__link ${isActive ? 'is-active' : ''}`
                    }
                  >
                    <Icon size={15} strokeWidth={1.85} aria-hidden="true" />
                    <span>{item.label}</span>
                  </NavLink>
                )
              })}
              <div className="pt-2 mt-1 border-top d-flex align-items-center justify-content-between">
                <span className="small text-muted">
                  Signed in as <strong>{user?.name}</strong>
                </span>
                <button
                  type="button"
                  className="tt-btn tt-btn--outline tt-btn--sm"
                  onClick={handleLogout}
                >
                  Sign Out
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="tt-admin-main">
        <Outlet />
      </main>

      <footer className="tt-admin-footer">
        <div className="tt-container d-flex flex-wrap justify-content-between align-items-center gap-2">
          <span>Trip Tales India · Agency Administration Workspace (W5)</span>
          <span>Editorial Design System · React + Bootstrap + Django REST</span>
        </div>
      </footer>
    </div>
  )
}

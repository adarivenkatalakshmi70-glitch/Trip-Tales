import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, LogOut, Menu, User, X } from 'lucide-react'
import { useAuth, useSmoothScroll } from '../../hooks'
import { MOTION_EASE, SPRING_PRESETS } from '../motion/motionPresets'
import './Navbar.css'

const PRIMARY_LINKS = [
  { label: 'Explore Journeys', to: '/packages' },
  { label: 'India', to: '/packages?region=india' },
  { label: 'International', to: '/packages?region=international' },
  { label: 'My Bookings', to: '/bookings' },
]

/**
 * Editorial light-cream navigation bar shared across all W4 traveler routes.
 */
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { user, isAuthenticated, isAdmin, logout } = useAuth()
  const links = isAdmin ? [...PRIMARY_LINKS, { label: 'Admin', to: '/admin' }] : PRIMARY_LINKS
  const location = useLocation()
  const navigate = useNavigate()

  useSmoothScroll(({ scroll }) => {
    const next = scroll > 32
    setIsScrolled((prev) => (prev === next ? prev : next))
  })

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const isLinkActive = (to) => {
    if (to === '/packages') {
      return location.pathname === '/packages' && !location.search.includes('region=')
    }
    if (to.includes('?')) {
      return `${location.pathname}${location.search}` === to
    }
    return location.pathname.startsWith(to)
  }

  const handleLogout = async () => {
    setMobileOpen(false)
    await logout()
    navigate('/')
  }

  return (
    <header className={`tt-nav ${isScrolled ? 'tt-nav--scrolled' : ''}`}>
      <div className="tt-nav__inner tt-container">
        <Link to="/" className="tt-nav__brand" aria-label="Trip Tales India Home">
          <span className="tt-nav__dot" aria-hidden="true" />
          <span className="tt-nav__wordmark">Trip Tales</span>
          <span className="tt-nav__origin">India</span>
        </Link>

        <nav className="tt-nav__links" aria-label="Primary Navigation">
          {links.map((item) => {
            const active = isLinkActive(item.to)
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`tt-nav__link ${active ? 'is-active' : ''}`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="tt-nav__actions">
          {isAuthenticated ? (
            <div className="tt-nav__auth-group">
              <NavLink
                to="/bookings/history"
                className={({ isActive }) =>
                  `tt-nav__user-link ${isActive ? 'is-active' : ''}`
                }
              >
                <User size={14} strokeWidth={1.85} aria-hidden="true" />
                <span>{user?.full_name?.split(' ')[0] || user?.username}</span>
              </NavLink>
              <button
                type="button"
                className="tt-nav__signout"
                onClick={handleLogout}
                aria-label="Sign out"
                title="Sign out"
              >
                <LogOut size={15} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          ) : (
            <Link to="/login" className="tt-nav__signin">
              Sign in
            </Link>
          )}

          <Link to="/packages" className="tt-nav__cta">
            <span>Plan a Trip</span>
            <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
          </Link>

          <motion.button
            type="button"
            className="tt-nav__menu-btn"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
            whileTap={{ scale: 0.92 }}
            transition={SPRING_PRESETS.snappy}
          >
            {mobileOpen ? <X size={20} strokeWidth={1.65} /> : <Menu size={20} strokeWidth={1.65} />}
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="tt-nav__drawer"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.26, ease: MOTION_EASE }}
          >
            <div className="tt-nav__drawer-inner tt-container">
              <div className="tt-nav__drawer-links">
                {links.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="tt-nav__drawer-link"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  to="/bookings/history"
                  className="tt-nav__drawer-link"
                  onClick={() => setMobileOpen(false)}
                >
                  Booking History
                </Link>
              </div>

              <div className="tt-nav__drawer-actions">
                {isAuthenticated ? (
                  <button
                    type="button"
                    className="tt-btn tt-btn--outline"
                    onClick={handleLogout}
                  >
                    Sign out ({user?.username})
                  </button>
                ) : (
                  <div className="tt-nav__drawer-auth-row">
                    <Link
                      to="/login"
                      className="tt-btn tt-btn--outline"
                      onClick={() => setMobileOpen(false)}
                    >
                      Sign in
                    </Link>
                    <Link
                      to="/register"
                      className="tt-btn tt-btn--primary"
                      onClick={() => setMobileOpen(false)}
                    >
                      Register
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

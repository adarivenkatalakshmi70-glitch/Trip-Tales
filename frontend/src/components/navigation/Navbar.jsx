import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import {
  Bookmark,
  ChevronDown,
  History,
  LogOut,
  Menu,
  Scale,
  Ticket,
  User,
  X,
} from 'lucide-react'
import { useAuth, useCompare, usePreferences, useSmoothScroll, useWishlist } from '../../hooks'
import { MOTION_EASE, SPRING_PRESETS } from '../motion/motionPresets'
import { PreferencesPopover } from './PreferencesPopover'
import './Navbar.css'

const PRIMARY_LINKS = [
  { key: 'nav.destinations', label: 'Explore Destinations', to: '/destinations' },
  { key: 'nav.packages', label: 'Packages', to: '/packages' },
  { key: 'nav.planner', label: 'Trip Planner', to: '/planner' },
  { key: 'nav.bookings', label: 'Bookings', to: '/bookings' },
]

/**
 * Clean, calm editorial navigation bar with visible Login/Sign Up when logged out
 * and structured Account menu when authenticated.
 */
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpenRoute, setMobileOpenRoute] = useState(null)
  const [accountOpen, setAccountOpen] = useState(false)
  const accountRef = useRef(null)

  const { user, isAuthenticated, isAdmin, logout } = useAuth()
  const links = isAdmin
    ? [...PRIMARY_LINKS, { key: 'nav.admin', label: 'Admin', to: '/admin' }]
    : PRIMARY_LINKS
  const { totalCount } = useWishlist()
  const { compareCount } = useCompare()
  const { t } = usePreferences()
  const location = useLocation()
  const navigate = useNavigate()

  const routeKey = `${location.pathname}${location.search}`
  const mobileOpen = mobileOpenRoute === routeKey
  const setMobileOpen = (updater) => {
    setMobileOpenRoute((prev) => {
      const currentlyOpen = prev === routeKey
      const nextOpen = typeof updater === 'function' ? updater(currentlyOpen) : updater
      return nextOpen ? routeKey : null
    })
  }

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

  useEffect(() => {
    if (!accountOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setAccountOpen(false)
    }
    const onClickOutside = (event) => {
      if (accountRef.current && !accountRef.current.contains(event.target)) {
        setAccountOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onClickOutside)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onClickOutside)
    }
  }, [accountOpen])

  const isLinkActive = (to) => {
    if (to === '/destinations') {
      return (
        location.pathname.startsWith('/destinations') ||
        location.pathname.startsWith('/attractions')
      )
    }
    if (to === '/packages') {
      return location.pathname.startsWith('/packages') || location.pathname === '/compare'
    }
    return location.pathname.startsWith(to)
  }

  const handleLogout = async () => {
    setMobileOpen(false)
    setAccountOpen(false)
    await logout()
    navigate('/')
  }

  const displayFirstName =
    (user?.name || user?.full_name)?.split(' ')[0] || user?.email?.split('@')[0] || 'Account'

  return (
    <>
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
                {t(item.key, item.label)}
              </Link>
            )
          })}
        </nav>

        <div className="tt-nav__actions">
          <PreferencesPopover />

          <Link
            to="/saved"
            className={`tt-nav__saved ${location.pathname === '/saved' ? 'is-active' : ''}`}
            aria-label="Saved destinations and attractions"
            title="Saved Wishlist"
          >
            <Bookmark
              size={14}
              strokeWidth={1.85}
              fill={totalCount > 0 ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
            {totalCount > 0 && <span className="tt-nav__saved-dot" aria-hidden="true" />}
          </Link>

          {isAuthenticated ? (
            <div ref={accountRef} className="tt-nav__account-wrap">
              <button
                type="button"
                onClick={() => setAccountOpen((v) => !v)}
                aria-expanded={accountOpen}
                className={`tt-nav__account-btn ${accountOpen ? 'is-open' : ''}`}
              >
                <User size={14} strokeWidth={1.85} aria-hidden="true" />
                <span>{displayFirstName}</span>
                <ChevronDown size={13} strokeWidth={1.85} aria-hidden="true" />
              </button>

              <AnimatePresence>
                {accountOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: MOTION_EASE }}
                    className="tt-nav__account-menu"
                  >
                    <div className="tt-nav__account-head">
                      <strong>{user?.name || user?.full_name || 'Traveler'}</strong>
                      <span>{user?.email || 'Traveler Account'}</span>
                    </div>

                    <div className="tt-nav__account-list">
                      <Link to="/bookings" onClick={() => setAccountOpen(false)}>
                        <Ticket size={14} />
                        <span>My Bookings</span>
                      </Link>
                      <Link to="/bookings/history" onClick={() => setAccountOpen(false)}>
                        <History size={14} />
                        <span>Booking History</span>
                      </Link>
                      <Link to="/saved" onClick={() => setAccountOpen(false)}>
                        <Bookmark size={14} />
                        <span>Saved Wishlist</span>
                      </Link>
                      {compareCount > 0 && (
                        <Link to="/compare" onClick={() => setAccountOpen(false)}>
                          <Scale size={14} />
                          <span>Compare Journeys</span>
                        </Link>
                      )}
                    </div>

                    <button
                      type="button"
                      className="tt-nav__account-logout"
                      onClick={handleLogout}
                    >
                      <LogOut size={14} />
                      <span>Sign Out</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div className="tt-nav__guest-actions">
              <Link to="/login" className="tt-nav__signin">
                {t('nav.login', 'Login')}
              </Link>
              <Link to="/register" className="tt-nav__cta">
                <span>{t('nav.signup', 'Sign Up')}</span>
              </Link>
            </div>
          )}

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
      </header>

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
                    className={`tt-nav__drawer-link ${isLinkActive(item.to) ? 'is-active' : ''}`}
                    onClick={() => setMobileOpen(false)}
                  >
                    {t(item.key, item.label)}
                  </Link>
                ))}
                <Link
                  to="/saved"
                  className="tt-nav__drawer-link"
                  onClick={() => setMobileOpen(false)}
                >
                  {t('nav.saved', 'Saved Wishlist')}
                </Link>
                <Link
                  to="/bookings/history"
                  className="tt-nav__drawer-link"
                  onClick={() => setMobileOpen(false)}
                >
                  Booking History
                </Link>
              </div>

              <PreferencesPopover inlineMode />

              <div className="tt-nav__drawer-actions">
                {isAuthenticated ? (
                  <div className="tt-nav__drawer-auth-info">
                    <p>
                      Signed in as{' '}
                      <strong>
                        {user?.name || user?.full_name || user?.username || user?.email || 'Traveler'}
                      </strong>
                    </p>
                    <button
                      type="button"
                      className="tt-btn tt-btn--outline"
                      onClick={handleLogout}
                    >
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <div className="tt-nav__drawer-auth-row">
                    <Link
                      to="/login"
                      className="tt-btn tt-btn--outline"
                      onClick={() => setMobileOpen(false)}
                    >
                      Login
                    </Link>
                    <Link
                      to="/register"
                      className="tt-btn tt-btn--primary"
                      onClick={() => setMobileOpen(false)}
                    >
                      Sign Up
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

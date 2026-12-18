import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Lock, ShieldCheck } from 'lucide-react'
import { useAuth } from '../../hooks'
import { DEMO_ADMIN_CREDENTIALS } from '../../services/authService'
import './AdminPages.css'

/**
 * Dedicated Admin Sign-In page matching W4's editorial authentication aesthetic.
 */
export function AdminLoginPage() {
  const { login, isAuthenticated, isAdmin } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const params = new URLSearchParams(location.search)
  const redirectTo = params.get('redirect') || '/admin'

  if (isAuthenticated && isAdmin) {
    return <Navigate to={redirectTo} replace />
  }

  const handleFillDemo = () => {
    setEmail(DEMO_ADMIN_CREDENTIALS.email)
    setPassword(DEMO_ADMIN_CREDENTIALS.password)
    setError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (!email.trim() || !password) {
      setError('Please enter both your admin email and password.')
      return
    }

    setSubmitting(true)
    try {
      const result = await login({ email, password })
      if (result.user?.role !== 'admin') {
        setError('This account does not have administrator privileges.')
        return
      }
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setError(err.message || 'Invalid email or password.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="tt-admin-login-page">
      <div className="tt-admin-login-card">
        <div className="mb-4">
          <div className="d-inline-flex align-items-center gap-2 mb-2">
            <ShieldCheck
              size={16}
              style={{ color: 'var(--color-terracotta-deep)' }}
              aria-hidden="true"
            />
            <span
              className="tt-eyebrow-label"
              style={{ color: 'var(--color-terracotta-deep)' }}
            >
              Trip Tales India · Admin Desk
            </span>
          </div>
          <h1 style={{ fontSize: '2.35rem' }}>Administrator Sign In</h1>
          <p className="mt-1 small">
            Manage curated tour packages, departures, and live customer reservations.
          </p>
        </div>

        <div className="tt-admin-demo-box mb-3">
          <div>
            <strong>Preview Admin:</strong> {DEMO_ADMIN_CREDENTIALS.email}
          </div>
          <button
            type="button"
            className="tt-btn tt-btn--secondary tt-btn--sm"
            onClick={handleFillDemo}
          >
            Fill Demo
          </button>
        </div>

        {error && (
          <div className="tt-banner tt-banner--error mb-3" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="d-flex flex-column gap-3">
          <div className="tt-field">
            <label htmlFor="admin-email" className="tt-field__label">
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              autoComplete="email"
              className="tt-input"
              placeholder="admin@triptales.in"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="tt-field">
            <label htmlFor="admin-password" className="tt-field__label">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              className="tt-input"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="tt-btn tt-btn--primary w-100 mt-1"
            disabled={submitting}
          >
            <Lock size={14} aria-hidden="true" />
            <span>{submitting ? 'Signing In...' : 'Enter Admin Dashboard'}</span>
          </button>
        </form>
      </div>
    </div>
  )
}

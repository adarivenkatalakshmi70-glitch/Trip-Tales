import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import destRajasthanImg from '../assets/dest-rajasthan.jpg'
import { useAuth } from '../hooks'
import { DEMO_CREDENTIALS } from '../services/authService'
import './AuthPages.css'

/**
 * Traveler Sign In page connected to W2 authService.
 */
export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const redirectTarget = searchParams.get('redirect') || '/bookings'

  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [fieldErrors, setFieldErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const validate = () => {
    const errs = {}
    if (!identifier.trim()) errs.identifier = 'Enter your email address or username.'
    if (!password) errs.password = 'Enter your password.'
    setFieldErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitError('')
    if (!validate()) return

    setSubmitting(true)
    try {
      await login({ identifier: identifier.trim(), password })
      navigate(redirectTarget, { replace: true })
    } catch (err) {
      setSubmitError(err.message || 'Sign in failed.')
    } finally {
      setSubmitting(false)
    }
  }

  const fillDemoAccount = () => {
    setIdentifier(DEMO_CREDENTIALS.email)
    setPassword(DEMO_CREDENTIALS.password)
    setFieldErrors({})
    setSubmitError('')
  }

  return (
    <div className="tt-auth-page">
      <div className="tt-container">
        <div className="tt-auth-shell">
          <div className="tt-auth-visual">
            <img
              src={destRajasthanImg}
              alt="Indian travelers walking across golden dunes toward Jaisalmer Fort"
              className="tt-auth-visual__img"
            />
            <div className="tt-auth-visual__scrim" />
            <div className="tt-auth-visual__caption">
              <span>Trip Tales India · Kolkata</span>
              <h2>Your journeys, itineraries &amp; departures in one place.</h2>
            </div>
          </div>

          <div className="tt-auth-form-col">
            <div className="tt-auth-head">
              <p className="tt-eyebrow-label" style={{ color: 'var(--color-terracotta-deep)' }}>
                Traveler Desk
              </p>
              <h1>Welcome back</h1>
              <p>
                Sign in to manage upcoming departures, check booking status, or plan your
                next route.
              </p>
            </div>

            {submitError && (
              <div className="tt-banner tt-banner--error" role="alert">
                {submitError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="tt-auth-form" noValidate>
              <label className="tt-field">
                <span className="tt-field__label">Email or Username</span>
                <input
                  type="text"
                  autoComplete="username"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="work.nirmalyaraja@gmail.com"
                  className={`tt-input ${fieldErrors.identifier ? 'tt-input--error' : ''}`}
                />
                {fieldErrors.identifier && (
                  <span className="tt-field__error">{fieldErrors.identifier}</span>
                )}
              </label>

              <label className="tt-field">
                <span className="tt-field__label">Password</span>
                <div className="tt-password-wrap">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className={`tt-input ${fieldErrors.password ? 'tt-input--error' : ''}`}
                  />
                  <button
                    type="button"
                    className="tt-password-toggle"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
                {fieldErrors.password && (
                  <span className="tt-field__error">{fieldErrors.password}</span>
                )}
              </label>

              <button
                type="submit"
                className="tt-btn tt-btn--primary tt-auth-submit"
                disabled={submitting}
              >
                {submitting ? 'Signing in...' : 'Sign In'}
              </button>
            </form>

            <div className="tt-demo-box">
              <span>
                <strong>Example account:</strong> {DEMO_CREDENTIALS.email}
              </span>
              <button type="button" onClick={fillDemoAccount}>
                Use example login
              </button>
            </div>

            <p className="tt-auth-switch">
              New to Trip Tales India?{' '}
              <Link
                to={
                  redirectTarget !== '/bookings'
                    ? `/register?redirect=${encodeURIComponent(redirectTarget)}`
                    : '/register'
                }
              >
                Create a traveler account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

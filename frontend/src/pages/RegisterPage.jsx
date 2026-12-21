import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import destKeralaImg from '../assets/dest-kerala.jpg'
import { useAuth } from '../hooks'
import './AuthPages.css'

const INDIAN_HUBS = [
  'Kolkata',
  'New Delhi',
  'Mumbai',
  'Bengaluru',
  'Hyderabad',
  'Chennai',
  'Pune',
  'Ahmedabad',
]

/**
 * Traveler Registration page with editable demo defaults for Nirmalya Raja.
 */
export function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const redirectTarget = searchParams.get('redirect') || '/packages'

  const [form, setForm] = useState({
    fullName: 'Nirmalya Raja',
    username: 'nirmalya_travels',
    email: 'work.nirmalyaraja@gmail.com',
    phone: '9932218464',
    city: 'Kolkata',
    password: '',
    confirmPassword: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [fieldErrors, setFieldErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const clearDefaults = () => {
    setForm({
      fullName: '',
      username: '',
      email: '',
      phone: '',
      city: 'Kolkata',
      password: '',
      confirmPassword: '',
    })
    setFieldErrors({})
    setSubmitError('')
  }

  const validate = () => {
    const errs = {}
    if (!form.fullName.trim()) errs.fullName = 'Please enter your full name.'
    if (form.username.trim().length < 3) {
      errs.username = 'Username must be at least 3 characters.'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errs.email = 'Enter a valid email address.'
    }
    if (form.phone.trim() && !/^[6-9]\d{9}$/.test(form.phone.trim())) {
      errs.phone = 'Enter a valid 10-digit Indian mobile number.'
    }
    if (form.password.length < 8) {
      errs.password = 'Password must be at least 8 characters.'
    }
    if (form.confirmPassword !== form.password) {
      errs.confirmPassword = 'Passwords do not match.'
    }
    setFieldErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitError('')
    if (!validate()) return

    setSubmitting(true)
    try {
      await register({
        fullName: form.fullName,
        username: form.username,
        email: form.email,
        phone: form.phone,
        city: form.city,
        password: form.password,
      })
      navigate(redirectTarget, { replace: true })
    } catch (err) {
      setSubmitError(err.message || 'Registration failed.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="tt-auth-page">
      <div className="tt-container">
        <div className="tt-auth-shell">
          <div className="tt-auth-visual">
            <img
              src={destKeralaImg}
              alt="Traditional timber kettuvallam gliding along Alleppey backwaters"
              className="tt-auth-visual__img"
            />
            <div className="tt-auth-visual__scrim" />
            <div className="tt-auth-visual__caption">
              <span>Begin With Us</span>
              <h2>Save itineraries, lock slots &amp; track every journey seamlessly.</h2>
            </div>
          </div>

          <div className="tt-auth-form-col">
            <div className="tt-auth-head">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                <p className="tt-eyebrow-label" style={{ color: 'var(--color-terracotta-deep)' }}>
                  New Traveller
                </p>
                <button
                  type="button"
                  onClick={clearDefaults}
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'var(--color-forest)',
                    textDecoration: 'underline',
                  }}
                >
                  Clear example values
                </button>
              </div>
              <h1>Create your account</h1>
              <p>
                Editable example details are pre-filled below — replace any field with your
                own information to register.
              </p>
            </div>

            {submitError && (
              <div className="tt-banner tt-banner--error" role="alert">
                {submitError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="tt-auth-form" noValidate>
              <div className="tt-auth-row">
                <label className="tt-field">
                  <span className="tt-field__label">Full Name</span>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="Your full name"
                    className={`tt-input ${fieldErrors.fullName ? 'tt-input--error' : ''}`}
                  />
                  {fieldErrors.fullName && (
                    <span className="tt-field__error">{fieldErrors.fullName}</span>
                  )}
                </label>

                <label className="tt-field">
                  <span className="tt-field__label">Username</span>
                  <input
                    type="text"
                    value={form.username}
                    onChange={(e) => updateField('username', e.target.value)}
                    placeholder="Choose a username"
                    className={`tt-input ${fieldErrors.username ? 'tt-input--error' : ''}`}
                  />
                  {fieldErrors.username && (
                    <span className="tt-field__error">{fieldErrors.username}</span>
                  )}
                </label>
              </div>

              <label className="tt-field">
                <span className="tt-field__label">Email Address</span>
                <input
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="you@example.com"
                  className={`tt-input ${fieldErrors.email ? 'tt-input--error' : ''}`}
                />
                {fieldErrors.email && (
                  <span className="tt-field__error">{fieldErrors.email}</span>
                )}
              </label>

              <div className="tt-auth-row">
                <label className="tt-field">
                  <span className="tt-field__label">Mobile (+91)</span>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="10-digit mobile number"
                    className={`tt-input ${fieldErrors.phone ? 'tt-input--error' : ''}`}
                  />
                  {fieldErrors.phone && (
                    <span className="tt-field__error">{fieldErrors.phone}</span>
                  )}
                </label>

                <label className="tt-field">
                  <span className="tt-field__label">Departure City</span>
                  <select
                    value={form.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    className="tt-select"
                  >
                    {INDIAN_HUBS.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="tt-auth-row">
                <label className="tt-field">
                  <span className="tt-field__label">Password</span>
                  <div className="tt-password-wrap">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={form.password}
                      onChange={(e) => updateField('password', e.target.value)}
                      placeholder="Min 8 characters"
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

                <label className="tt-field">
                  <span className="tt-field__label">Confirm Password</span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={form.confirmPassword}
                    onChange={(e) => updateField('confirmPassword', e.target.value)}
                    placeholder="Repeat password"
                    className={`tt-input ${fieldErrors.confirmPassword ? 'tt-input--error' : ''}`}
                  />
                  {fieldErrors.confirmPassword && (
                    <span className="tt-field__error">{fieldErrors.confirmPassword}</span>
                  )}
                </label>
              </div>

              <button
                type="submit"
                className="tt-btn tt-btn--primary tt-auth-submit"
                disabled={submitting}
              >
                {submitting ? 'Creating account...' : 'Create Account'}
              </button>
            </form>

            <p className="tt-auth-switch">
              Already registered?{' '}
              <Link
                to={
                  redirectTarget !== '/packages'
                    ? `/login?redirect=${encodeURIComponent(redirectTarget)}`
                    : '/login'
                }
              >
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

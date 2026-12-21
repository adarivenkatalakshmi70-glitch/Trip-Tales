import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import destKeralaImg from '../assets/dest-kerala.jpg'
import { useAuth } from '../hooks'
import './AuthPages.css'

/**
 * Traveler Registration page connected to W2 POST /api/auth/register { name, email, phone, password }.
 */
export function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const redirectTarget = searchParams.get('redirect') || '/packages'

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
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

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Please enter your full name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errs.email = 'Enter a valid email address.'
    }
    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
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
      const result = await register({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        password: form.password,
      })
      if (result.token) {
        navigate(redirectTarget, { replace: true })
      } else {
        navigate('/login', {
          replace: true,
          state: { notice: 'Account created successfully. Please sign in to continue.' },
        })
      }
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
              <p className="tt-eyebrow-label" style={{ color: 'var(--color-terracotta-deep)' }}>
                New Traveller
              </p>
              <h1>Create your account</h1>
              <p>
                Enter your details below to register for Trip Tales India departures and
                personalized itineraries.
              </p>
            </div>

            {submitError && (
              <div className="tt-banner tt-banner--error" role="alert">
                {submitError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="tt-auth-form" noValidate>
              <label className="tt-field">
                <span className="tt-field__label">Full Name</span>
                <input
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  placeholder="Enter your full name"
                  className={`tt-input ${fieldErrors.name ? 'tt-input--error' : ''}`}
                />
                {fieldErrors.name && (
                  <span className="tt-field__error">{fieldErrors.name}</span>
                )}
              </label>

              <div className="tt-auth-row">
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

                <label className="tt-field">
                  <span className="tt-field__label">Mobile Number (+91)</span>
                  <input
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="10-digit mobile number"
                    className={`tt-input ${fieldErrors.phone ? 'tt-input--error' : ''}`}
                  />
                  {fieldErrors.phone && (
                    <span className="tt-field__error">{fieldErrors.phone}</span>
                  )}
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

import { useState } from 'react'
import { X } from 'lucide-react'
import './AdminModals.css'

const EMPTY_FORM = {
  title: '',
  destination: '',
  duration_days: '5',
  price: '',
  description: '',
}

function buildInitialForm(initialData) {
  if (!initialData) return EMPTY_FORM
  return {
    title: initialData.title || '',
    destination: initialData.destination || '',
    duration_days: String(initialData.duration_days ?? 1),
    price: String(initialData.price ?? ''),
    description: initialData.description || '',
  }
}

/**
 * Modal form for creating or editing a tour package (W2 API contract).
 */
export function PackageFormModal({
  isOpen,
  initialData,
  onClose,
  onSubmit,
  submitting,
}) {
  const [form, setForm] = useState(() => buildInitialForm(initialData))
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')

  if (!isOpen) return null

  const isEditing = Boolean(initialData)

  const validate = () => {
    const next = {}
    if (!form.title.trim()) next.title = 'Package title is required.'
    else if (form.title.trim().length > 150) next.title = 'Max 150 characters.'

    if (!form.destination.trim()) next.destination = 'Destination is required.'
    else if (form.destination.trim().length > 100) next.destination = 'Max 100 characters.'

    const days = Number(form.duration_days)
    if (!Number.isInteger(days) || days < 1) {
      next.duration_days = 'Duration must be a whole number of at least 1 day.'
    }

    const priceVal = Number(form.price)
    if (!form.price || Number.isNaN(priceVal) || priceVal <= 0) {
      next.price = 'Price per person must be greater than 0.'
    }

    if (!form.description.trim()) {
      next.description = 'Description is required.'
    }

    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setServerError('')
    if (!validate()) return

    try {
      await onSubmit({
        title: form.title.trim(),
        destination: form.destination.trim(),
        duration_days: Number(form.duration_days),
        price: Number(form.price),
        description: form.description.trim(),
      })
    } catch (err) {
      if (err.fieldErrors && Object.keys(err.fieldErrors).length > 0) {
        setErrors((prev) => ({ ...prev, ...err.fieldErrors }))
      }
      setServerError(err.message || 'Unable to save package.')
    }
  }

  return (
    <div
      className="tt-modal-backdrop"
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-labelledby="pkg-modal-title"
    >
      <div className="tt-modal-card">
        <div className="tt-modal-header">
          <div>
            <p className="tt-eyebrow-label" style={{ color: 'var(--color-terracotta-deep)' }}>
              {isEditing ? 'Edit Tour Package' : 'New Tour Package'}
            </p>
            <h2 id="pkg-modal-title" className="tt-modal-title">
              {isEditing ? initialData.title : 'Create Package'}
            </h2>
          </div>
          <button
            type="button"
            className="tt-modal-close"
            onClick={onClose}
            aria-label="Close modal"
            disabled={submitting}
          >
            <X size={16} />
          </button>
        </div>

        {serverError && (
          <div className="tt-banner tt-banner--error mb-3" role="alert">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="d-flex flex-column gap-3">
          <div className="tt-field">
            <label htmlFor="pkg-title" className="tt-field__label">
              Package Title
            </label>
            <input
              id="pkg-title"
              type="text"
              maxLength={150}
              className={`tt-input ${errors.title ? 'tt-input--error' : ''}`}
              placeholder="e.g. Munnar Hills Getaway"
              value={form.title}
              onChange={handleChange('title')}
            />
            {errors.title && <span className="tt-field__error">{errors.title}</span>}
          </div>

          <div className="tt-field">
            <label htmlFor="pkg-destination" className="tt-field__label">
              Destination
            </label>
            <input
              id="pkg-destination"
              type="text"
              maxLength={100}
              className={`tt-input ${errors.destination ? 'tt-input--error' : ''}`}
              placeholder="e.g. Munnar, Kerala"
              value={form.destination}
              onChange={handleChange('destination')}
            />
            {errors.destination && (
              <span className="tt-field__error">{errors.destination}</span>
            )}
          </div>

          <div className="row g-3">
            <div className="col-sm-6">
              <div className="tt-field">
                <label htmlFor="pkg-duration" className="tt-field__label">
                  Duration (Days)
                </label>
                <input
                  id="pkg-duration"
                  type="number"
                  min="1"
                  step="1"
                  className={`tt-input ${errors.duration_days ? 'tt-input--error' : ''}`}
                  value={form.duration_days}
                  onChange={handleChange('duration_days')}
                />
                {errors.duration_days && (
                  <span className="tt-field__error">{errors.duration_days}</span>
                )}
              </div>
            </div>

            <div className="col-sm-6">
              <div className="tt-field">
                <label htmlFor="pkg-price" className="tt-field__label">
                  Price Per Person (₹)
                </label>
                <input
                  id="pkg-price"
                  type="number"
                  min="1"
                  step="0.01"
                  className={`tt-input ${errors.price ? 'tt-input--error' : ''}`}
                  placeholder="12500"
                  value={form.price}
                  onChange={handleChange('price')}
                />
                {errors.price && <span className="tt-field__error">{errors.price}</span>}
              </div>
            </div>
          </div>

          <div className="tt-field">
            <label htmlFor="pkg-description" className="tt-field__label">
              Description
            </label>
            <textarea
              id="pkg-description"
              rows={4}
              className={`tt-textarea ${errors.description ? 'tt-input--error' : ''}`}
              placeholder="Highlights, itinerary notes, and curated experiences..."
              value={form.description}
              onChange={handleChange('description')}
            />
            {errors.description && (
              <span className="tt-field__error">{errors.description}</span>
            )}
          </div>

          <div className="d-flex justify-content-end gap-2 pt-2">
            <button
              type="button"
              className="tt-btn tt-btn--outline"
              onClick={onClose}
              disabled={submitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="tt-btn tt-btn--primary"
              disabled={submitting}
            >
              {submitting
                ? 'Saving...'
                : isEditing
                  ? 'Save Changes'
                  : 'Create Package'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

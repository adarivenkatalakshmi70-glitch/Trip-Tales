import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  Camera,
  CheckCircle2,
  Info,
  MessageSquarePlus,
  Star,
  Trash2,
  X,
} from 'lucide-react'
import { useAuth } from '../../hooks'
import {
  compressImageForReview,
  computeRatingSummary,
  fetchAttractionReviews,
  reportAttractionReview,
  REVIEW_SORT_OPTIONS,
  sortReviews,
  submitAttractionReview,
  toggleReviewHelpful,
} from '../../services/communityService'
import { EditorialImage } from '../common/EditorialImage'
import { ReviewCard } from './ReviewCard'
import './AttractionReviewsSection.css'

const RATING_LABELS = {
  1: 'Underwhelming',
  2: 'Below Expectations',
  3: 'Worth Visiting',
  4: 'Very Good',
  5: 'Memorable Experience',
}

/**
 * Reusable community reviews & rating section for attraction detail pages.
 * Renders illustrative demo reviews + locally persisted visitor submissions until Django APIs launch.
 */
export function AttractionReviewsSection({
  id = 'reviews',
  attractionSlug,
  extraSlugs = [],
  attractionName,
  fallbackImage,
}) {
  const { user } = useAuth()

  const [reviews, setReviews] = useState([])
  const [dataMode, setDataMode] = useState('local-preview')
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  const [sortBy, setSortBy] = useState('relevant')
  const [starFilter, setStarFilter] = useState(0)

  // Submission composer state
  const [formOpen, setFormOpen] = useState(false)
  const [rating, setRating] = useState(5)
  const [hoverRating, setHoverRating] = useState(0)
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [authorName, setAuthorName] = useState(() => user?.name || user?.full_name || '')
  const [authorOrigin, setAuthorOrigin] = useState(() => user?.city || '')
  const [travelType, setTravelType] = useState('Couple')
  const [visitedWhen, setVisitedWhen] = useState('December 2026')
  const [uploadedPhotos, setUploadedPhotos] = useState([])
  const [photoError, setPhotoError] = useState('')
  const [formError, setFormError] = useState('')
  const [formSuccess, setFormSuccess] = useState('')
  const [submitting, setSubmitting] = useState(false)

  // Photo lightbox
  const [activePhoto, setActivePhoto] = useState(null)

  const extraSlugsKey = useMemo(() => extraSlugs.join('|'), [extraSlugs])

  useEffect(() => {
    let active = true
    const parsedExtras = extraSlugsKey ? extraSlugsKey.split('|') : []
    fetchAttractionReviews(attractionSlug, {
      extraSlugs: parsedExtras,
      displayName: attractionName,
    })
      .then(({ items, mode }) => {
        if (active) {
          setReviews(items)
          setDataMode(mode)
          setLoadError('')
        }
      })
      .catch((err) => {
        if (active) setLoadError(err.message || 'Unable to load community notes.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [attractionSlug, extraSlugsKey, attractionName])

  useEffect(() => {
    if (!activePhoto) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setActivePhoto(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activePhoto])

  const summary = useMemo(() => computeRatingSummary(reviews), [reviews])

  const visibleReviews = useMemo(() => {
    const filtered = starFilter ? reviews.filter((r) => Math.round(r.rating) === starFilter) : reviews
    return sortReviews(filtered, sortBy)
  }, [reviews, sortBy, starFilter])

  const handlePhotoSelect = async (event) => {
    const files = Array.from(event.target.files || [])
    event.target.value = ''
    if (files.length === 0) return

    setPhotoError('')
    const remainingSlots = 3 - uploadedPhotos.length
    if (remainingSlots <= 0) {
      setPhotoError('You can attach up to 3 photos per review.')
      return
    }

    const acceptedFiles = files.slice(0, remainingSlots)
    try {
      const processed = await Promise.all(acceptedFiles.map(compressImageForReview))
      setUploadedPhotos((prev) => [...prev, ...processed].slice(0, 3))
    } catch (err) {
      setPhotoError(err.message || 'Failed to process selected photograph.')
    }
  }

  const handleRemovePhoto = (idx) => {
    setUploadedPhotos((prev) => prev.filter((_, i) => i !== idx))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setFormError('')
    setFormSuccess('')

    if (rating < 1 || rating > 5) {
      setFormError('Please select a rating between 1 and 5 stars.')
      return
    }
    if (title.trim().length < 4) {
      setFormError('Please enter a concise headline (at least 4 characters).')
      return
    }
    if (body.trim().length < 20) {
      setFormError('Please share at least 20 characters about your experience on site.')
      return
    }

    setSubmitting(true)
    try {
      const { review, mode } = await submitAttractionReview({
        attractionSlug,
        rating,
        title,
        body,
        authorName,
        authorOrigin,
        travelType,
        visitedWhen,
        photos: uploadedPhotos,
      })

      setReviews((prev) => [review, ...prev])
      setTitle('')
      setBody('')
      setUploadedPhotos([])
      setFormOpen(false)
      setStarFilter(0)
      setFormSuccess(
        mode === 'api'
          ? 'Your review has been published to the community desk.'
          : 'Your demo review was saved locally in this browser for preview.',
      )
    } catch (err) {
      setFormError(err.message || 'Unable to submit review right now.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleToggleHelpful = useCallback(async (reviewId, currentlyVoted) => {
    const result = await toggleReviewHelpful(reviewId, currentlyVoted)
    setReviews((prev) =>
      prev.map((item) => {
        if (item.id !== reviewId) return item
        const delta = result.voted && !item.votedHelpful ? 1 : !result.voted && item.votedHelpful ? -1 : 0
        return {
          ...item,
          votedHelpful: result.voted,
          helpfulCount: Math.max(0, item.helpfulCount + delta),
        }
      }),
    )
  }, [])

  const handleSubmitReport = useCallback(async (reviewId, reportPayload) => {
    const { reportInfo } = await reportAttractionReview(reviewId, reportPayload)
    setReviews((prev) =>
      prev.map((item) => (item.id === reviewId ? { ...item, reportInfo } : item)),
    )
  }, [])

  const activeStarLabel = RATING_LABELS[hoverRating || rating]

  return (
    <section id={id} className="tt-reviews-section" aria-labelledby="community-reviews-heading">
      <div className="tt-reviews-head">
        <div>
          <p className="tt-eyebrow-label tt-reviews-kicker">Travel Community Notes</p>
          <h2 id="community-reviews-heading">Experiences at {attractionName}</h2>
        </div>

        <button
          type="button"
          onClick={() => {
            setFormOpen((v) => !v)
            setFormSuccess('')
          }}
          aria-expanded={formOpen}
          className="tt-btn tt-btn--primary"
        >
          <MessageSquarePlus size={15} strokeWidth={1.85} aria-hidden="true" />
          <span>{formOpen ? 'Close Review Form' : 'Share Experience'}</span>
        </button>
      </div>

      {/* Explicit Demo Data Disclosure */}
      <div className="tt-banner tt-banner--info tt-reviews-disclaimer" role="note">
        <Info size={16} strokeWidth={1.85} aria-hidden="true" />
        <p>
          <strong>Illustrative Demo Community Data:</strong>{' '}
          {dataMode === 'api'
            ? 'Connected to live Trip Tales reviews.'
            : 'Pre-loaded entries below are realistic demo samples for UI preview—not verified traveller testimonials. Submissions, helpful votes, and reports save locally in your browser until Django backend sync is active.'}
        </p>
      </div>

      {formSuccess && (
        <div className="tt-banner tt-banner--success tt-reviews-feedback" role="status">
          <CheckCircle2 size={16} strokeWidth={1.9} aria-hidden="true" />
          <span>{formSuccess}</span>
        </div>
      )}

      {/* Overall Rating Summary & 5-Bar Distribution */}
      <div className="tt-reviews-summary">
        <div className="tt-reviews-score-card">
          <div className="tt-reviews-score-card__value">{summary.average.toFixed(1)}</div>
          <div className="tt-reviews-score-card__stars" aria-hidden="true">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={16}
                strokeWidth={1.8}
                fill={star <= Math.round(summary.average) ? 'currentColor' : 'none'}
                className={star <= Math.round(summary.average) ? 'is-filled' : 'is-empty'}
              />
            ))}
          </div>
          <p className="tt-reviews-score-card__count">
            Based on {summary.totalCount} {dataMode === 'api' ? 'traveller' : 'demo'} note
            {summary.totalCount === 1 ? '' : 's'}
          </p>
        </div>

        <div className="tt-reviews-bars" aria-label="Rating breakdown">
          {summary.distribution.map((row) => {
            const activeBar = starFilter === row.star
            return (
              <button
                key={row.star}
                type="button"
                onClick={() => setStarFilter(activeBar ? 0 : row.star)}
                aria-pressed={activeBar}
                className={`tt-reviews-bar-row ${activeBar ? 'is-active' : ''}`}
                title={`Filter by ${row.star}-star reviews`}
              >
                <span className="tt-reviews-bar-row__label">{row.star} ★</span>
                <span className="tt-reviews-bar-row__track" aria-hidden="true">
                  <span
                    className="tt-reviews-bar-row__fill"
                    style={{ width: `${row.percentage}%` }}
                  />
                </span>
                <span className="tt-reviews-bar-row__pct">{row.percentage}%</span>
                <span className="tt-reviews-bar-row__num">{row.count}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Collapsible Traveller Review Form */}
      <AnimatePresence initial={false}>
        {formOpen && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleSubmit}
            className="tt-review-composer"
            noValidate
          >
            <div className="tt-review-composer__inner">
              <div className="tt-review-composer__header">
                <h3>Add Your Field Notes</h3>
                <p>Submissions save locally as demo preview records until backend API connection.</p>
              </div>

              {/* 1–5 Star Rating Picker */}
              <div className="tt-review-composer__rating">
                <span className="tt-field__label">Your Rating *</span>
                <div className="tt-star-picker" role="radiogroup" aria-label="Star rating">
                  {[1, 2, 3, 4, 5].map((starValue) => {
                    const active = starValue <= (hoverRating || rating)
                    return (
                      <button
                        key={starValue}
                        type="button"
                        role="radio"
                        aria-checked={rating === starValue}
                        aria-label={`${starValue} star${starValue === 1 ? '' : 's'} — ${RATING_LABELS[starValue]}`}
                        onMouseEnter={() => setHoverRating(starValue)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => setRating(starValue)}
                        className={`tt-star-picker__btn ${active ? 'is-active' : ''}`}
                      >
                        <Star
                          size={22}
                          strokeWidth={1.8}
                          fill={active ? 'currentColor' : 'none'}
                          aria-hidden="true"
                        />
                      </button>
                    )
                  })}
                  <span className="tt-star-picker__hint">
                    {hoverRating || rating} of 5 · {activeStarLabel}
                  </span>
                </div>
              </div>

              <div className="tt-review-composer__grid">
                <div className="tt-field">
                  <label htmlFor="rev-author-name" className="tt-field__label">
                    Your Name
                  </label>
                  <input
                    id="rev-author-name"
                    type="text"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="Your name"
                    className="tt-input"
                    maxLength={70}
                  />
                </div>

                <div className="tt-field">
                  <label htmlFor="rev-author-origin" className="tt-field__label">
                    Travelling From
                  </label>
                  <input
                    id="rev-author-origin"
                    type="text"
                    value={authorOrigin}
                    onChange={(e) => setAuthorOrigin(e.target.value)}
                    placeholder="City, State or Country"
                    className="tt-input"
                    maxLength={70}
                  />
                </div>

                <div className="tt-field">
                  <label htmlFor="rev-travel-type" className="tt-field__label">
                    Group Type
                  </label>
                  <select
                    id="rev-travel-type"
                    value={travelType}
                    onChange={(e) => setTravelType(e.target.value)}
                    className="tt-select"
                  >
                    <option value="Couple">Couple</option>
                    <option value="Family">Family</option>
                    <option value="Solo">Solo</option>
                    <option value="Friends">Friends</option>
                  </select>
                </div>

                <div className="tt-field">
                  <label htmlFor="rev-visited-when" className="tt-field__label">
                    Month Visited
                  </label>
                  <input
                    id="rev-visited-when"
                    type="text"
                    value={visitedWhen}
                    onChange={(e) => setVisitedWhen(e.target.value)}
                    placeholder="e.g. November 2026"
                    className="tt-input"
                    maxLength={40}
                  />
                </div>
              </div>

              <div className="tt-field">
                <label htmlFor="rev-title" className="tt-field__label">
                  Review Title *
                </label>
                <input
                  id="rev-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Summarise your experience or timing tip"
                  className="tt-input"
                  maxLength={120}
                  required
                />
              </div>

              <div className="tt-field">
                <label htmlFor="rev-body" className="tt-field__label">
                  Written Experience *
                </label>
                <textarea
                  id="rev-body"
                  rows={4}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder="Share practical notes on crowds, lighting, walking access, weather, or nearby stops..."
                  className="tt-textarea"
                  maxLength={900}
                  required
                />
              </div>

              {/* Photo Upload + Preview */}
              <div className="tt-review-photos-upload">
                <div className="tt-review-photos-upload__top">
                  <label htmlFor="rev-photo-input" className="tt-photo-upload-trigger">
                    <Camera size={16} strokeWidth={1.8} aria-hidden="true" />
                    <span>Upload Photos · {uploadedPhotos.length} of 3</span>
                  </label>
                  <input
                    id="rev-photo-input"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    onChange={handlePhotoSelect}
                    className="tt-sr-only"
                  />
                  <span className="tt-photo-upload-hint">JPG, PNG, or WebP · max 5 MB each</span>
                </div>

                {photoError && <p className="tt-field__error">{photoError}</p>}

                {uploadedPhotos.length > 0 && (
                  <div className="tt-photo-preview-row">
                    {uploadedPhotos.map((photo, idx) => (
                      <div key={`${photo.caption}-${idx}`} className="tt-photo-preview-item">
                        <img src={photo.src} alt={photo.caption} />
                        <button
                          type="button"
                          onClick={() => handleRemovePhoto(idx)}
                          className="tt-photo-preview-remove"
                          aria-label={`Remove uploaded photo ${idx + 1}`}
                        >
                          <Trash2 size={13} aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {formError && <div className="tt-banner tt-banner--error">{formError}</div>}

              <div className="tt-review-composer__actions">
                <button type="submit" disabled={submitting} className="tt-btn tt-btn--primary">
                  <span>{submitting ? 'Saving Review...' : 'Post Demo Review'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="tt-btn tt-btn--outline"
                >
                  Cancel
                </button>
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Sorting & Active Filter Bar */}
      <div className="tt-reviews-toolbar">
        <div className="tt-reviews-toolbar__count">
          <span>
            Showing {visibleReviews.length} review{visibleReviews.length === 1 ? '' : 's'}
            {starFilter > 0 ? ` (${starFilter}★ only)` : ''}
          </span>
          {starFilter > 0 && (
            <button
              type="button"
              onClick={() => setStarFilter(0)}
              className="tt-reviews-clear-filter"
            >
              Show all stars
            </button>
          )}
        </div>

        <div className="tt-reviews-sort">
          <label htmlFor="reviews-sort-select">Sort by</label>
          <select
            id="reviews-sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="tt-select"
          >
            {REVIEW_SORT_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loadError && <div className="tt-banner tt-banner--error">{loadError}</div>}

      {loading ? (
        <div className="tt-reviews-loading" aria-busy="true">
          Loading community notes…
        </div>
      ) : visibleReviews.length === 0 ? (
        <div className="tt-reviews-empty">
          <p>
            {starFilter > 0
              ? `No ${starFilter}-star entries yet for this attraction.`
              : 'Be the first to contribute field notes for this sight.'}
          </p>
          {starFilter > 0 ? (
            <button
              type="button"
              onClick={() => setStarFilter(0)}
              className="tt-btn tt-btn--outline"
            >
              Clear Star Filter
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setFormOpen(true)}
              className="tt-btn tt-btn--primary"
            >
              Write First Note
            </button>
          )}
        </div>
      ) : (
        <div className="tt-reviews-list">
          {visibleReviews.map((review) => (
            <ReviewCard
              key={review.id}
              review={review}
              fallbackImage={fallbackImage}
              onToggleHelpful={handleToggleHelpful}
              onSubmitReport={handleSubmitReport}
              onOpenPhoto={setActivePhoto}
            />
          ))}
        </div>
      )}

      {/* Photo Preview Lightbox */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            className="tt-review-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhoto(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged community photograph"
          >
            <div className="tt-review-lightbox__inner" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="tt-review-lightbox__close"
                aria-label="Close photograph"
                onClick={() => setActivePhoto(null)}
              >
                <X size={20} />
              </button>
              <div className="tt-review-lightbox__stage">
                <EditorialImage
                  src={activePhoto.src}
                  fallbackSrc={fallbackImage}
                  alt={activePhoto.caption || 'Traveller photograph'}
                  className="tt-review-lightbox__img"
                />
              </div>
              {activePhoto.caption && (
                <p className="tt-review-lightbox__caption">{activePhoto.caption}</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

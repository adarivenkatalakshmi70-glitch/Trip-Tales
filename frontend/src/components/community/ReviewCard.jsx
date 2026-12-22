import { useState } from 'react'
import { Check, Flag, Star, ThumbsUp, UserCheck } from 'lucide-react'
import { usePreferences } from '../../hooks'
import { REPORT_REASONS } from '../../services/communityService'
import { EditorialImage } from '../common/EditorialImage'
import './ReviewCard.css'

/**
 * Reusable editorial review card displaying rating stars, provenance label,
 * narrative experience, traveller photos, helpful voting, and review reporting.
 */
export function ReviewCard({
  review,
  fallbackImage,
  onToggleHelpful,
  onSubmitReport,
  onOpenPhoto,
}) {
  const { formatDate } = usePreferences()
  const [reportOpen, setReportOpen] = useState(false)
  const [reportReason, setReportReason] = useState(REPORT_REASONS[0].id)
  const [reportNotes, setReportNotes] = useState('')
  const [reportError, setReportError] = useState('')

  const formattedDate = formatDate(review.createdAt)

  const handleReportSubmit = async (event) => {
    event.preventDefault()
    setReportError('')
    try {
      await onSubmitReport(review.id, { reason: reportReason, notes: reportNotes })
      setReportOpen(false)
      setReportNotes('')
    } catch (err) {
      setReportError(err.message || 'Unable to submit report.')
    }
  }

  return (
    <article className="tt-review-card">
      <div className="tt-review-card__top">
        <div className="tt-review-card__author">
          <div className="tt-review-card__avatar" aria-hidden="true">
            {review.authorName.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="tt-review-card__name-row">
              <strong className="tt-review-card__name">{review.authorName}</strong>
              {review.isDemoSample && (
                <span className="tt-review-badge tt-review-badge--demo">Demo Sample</span>
              )}
              {review.isLocalSubmission && (
                <span className="tt-review-badge tt-review-badge--local">
                  <UserCheck size={11} aria-hidden="true" />
                  <span>Local Demo Post</span>
                </span>
              )}
            </div>
            <p className="tt-review-card__meta">
              {review.authorOrigin} · {review.travelType} · Visited {review.visitedWhen}
            </p>
          </div>
        </div>

        <div className="tt-review-card__score-col">
          <div
            className="tt-review-stars"
            role="img"
            aria-label={`Rated ${review.rating} out of 5 stars`}
          >
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={14}
                strokeWidth={1.8}
                fill={star <= review.rating ? 'currentColor' : 'none'}
                className={star <= review.rating ? 'is-filled' : 'is-empty'}
                aria-hidden="true"
              />
            ))}
            <span className="tt-review-stars__num">{review.rating}.0</span>
          </div>
          <span className="tt-review-card__date">{formattedDate}</span>
        </div>
      </div>

      {review.title && <h3 className="tt-review-card__title">{review.title}</h3>}
      <p className="tt-review-card__body">{review.body}</p>

      {review.photos?.length > 0 && (
        <div className="tt-review-card__photos" aria-label="Traveller photos">
          {review.photos.map((photo, idx) => (
            <button
              key={`${review.id}-photo-${idx}`}
              type="button"
              onClick={() => onOpenPhoto?.(photo)}
              className="tt-review-card__photo-btn"
              aria-label={`View photo: ${photo.caption || 'Traveller snapshot'}`}
            >
              <EditorialImage
                src={photo.src}
                fallbackSrc={fallbackImage}
                alt={photo.caption || 'Traveller uploaded photograph'}
              />
            </button>
          ))}
        </div>
      )}

      <div className="tt-review-card__actions">
        <button
          type="button"
          onClick={() => onToggleHelpful(review.id, review.votedHelpful)}
          aria-pressed={review.votedHelpful}
          className={`tt-review-action-btn ${review.votedHelpful ? 'is-active' : ''}`}
        >
          <ThumbsUp size={13} strokeWidth={1.85} aria-hidden="true" />
          <span>Helpful ({review.helpfulCount})</span>
        </button>

        {review.reportInfo ? (
          <span className="tt-review-reported">
            <Check size={13} strokeWidth={2} aria-hidden="true" />
            <span>Reported for moderation</span>
          </span>
        ) : (
          <button
            type="button"
            onClick={() => setReportOpen((v) => !v)}
            aria-expanded={reportOpen}
            className="tt-review-action-btn tt-review-action-btn--report"
          >
            <Flag size={13} strokeWidth={1.85} aria-hidden="true" />
            <span>Report</span>
          </button>
        )}
      </div>

      {reportOpen && !review.reportInfo && (
        <form onSubmit={handleReportSubmit} className="tt-review-report-box">
          <div className="tt-review-report-box__row">
            <label htmlFor={`report-reason-${review.id}`} className="tt-sr-only">
              Select report reason
            </label>
            <select
              id={`report-reason-${review.id}`}
              value={reportReason}
              onChange={(e) => setReportReason(e.target.value)}
              className="tt-select"
            >
              {REPORT_REASONS.map((reason) => (
                <option key={reason.id} value={reason.id}>
                  {reason.label}
                </option>
              ))}
            </select>

            <input
              type="text"
              value={reportNotes}
              onChange={(e) => setReportNotes(e.target.value)}
              placeholder="Optional note for community moderators..."
              className="tt-input"
              maxLength={180}
            />
          </div>

          {reportError && <p className="tt-field__error">{reportError}</p>}

          <div className="tt-review-report-box__btns">
            <button type="submit" className="tt-btn tt-btn--primary tt-review-report-submit">
              Submit Report
            </button>
            <button
              type="button"
              onClick={() => setReportOpen(false)}
              className="tt-btn tt-btn--outline tt-review-report-cancel"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </article>
  )
}

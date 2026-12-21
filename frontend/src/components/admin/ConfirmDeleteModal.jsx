import { AlertTriangle, X } from 'lucide-react'
import './AdminModals.css'

/**
 * Confirmation modal before soft-deleting a tour package.
 */
export function ConfirmDeleteModal({
  pkg,
  onClose,
  onConfirm,
  submitting,
}) {
  if (!pkg) return null

  return (
    <div
      className="tt-modal-backdrop"
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
    >
      <div className="tt-modal-card tt-modal-card--narrow">
        <div className="tt-modal-header">
          <div className="d-flex align-items-center gap-2">
            <AlertTriangle
              size={20}
              style={{ color: 'var(--color-status-cancelled-fg)' }}
              aria-hidden="true"
            />
            <h2 id="delete-modal-title" className="tt-modal-title">
              Remove Package?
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

        <p className="mb-3">
          Are you sure you want to remove <strong>{pkg.title}</strong> ({pkg.destination})
          from the active catalog? Existing customer booking history will remain intact.
        </p>

        <div className="d-flex justify-content-end gap-2">
          <button
            type="button"
            className="tt-btn tt-btn--outline"
            onClick={onClose}
            disabled={submitting}
          >
            Keep Package
          </button>
          <button
            type="button"
            className="tt-btn tt-btn--danger"
            onClick={() => onConfirm(pkg.package_id)}
            disabled={submitting}
          >
            {submitting ? 'Removing...' : 'Remove Package'}
          </button>
        </div>
      </div>
    </div>
  )
}

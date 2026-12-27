import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Edit2, MapPin, Plus, Search, Trash2 } from 'lucide-react'
import { ConfirmDeleteModal } from '../../components/admin/ConfirmDeleteModal'
import { PackageFormModal } from '../../components/admin/PackageFormModal'
import {
  createAdminPackage,
  deleteAdminPackage,
  fetchAdminPackages,
  updateAdminPackage,
} from '../../services/adminService'
import { formatINR } from '../../utils/formatters'
import './AdminPages.css'

/**
 * Admin Tour Package Management (Create, Read, Update, Soft-Delete).
 */
export function AdminPackagesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [packages, setPackages] = useState([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [feedback, setFeedback] = useState({ type: '', message: '' })

  const [modalOpen, setModalOpen] = useState(() => searchParams.get('new') === '1')
  const [editingPkg, setEditingPkg] = useState(null)
  const [deletingPkg, setDeletingPkg] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    let active = true
    fetchAdminPackages()
      .then(({ items }) => {
        if (active) setPackages(items)
      })
      .catch((err) => {
        if (active) {
          setFeedback({
            type: 'error',
            message: err.message || 'Unable to load tour packages.',
          })
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const filteredPackages = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return packages
    return packages.filter(
      (pkg) =>
        pkg.title.toLowerCase().includes(q) ||
        pkg.destination.toLowerCase().includes(q),
    )
  }, [packages, query])

  const openCreateModal = () => {
    setEditingPkg(null)
    setModalOpen(true)
  }

  const openEditModal = (pkg) => {
    setEditingPkg(pkg)
    setModalOpen(true)
  }

  const closeFormModal = () => {
    setModalOpen(false)
    setEditingPkg(null)
    if (searchParams.has('new')) {
      searchParams.delete('new')
      setSearchParams(searchParams, { replace: true })
    }
  }

  const handleSavePackage = async (payload) => {
    setSubmitting(true)
    try {
      if (editingPkg) {
        const { item } = await updateAdminPackage(editingPkg.package_id, payload)
        setPackages((prev) =>
          prev.map((p) => (p.package_id === editingPkg.package_id ? item : p)),
        )
        setFeedback({
          type: 'success',
          message: `Updated "${item.title}" successfully.`,
        })
      } else {
        const { item } = await createAdminPackage(payload)
        setPackages((prev) => [item, ...prev])
        setFeedback({
          type: 'success',
          message: `Created "${item.title}" and published to catalog.`,
        })
      }
      closeFormModal()
    } finally {
      setSubmitting(false)
    }
  }

  const handleConfirmDelete = async (packageId) => {
    setSubmitting(true)
    try {
      await deleteAdminPackage(packageId)
      const removedTitle = deletingPkg?.title || 'Package'
      setPackages((prev) => prev.filter((p) => p.package_id !== packageId))
      setDeletingPkg(null)
      setFeedback({
        type: 'success',
        message: `"${removedTitle}" removed from active catalog.`,
      })
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err.message || 'Unable to delete package.',
      })
      setDeletingPkg(null)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="tt-page">
      <div className="tt-container">
        <header className="tt-page-header d-flex flex-wrap justify-content-between align-items-end gap-3">
          <div>
            <p className="tt-eyebrow-label" style={{ color: 'var(--color-terracotta-deep)' }}>
              Catalog Management
            </p>
            <h1 className="tt-page-title">Tour Packages</h1>
          </div>

          <button
            type="button"
            className="tt-btn tt-btn--primary"
            onClick={openCreateModal}
          >
            <Plus size={15} aria-hidden="true" />
            <span>Add Package</span>
          </button>
        </header>

        {feedback.message && (
          <div
            className={`tt-banner mb-4 ${
              feedback.type === 'error' ? 'tt-banner--error' : 'tt-banner--success'
            }`}
            role="status"
          >
            {feedback.message}
          </div>
        )}

        <div className="tt-admin-toolbar">
          <div className="tt-admin-search">
            <Search size={16} className="tt-admin-search__icon" aria-hidden="true" />
            <input
              type="search"
              className="tt-input tt-admin-search__input"
              placeholder="Search by title or destination..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search tour packages"
            />
          </div>
          <span className="small text-muted">
            Showing {filteredPackages.length} of {packages.length} active packages
          </span>
        </div>

        <section className="tt-admin-panel">
          {loading ? (
            <div className="tt-admin-empty">Loading tour packages...</div>
          ) : filteredPackages.length === 0 ? (
            <div className="tt-admin-empty">
              No packages match your search. Try clearing the filter or add a new package.
            </div>
          ) : (
            <div className="table-responsive">
              <table className="tt-admin-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Package</th>
                    <th>Destination</th>
                    <th>Duration</th>
                    <th>Price / Person</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPackages.map((pkg) => (
                    <tr key={pkg.package_id}>
                      <td className="fw-semibold">#{pkg.package_id}</td>
                      <td>
                        <div className="fw-semibold">{pkg.title}</div>
                        <div className="tt-pkg-desc-cell">{pkg.description}</div>
                      </td>
                      <td>
                        <span className="d-inline-flex align-items-center gap-1">
                          <MapPin size={14} aria-hidden="true" />
                          <span>{pkg.destination}</span>
                        </span>
                      </td>
                      <td>{pkg.duration_days} Days</td>
                      <td className="fw-semibold">{formatINR(pkg.price)}</td>
                      <td className="text-end">
                        <div className="d-inline-flex gap-2">
                          <button
                            type="button"
                            className="tt-btn tt-btn--outline tt-btn--sm"
                            onClick={() => openEditModal(pkg)}
                          >
                            <Edit2 size={13} aria-hidden="true" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            className="tt-btn tt-btn--danger tt-btn--sm"
                            onClick={() => setDeletingPkg(pkg)}
                          >
                            <Trash2 size={13} aria-hidden="true" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>

      {modalOpen && (
        <PackageFormModal
          key={editingPkg ? `edit-${editingPkg.package_id}` : 'create'}
          isOpen={modalOpen}
          initialData={editingPkg}
          onClose={closeFormModal}
          onSubmit={handleSavePackage}
          submitting={submitting}
        />
      )}

      <ConfirmDeleteModal
        pkg={deletingPkg}
        onClose={() => setDeletingPkg(null)}
        onConfirm={handleConfirmDelete}
        submitting={submitting}
      />
    </div>
  )
}

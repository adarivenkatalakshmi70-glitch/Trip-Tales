import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, Info, Minus, Plus, Scale, Trash2, Users, X } from 'lucide-react'
import { EditorialImage } from '../components'
import { useCompare, usePreferences } from '../hooks'
import { fetchPackages } from '../services/packageService'
import {
  computePackageBreakdown,
  DEFAULT_CANCELLATION_POLICY,
  HOTEL_CATEGORIES,
  ROOM_SHARING_OPTIONS,
} from '../services/pricingCalculator'
import { formatINR } from '../utils/formatters'
import './PackageComparePage.css'

/**
 * Side-by-Side Package Comparison Page (/compare).
 * Allows comparing up to 3 curated journeys across room-sharing, hotel tier, and component breakdowns.
 */
export function PackageComparePage() {
  const { comparedPackages, maxCompare, toggleCompare, removeCompare, clearCompare } =
    useCompare()
  const { currency, isDefaultCurrency, formatPrice } = usePreferences()

  const [hotelCategory, setHotelCategory] = useState('standard')
  const [roomSharing, setRoomSharing] = useState('twin')
  const [travelers, setTravelers] = useState(2)
  const [pickerSlug, setPickerSlug] = useState('')
  const [liveCatalog, setLiveCatalog] = useState([])

  useEffect(() => {
    let active = true
    fetchPackages()
      .then(({ items }) => {
        if (active) setLiveCatalog(items)
      })
      .catch(() => {
        // Handled cleanly via empty selector
      })
    return () => {
      active = false
    }
  }, [])

  const availableToAdd = useMemo(() => {
    const selectedSet = new Set(comparedPackages.map((p) => p.slug))
    return liveCatalog.filter((p) => !selectedSet.has(p.slug))
  }, [comparedPackages, liveCatalog])

  const columns = useMemo(() => {
    return comparedPackages.map((pkg) => ({
      pkg,
      breakdown: computePackageBreakdown(pkg, { hotelCategory, roomSharing, travelers }),
    }))
  }, [comparedPackages, hotelCategory, roomSharing, travelers])

  const handleAddPackage = (slug) => {
    if (!slug) return
    toggleCompare(slug)
    setPickerSlug('')
  }

  return (
    <div className="tt-page">
      <div className="tt-container">
        <Link to="/packages" className="tt-details-back">
          <ArrowLeft size={15} strokeWidth={1.85} aria-hidden="true" />
          <span>Back to Explore Journeys</span>
        </Link>

        <header className="tt-page-header tt-compare-header">
          <div>
            <p className="tt-eyebrow-label tt-compare-kicker">
              Side-by-Side Package Analysis · Tariff &amp; Inclusions
            </p>
            <h1 className="tt-page-title">Compare Journeys</h1>
          </div>

          <div className="tt-compare-header-actions">
            {availableToAdd.length > 0 && comparedPackages.length < maxCompare && (
              <div className="tt-compare-add-box">
                <label htmlFor="compare-add-select" className="tt-sr-only">
                  Add a package to compare
                </label>
                <select
                  id="compare-add-select"
                  value={pickerSlug}
                  onChange={(e) => handleAddPackage(e.target.value)}
                  className="tt-select"
                >
                  <option value="">+ Add package to compare…</option>
                  {availableToAdd.map((p) => (
                    <option key={p.slug} value={p.slug}>
                      {p.destination} — {p.name} ({formatPrice(p.price)})
                    </option>
                  ))}
                </select>
              </div>
            )}

            {comparedPackages.length > 0 && (
              <button type="button" onClick={clearCompare} className="tt-btn tt-btn--outline">
                <Trash2 size={14} />
                <span>Clear All</span>
              </button>
            )}
          </div>
        </header>

        {/* Interactive Hotel Tier, Room Sharing & Group Configuration Controls */}
        <section className="tt-compare-controls" aria-label="Compare pricing parameters">
          <div className="tt-field">
            <label htmlFor="cmp-hotel-tier" className="tt-field__label">
              Hotel Category
            </label>
            <select
              id="cmp-hotel-tier"
              value={hotelCategory}
              onChange={(e) => setHotelCategory(e.target.value)}
              className="tt-select"
            >
              {HOTEL_CATEGORIES.map((h) => (
                <option key={h.id} value={h.id}>
                  {h.label}
                </option>
              ))}
            </select>
          </div>

          <div className="tt-field">
            <label htmlFor="cmp-room-sharing" className="tt-field__label">
              Room Sharing
            </label>
            <select
              id="cmp-room-sharing"
              value={roomSharing}
              onChange={(e) => setRoomSharing(e.target.value)}
              className="tt-select"
            >
              {ROOM_SHARING_OPTIONS.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>

          <div className="tt-field">
            <span className="tt-field__label">Group Size</span>
            <div className="tt-compare-stepper">
              <button
                type="button"
                onClick={() => setTravelers((n) => Math.max(1, n - 1))}
                aria-label="Decrease group size"
              >
                <Minus size={14} />
              </button>
              <span>
                <Users size={14} aria-hidden="true" />
                {travelers} Guest{travelers === 1 ? '' : 's'}
              </span>
              <button
                type="button"
                onClick={() => setTravelers((n) => Math.min(12, n + 1))}
                aria-label="Increase group size"
              >
                <Plus size={14} />
              </button>
            </div>
          </div>
        </section>

        <div className="tt-banner tt-banner--info tt-compare-notice" role="note">
          <Info size={16} strokeWidth={1.85} aria-hidden="true" />
          <p>
            <strong>Estimated Demo Tariffs:</strong> Figures below reflect indicative land-package
            pricing assuming twin-sharing unless adjusted above. Excludes airfare &amp; visa unless
            specified. Hotel and room choices are an estimate only: an online booking is charged
            price × travellers, before 5% GST.
            {!isDefaultCurrency
              ? ` Showing converted display preview in ${currency} (authoritative billing in INR).`
              : ''}
          </p>
        </div>

        {columns.length === 0 ? (
          <div className="tt-compare-empty">
            <span className="tt-compare-empty__icon" aria-hidden="true">
              <Scale size={28} strokeWidth={1.6} />
            </span>
            <h2>Select packages to compare side by side</h2>
            <p>
              Pick up to 3 Indian or international journeys using the dropdown above or tap
              &ldquo;Compare&rdquo; on any card in Explore Journeys.
            </p>
            <Link to="/packages" className="tt-btn tt-btn--primary">
              <span>Browse All Packages</span>
              <ArrowRight size={15} strokeWidth={1.85} aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div className="tt-compare-table-wrap">
            <table className="tt-compare-table">
              <thead>
                <tr>
                  <th scope="col" className="tt-compare-rowhead">
                    Journey Specification
                  </th>
                  {columns.map(({ pkg }) => (
                    <th key={pkg.slug} scope="col" className="tt-compare-colhead">
                      <div className="tt-compare-card-head">
                        <button
                          type="button"
                          onClick={() => removeCompare(pkg.slug)}
                          aria-label={`Remove ${pkg.name}`}
                          className="tt-compare-remove"
                        >
                          <X size={14} />
                        </button>
                        <Link to={`/packages/${pkg.slug}`} className="tt-compare-thumb">
                          <EditorialImage
                            src={pkg.image}
                            fallbackSrc={pkg.fallbackImage}
                            alt={pkg.name}
                          />
                        </Link>
                        <p className="tt-compare-cat">
                          {pkg.region === 'india' ? 'India' : 'International'} · {pkg.category}
                        </p>
                        <h2>
                          <Link to={`/packages/${pkg.slug}`}>{pkg.name}</Link>
                        </h2>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                <tr>
                  <th scope="row">Adjusted Per Person (Excl. 5% GST)</th>
                  {columns.map(({ pkg, breakdown }) => (
                    <td key={pkg.slug}>
                      <strong className="tt-compare-price">
                        {formatPrice(breakdown.adjustedUnitInr)}
                      </strong>
                      {breakdown.groupDiscountPct > 0 && (
                        <span className="tt-compare-saving">
                          Includes {breakdown.groupDiscountPct}% shared-transport benefit
                        </span>
                      )}
                      {!isDefaultCurrency && (
                        <span className="tt-compare-inr-ref">
                          Base: {formatINR(breakdown.adjustedUnitInr)} INR
                        </span>
                      )}
                    </td>
                  ))}
                </tr>

                <tr>
                  <th scope="row">
                    Estimated Group Total ({travelers} guest{travelers === 1 ? '' : 's'} + 5% GST)
                  </th>
                  {columns.map(({ pkg, breakdown }) => (
                    <td key={pkg.slug}>
                      <strong className="tt-compare-total">
                        {formatPrice(breakdown.grandTotalInr)}
                      </strong>
                      <span className="tt-compare-subnote">
                        Incl. GST {formatPrice(breakdown.gstInr)} · Est.{' '}
                        {formatPrice(breakdown.perPersonInclusiveInr)}/guest net
                      </span>
                    </td>
                  ))}
                </tr>

                <tr>
                  <th scope="row">Transparent Component Split ({travelers} guests)</th>
                  {columns.map(({ pkg, breakdown }) => (
                    <td key={pkg.slug}>
                      <ul className="tt-compare-split">
                        <li>
                          <span>Accommodation</span>
                          <span>{formatPrice(breakdown.components.accommodationInr)}</span>
                        </li>
                        <li>
                          <span>Private Transport</span>
                          <span>{formatPrice(breakdown.components.transportInr)}</span>
                        </li>
                        <li>
                          <span>Meals &amp; Snacks</span>
                          <span>{formatPrice(breakdown.components.mealsInr)}</span>
                        </li>
                        <li>
                          <span>Entries &amp; Activities</span>
                          <span>{formatPrice(breakdown.components.activitiesInr)}</span>
                        </li>
                      </ul>
                    </td>
                  ))}
                </tr>

                <tr>
                  <th scope="row">Duration &amp; Season</th>
                  {columns.map(({ pkg }) => (
                    <td key={pkg.slug}>
                      <strong>{pkg.duration}</strong>
                      <p className="tt-compare-cell-sub">{pkg.season}</p>
                    </td>
                  ))}
                </tr>

                <tr>
                  <th scope="row">Meal Plan</th>
                  {columns.map(({ pkg }) => (
                    <td key={pkg.slug}>{pkg.mealPlan}</td>
                  ))}
                </tr>

                <tr>
                  <th scope="row">Key Highlights</th>
                  {columns.map(({ pkg }) => (
                    <td key={pkg.slug}>
                      <ul className="tt-compare-highlights">
                        {pkg.highlights.slice(0, 3).map((h) => (
                          <li key={h}>
                            <Check size={13} strokeWidth={2} aria-hidden="true" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>

                <tr>
                  <th scope="row">Cancellation Overview</th>
                  {columns.map(({ pkg }) => (
                    <td key={pkg.slug}>
                      <p className="tt-compare-cell-sub">
                        {DEFAULT_CANCELLATION_POLICY[0].window}:{' '}
                        {DEFAULT_CANCELLATION_POLICY[0].terms}
                      </p>
                    </td>
                  ))}
                </tr>

                <tr>
                  <th scope="row">Next Steps</th>
                  {columns.map(({ pkg }) => (
                    <td key={pkg.slug}>
                      <div className="tt-compare-actions-cell">
                        <Link
                          to={`/book/${pkg.slug}?travelers=${travelers}`}
                          className="tt-btn tt-btn--primary"
                        >
                          <span>Book Package</span>
                          <ArrowRight size={14} strokeWidth={1.85} aria-hidden="true" />
                        </Link>
                        <Link to={`/packages/${pkg.slug}`} className="tt-compare-link">
                          Full Itinerary &amp; Exclusions
                        </Link>
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

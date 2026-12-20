import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, Calendar, MapPin, Search, SlidersHorizontal, Users, Utensils } from 'lucide-react'
import { EditorialImage } from '../components'
import { DESTINATION_OPTIONS } from '../data/packagesCatalog'
import { useGsapContext } from '../hooks'
import { fetchPackages } from '../services/packageService'
import { formatINR } from '../utils/formatters'
import './PackagesPage.css'

const BUDGET_OPTIONS = [
  { id: 'all', label: 'All Budgets (INR)' },
  { id: 'under-35', label: 'Under ₹35,000' },
  { id: '35-75', label: '₹35,000 – ₹75,000' },
  { id: '75-160', label: '₹75,000 – ₹1,60,000' },
  { id: 'above-160', label: 'Above ₹1,60,000' },
]

const DURATION_OPTIONS = [
  { id: 'all', label: 'Any Duration' },
  { id: 'short', label: '3–5 Days' },
  { id: 'medium', label: '6–7 Days' },
  { id: 'long', label: '8+ Days' },
]

const SORT_OPTIONS = [
  { id: 'featured', label: 'Curated Order' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
  { id: 'duration-asc', label: 'Shortest First' },
]

/**
 * Package Listing with Search, Regional/Destination Filters, Budget, Duration, and Sorting.
 */
export function PackagesPage() {
  const pageRef = useRef(null)
  const [searchParams, setSearchParams] = useSearchParams()
  const [packages, setPackages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reloadCount, setReloadCount] = useState(0)

  const query = searchParams.get('q') || ''
  const region = searchParams.get('region') || 'all'
  const destination = searchParams.get('destination') || 'All'
  const budget = searchParams.get('budget') || 'all'
  const duration = searchParams.get('duration') || 'all'
  const sort = searchParams.get('sort') || 'featured'
  const preferredDate = searchParams.get('date') || ''
  const preferredTravelers = searchParams.get('travelers') || ''

  useEffect(() => {
    let active = true
    fetchPackages()
      .then(({ items }) => {
        if (active) setPackages(items)
      })
      .catch((err) => {
        if (active) setError(err.message || 'Unable to load packages.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [reloadCount])

  const retryLoad = useCallback(() => {
    setLoading(true)
    setError('')
    setReloadCount((c) => c + 1)
  }, [])

  const updateFilter = (key, value, defaultValue) => {
    const next = new URLSearchParams(searchParams)
    if (!value || value === defaultValue) {
      next.delete(key)
    } else {
      next.set(key, value)
    }
    setSearchParams(next, { replace: true })
  }

  const clearAllFilters = () => {
    const next = new URLSearchParams()
    if (preferredDate) next.set('date', preferredDate)
    if (preferredTravelers) next.set('travelers', preferredTravelers)
    setSearchParams(next, { replace: true })
  }

  const filteredPackages = useMemo(() => {
    const q = query.trim().toLowerCase()
    const destNeedle = destination.toLowerCase()

    const list = packages.filter((pkg) => {
      if (region !== 'all' && pkg.region !== region) return false

      if (destination !== 'All') {
        const destText = [
          pkg.destination,
          pkg.locationLabel,
          pkg.category,
          ...(pkg.countryTags || []),
        ]
          .join(' ')
          .toLowerCase()
        if (!destText.includes(destNeedle)) return false
      }

      if (budget === 'under-35' && pkg.price >= 35000) return false
      if (budget === '35-75' && (pkg.price < 35000 || pkg.price > 75000)) return false
      if (budget === '75-160' && (pkg.price <= 75000 || pkg.price > 160000)) return false
      if (budget === 'above-160' && pkg.price <= 160000) return false

      if (duration === 'short' && pkg.durationDays > 5) return false
      if (duration === 'medium' && (pkg.durationDays < 6 || pkg.durationDays > 7)) return false
      if (duration === 'long' && pkg.durationDays < 8) return false

      if (q) {
        const haystack = [
          pkg.name,
          pkg.destination,
          pkg.locationLabel,
          pkg.category,
          pkg.description,
          ...(pkg.countryTags || []),
          ...(pkg.highlights || []),
          ...(pkg.departureCities || []),
        ]
          .join(' ')
          .toLowerCase()
        if (!haystack.includes(q)) return false
      }

      return true
    })

    const sorted = [...list]
    if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price)
    else if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price)
    else if (sort === 'duration-asc') sorted.sort((a, b) => a.durationDays - b.durationDays)
    else sorted.sort((a, b) => Number(b.featured) - Number(a.featured))

    return sorted
  }, [packages, query, region, destination, budget, duration, sort])

  useGsapContext((_, { gsap }) => {
    if (loading || filteredPackages.length === 0) return
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        '.tt-pkg-card',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.05,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        },
      )
    })
  }, pageRef)

  const carryParams = useMemo(() => {
    const p = new URLSearchParams()
    if (preferredDate) p.set('date', preferredDate)
    if (preferredTravelers) p.set('travelers', preferredTravelers)
    const str = p.toString()
    return str ? `?${str}` : ''
  }, [preferredDate, preferredTravelers])

  return (
    <div ref={pageRef} className="tt-page tt-packages-page">
      <div className="tt-container">
        <header className="tt-page-header tt-packages-header">
          <div>
            <p className="tt-eyebrow-label tt-packages-kicker">
              Curated in Kolkata · Departures Pan-India
            </p>
            <h1 className="tt-page-title">Journeys across India &amp; beyond</h1>
          </div>

          <p className="tt-packages-lead">
            Every journey includes daily breakfast, evening snacks, dinner, boutique stays,
            and private sightseeing transport — with complete day-wise itineraries and
            transparent INR pricing.
          </p>
        </header>

        {(preferredDate || preferredTravelers) && (
          <div className="tt-packages-pref-bar">
            <span>
              Journey preferences active:
              {preferredDate ? ` Departing ${preferredDate}` : ''}
              {preferredTravelers ? ` · ${preferredTravelers} travellers` : ''}
            </span>
            <button
              type="button"
              onClick={() => {
                const next = new URLSearchParams(searchParams)
                next.delete('date')
                next.delete('travelers')
                setSearchParams(next, { replace: true })
              }}
            >
              Clear trip dates
            </button>
          </div>
        )}

        {/* Search & Filter Controls */}
        <section className="tt-filters-bar" aria-label="Search and filter packages">
          <div className="tt-filters-top">
            <label className="tt-search-box">
              <Search size={17} strokeWidth={1.8} aria-hidden="true" />
              <span className="tt-sr-only">Search destinations or cities</span>
              <input
                type="search"
                value={query}
                onChange={(e) => updateFilter('q', e.target.value, '')}
                placeholder="Search Kashmir, Spiti, Darjeeling, Bali, Switzerland, Paris, Kolkata..."
                className="tt-search-box__input"
              />
            </label>

            <div className="tt-region-switch" role="group" aria-label="Region filter">
              {[
                { id: 'all', label: 'All' },
                { id: 'india', label: 'India' },
                { id: 'international', label: 'International' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`tt-region-chip ${region === opt.id ? 'is-active' : ''}`}
                  onClick={() => updateFilter('region', opt.id, 'all')}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="tt-filters-bottom">
            <div className="tt-dest-chips" role="group" aria-label="Filter by destination">
              {DESTINATION_OPTIONS.map((dest) => (
                <button
                  key={dest}
                  type="button"
                  className={`tt-dest-chip ${destination === dest ? 'is-active' : ''}`}
                  onClick={() => updateFilter('destination', dest, 'All')}
                >
                  {dest}
                </button>
              ))}
            </div>

            <div className="tt-select-group">
              <SlidersHorizontal size={15} strokeWidth={1.8} aria-hidden="true" />
              <select
                aria-label="Filter by budget"
                value={budget}
                onChange={(e) => updateFilter('budget', e.target.value, 'all')}
                className="tt-filter-select"
              >
                {BUDGET_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by duration"
                value={duration}
                onChange={(e) => updateFilter('duration', e.target.value, 'all')}
                className="tt-filter-select"
              >
                {DURATION_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>

              <select
                aria-label="Sort packages"
                value={sort}
                onChange={(e) => updateFilter('sort', e.target.value, 'featured')}
                className="tt-filter-select"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        <div className="tt-packages-count">
          <span>
            {loading
              ? 'Loading journeys...'
              : `${filteredPackages.length} ${filteredPackages.length === 1 ? 'journey' : 'journeys'} found`}
          </span>
          {(query ||
            region !== 'all' ||
            destination !== 'All' ||
            budget !== 'all' ||
            duration !== 'all') && (
            <button type="button" className="tt-reset-link" onClick={clearAllFilters}>
              Reset all filters
            </button>
          )}
        </div>

        {/* Loading, Error, Empty, or Package Editorial Grid */}
        {loading && (
          <div className="tt-packages-grid" aria-busy="true">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="tt-pkg-skeleton" />
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="tt-state-box">
            <p className="tt-banner tt-banner--error">{error}</p>
            <button type="button" className="tt-btn tt-btn--primary" onClick={retryLoad}>
              Retry
            </button>
          </div>
        )}

        {!loading && !error && filteredPackages.length === 0 && (
          <div className="tt-state-box">
            <h2>No matching journeys found</h2>
            <p>
              Try clearing a destination or budget filter to view all Indian and
              international curations.
            </p>
            <button type="button" className="tt-btn tt-btn--primary" onClick={clearAllFilters}>
              Show All Journeys
            </button>
          </div>
        )}

        {!loading && !error && filteredPackages.length > 0 && (
          <div className="tt-packages-grid">
            {filteredPackages.map((pkg) => (
              <article key={pkg.id} className="tt-pkg-card">
                <Link to={`/packages/${pkg.slug}${carryParams}`} className="tt-pkg-card__media">
                  <EditorialImage
                    src={pkg.image}
                    fallbackSrc={pkg.fallbackImage}
                    alt={pkg.alt}
                    loading="lazy"
                    decoding="async"
                    className="tt-pkg-card__img"
                  />
                  <span className="tt-pkg-card__badge">
                    {pkg.region === 'international' ? pkg.category : pkg.destination}
                  </span>
                </Link>

                <div className="tt-pkg-card__body">
                  <div className="tt-pkg-card__meta">
                    <span>
                      <MapPin size={13} strokeWidth={1.8} aria-hidden="true" />
                      {pkg.locationLabel}
                    </span>
                    <span>
                      <Calendar size={13} strokeWidth={1.8} aria-hidden="true" />
                      {pkg.duration}
                    </span>
                  </div>

                  <h2 className="tt-pkg-card__title">
                    <Link to={`/packages/${pkg.slug}${carryParams}`}>{pkg.name}</Link>
                  </h2>

                  <p className="tt-pkg-card__desc">{pkg.description}</p>

                  <p
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      fontSize: '0.73rem',
                      color: 'var(--color-terracotta-deep)',
                      fontWeight: 500,
                    }}
                  >
                    <Utensils size={12} aria-hidden="true" />
                    <span>{pkg.mealPlan}</span>
                  </p>

                  <div className="tt-pkg-card__footer">
                    <div>
                      <span className="tt-pkg-card__price">{formatINR(pkg.price)}</span>
                      <span className="tt-pkg-card__per">
                        {' '}
                        / person ·{' '}
                        <Users
                          size={12}
                          style={{ display: 'inline', verticalAlign: '-1px' }}
                          aria-hidden="true"
                        />{' '}
                        {pkg.available_slots} slots
                      </span>
                    </div>

                    <div className="tt-pkg-card__actions">
                      <Link
                        to={`/packages/${pkg.slug}${carryParams}`}
                        className="tt-pkg-card__details-link"
                      >
                        Itinerary
                      </Link>
                      <Link
                        to={`/book/${pkg.slug}${carryParams}`}
                        className="tt-btn tt-btn--primary tt-pkg-card__book-btn"
                      >
                        <span>Book</span>
                        <ArrowRight size={14} strokeWidth={1.85} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, Calendar, MapPin, Scale, SlidersHorizontal, Utensils } from 'lucide-react'
import { DestinationSearchBar, EditorialImage } from '../components'
import { useCompare, useGsapContext, usePreferences } from '../hooks'
import { doesPackageMatchDestination, getDestinationBySlug } from '../services/discoveryService'
import { fetchPackagesWithAvailability } from '../services/packageService'
import { getPackageInterestTags, PACKAGE_INTEREST_FILTERS } from '../services/pricingCalculator'
import './PackagesPage.css'

const BUDGET_RANGE_PRESETS = [
  { id: 'all', type: 'all' },
  { id: 'under-28', type: 'under', maxInr: 28000 },
  { id: '28-45', type: 'range', minInr: 28000, maxInr: 45000 },
  { id: '45-90', type: 'range', minInr: 45000, maxInr: 90000 },
  { id: '90-180', type: 'range', minInr: 90000, maxInr: 180000 },
  { id: 'above-180', type: 'above', minInr: 180000 },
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
  const { currency, isDefaultCurrency, formatPrice } = usePreferences()
  const { compareCount, isComparing, toggleCompare } = useCompare()
  const [packages, setPackages] = useState([])
  const [loading, setLoading] = useState(true)
  const [availabilityMessage, setAvailabilityMessage] = useState('')
  const [unavailable, setUnavailable] = useState(false)
  const [reloadCount, setReloadCount] = useState(0)

  const urlRegion = searchParams.get('region')
  const urlDestination = searchParams.get('destination') || 'All'
  const query = searchParams.get('q') || ''

  const matchedUrlDestObj =
    urlDestination !== 'All' ? getDestinationBySlug(urlDestination.toLowerCase()) : null

  // Strictly determine active category (India vs International) without mixing
  const region =
    urlRegion === 'international' ||
    (urlRegion !== 'india' && matchedUrlDestObj?.region === 'international')
      ? 'international'
      : 'india'

  // Dynamically derive filterable destinations ONLY from actual backend packages in the active region
  const regionDestinationOptions = useMemo(() => {
    const names = Array.from(
      new Set(
        packages
          .filter((pkg) => pkg.region === region)
          .map((pkg) => String(pkg.destination || '').trim())
          .filter(Boolean),
      ),
    )
    return ['All', ...names]
  }, [packages, region])

  const destination =
    urlDestination !== 'All' && regionDestinationOptions.some((d) => d.toLowerCase() === urlDestination.toLowerCase())
      ? regionDestinationOptions.find((d) => d.toLowerCase() === urlDestination.toLowerCase())
      : urlDestination !== 'All' && !loading
        ? urlDestination
        : 'All'
  const interest = searchParams.get('interest') || 'All Interests'
  const budget = searchParams.get('budget') || 'all'
  const duration = searchParams.get('duration') || 'all'
  const sort = searchParams.get('sort') || 'featured'
  const preferredDate = searchParams.get('date') || ''
  const preferredTravelers = searchParams.get('travelers') || ''

  useEffect(() => {
    let active = true
    fetchPackagesWithAvailability()
      .then(({ items, unavailable: isUnavailable, message }) => {
        if (active) {
          setPackages(items)
          setUnavailable(isUnavailable)
          setAvailabilityMessage(message)
        }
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
    setAvailabilityMessage('')
    setUnavailable(false)
    setReloadCount((c) => c + 1)
  }, [])

  const updateFilter = (key, value, defaultValue) => {
    const next = new URLSearchParams(searchParams)
    if (!value || value === defaultValue) {
      next.delete(key)
    } else {
      next.set(key, value)
    }
    if (key === 'region') {
      next.delete('destination')
    }
    setSearchParams(next, { replace: true })
  }

  const clearAllFilters = () => {
    const next = new URLSearchParams()
    next.set('region', region)
    if (preferredDate) next.set('date', preferredDate)
    if (preferredTravelers) next.set('travelers', preferredTravelers)
    setSearchParams(next, { replace: true })
  }

  const filteredPackages = useMemo(() => {
    const q = query.trim().toLowerCase()
    const destNeedle = destination.toLowerCase()

    const list = packages.filter((pkg) => {
      if (pkg.region !== region) return false

      if (destination !== 'All') {
        const destObj = getDestinationBySlug(destNeedle)
        const exactMatch =
          String(pkg.destination || '').trim().toLowerCase() === destNeedle ||
          (destObj ? doesPackageMatchDestination(pkg, destObj) : false)
        if (!exactMatch) return false
      }

      if (budget === 'under-28' && pkg.price >= 28000) return false
      if (budget === '28-45' && (pkg.price < 28000 || pkg.price > 45000)) return false
      if (budget === '45-90' && (pkg.price <= 45000 || pkg.price > 90000)) return false
      if (budget === '90-180' && (pkg.price <= 90000 || pkg.price > 180000)) return false
      if (budget === 'above-180' && pkg.price <= 180000) return false

      if (interest !== 'All Interests' && !getPackageInterestTags(pkg).includes(interest)) {
        return false
      }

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
  }, [packages, query, region, destination, interest, budget, duration, sort])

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

  const budgetOptions = useMemo(() => {
    return BUDGET_RANGE_PRESETS.map((preset) => {
      if (preset.type === 'all') {
        return { id: preset.id, label: `All Budgets (${currency})` }
      }
      if (preset.type === 'under') {
        return { id: preset.id, label: `Under ${formatPrice(preset.maxInr)}` }
      }
      if (preset.type === 'above') {
        return { id: preset.id, label: `Above ${formatPrice(preset.minInr)}` }
      }
      return {
        id: preset.id,
        label: `${formatPrice(preset.minInr)} – ${formatPrice(preset.maxInr)}`,
      }
    })
  }, [currency, formatPrice])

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
            and private sightseeing transport — with complete day-wise itineraries and{' '}
            {isDefaultCurrency
              ? 'transparent INR pricing.'
              : `display estimates in ${currency} (base catalog priced in INR).`}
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
            <DestinationSearchBar
              variant="surface"
              region={region}
              value={query}
              onChangeValue={(val) => updateFilter('q', val, '')}
              onSubmitFallback={(val) => updateFilter('q', val, '')}
              placeholder={
                region === 'international'
                  ? 'Search Dubai, Singapore, Bali, Vietnam, Switzerland, Japan…'
                  : 'Search Kashmir, Hyderabad, Coorg, Goa, Sikkim, Kolkata…'
              }
            />

            <div className="tt-region-switch" role="group" aria-label="Region filter">
              {[
                { id: 'india', label: 'India' },
                { id: 'international', label: 'International' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`tt-region-chip ${region === opt.id ? 'is-active' : ''}`}
                  onClick={() => updateFilter('region', opt.id, 'india')}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="tt-filters-bottom">
            {regionDestinationOptions.length > 1 && (
              <div className="tt-dest-chips" role="group" aria-label="Filter by available destination">
                {regionDestinationOptions.map((dest) => (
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
            )}

            <div className="tt-select-group">
              <SlidersHorizontal size={15} strokeWidth={1.8} aria-hidden="true" />
              <select
                aria-label="Filter by travel interest"
                value={interest}
                onChange={(e) => updateFilter('interest', e.target.value, 'All Interests')}
                className="tt-filter-select"
              >
                {PACKAGE_INTEREST_FILTERS.map((tag) => (
                  <option key={tag} value={tag}>
                    {tag}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by budget"
                value={budget}
                onChange={(e) => updateFilter('budget', e.target.value, 'all')}
                className="tt-filter-select"
              >
                {budgetOptions.map((opt) => (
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
              ? 'Checking package availability...'
              : `${filteredPackages.length} ${filteredPackages.length === 1 ? 'journey' : 'journeys'} found`}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            {compareCount > 0 && (
              <Link to="/compare" className="tt-reset-link">
                Compare Selected
              </Link>
            )}
            {(query ||
              region !== 'all' ||
              destination !== 'All' ||
              interest !== 'All Interests' ||
              budget !== 'all' ||
              duration !== 'all') && (
              <button type="button" className="tt-reset-link" onClick={clearAllFilters}>
                Reset all filters
              </button>
            )}
          </div>
        </div>

        {!loading && unavailable && packages.length > 0 && (
          <div
            className="tt-packages-pref-bar"
            role="status"
            style={{ marginBottom: '1.25rem', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}
          >
            <span>{availabilityMessage}</span>
            <button type="button" onClick={retryLoad}>
              Retry Live Check
            </button>
          </div>
        )}

        {/* Loading, Unavailable (No Cache), Empty, or Package Editorial Grid */}
        {loading && (
          <div className="tt-packages-grid" aria-busy="true">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="tt-pkg-skeleton" />
            ))}
          </div>
        )}

        {!loading && unavailable && packages.length === 0 && (
          <div className="tt-state-box" role="status">
            <h2>Package availability is temporarily unavailable</h2>
            <p>
              {availabilityMessage ||
                'Package availability is temporarily unavailable. You can still explore destinations and plan your trip.'}
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <button type="button" className="tt-btn tt-btn--primary" onClick={retryLoad}>
                Retry Availability
              </button>
              <Link to={`/destinations?region=${region}`} className="tt-btn tt-btn--outline">
                Explore Destinations
              </Link>
              <Link to="/planner" className="tt-btn tt-btn--outline">
                Open Trip Planner
              </Link>
            </div>
          </div>
        )}

        {!loading && !unavailable && packages.length === 0 && (
          <div className="tt-state-box">
            <h2>No packages available yet</h2>
            <p>
              No active packages were returned right now. You can browse all destinations or design
              a custom itinerary in the Trip Planner.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <button type="button" className="tt-btn tt-btn--primary" onClick={retryLoad}>
                Refresh Packages
              </button>
              <Link to={`/destinations?region=${region}`} className="tt-btn tt-btn--outline">
                Explore Destinations
              </Link>
            </div>
          </div>
        )}

        {!loading && packages.length > 0 && filteredPackages.length === 0 && (
          <div className="tt-state-box">
            <h2>No matching journeys found</h2>
            <p>
              None of the currently loaded {region === 'india' ? 'Indian' : 'International'}{' '}
              packages match your active filters.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <button type="button" className="tt-btn tt-btn--primary" onClick={clearAllFilters}>
                Clear Active Filters
              </button>
              <button
                type="button"
                className="tt-btn tt-btn--outline"
                onClick={() => updateFilter('region', region === 'india' ? 'international' : 'india', 'india')}
              >
                Switch to {region === 'india' ? 'International' : 'India'}
              </button>
            </div>
          </div>
        )}

        {!loading && filteredPackages.length > 0 && (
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
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      toggleCompare(pkg.slug)
                    }}
                    aria-pressed={isComparing(pkg.slug)}
                    className={`tt-pkg-card__compare ${isComparing(pkg.slug) ? 'is-active' : ''}`}
                  >
                    <Scale size={12} strokeWidth={2} aria-hidden="true" />
                    <span>{isComparing(pkg.slug) ? 'Comparing' : 'Compare'}</span>
                  </button>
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
                      <span className="tt-pkg-card__price">{formatPrice(pkg.price)}</span>
                      <span className="tt-pkg-card__per">
                        {' '}est. / guest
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

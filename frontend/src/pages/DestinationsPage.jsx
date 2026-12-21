import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowRight,
  Calendar,
  Clock,
  Map as MapIcon,
  MapPin,
  RefreshCw,
  Sparkles,
  Wand2,
} from 'lucide-react'
import { DestinationSearchBar, EditorialImage, WishlistButton } from '../components'
import {
  DESTINATIONS_CATALOG,
  FEATURED_INDIA_REGIONS,
  TRAVEL_INTERESTS,
} from '../data/destinationsCatalog'
import { PARENT_DESTINATION_MAP } from '../data/subLocationsCatalog'
import { useGsapContext, usePreferences } from '../hooks'
import {
  getAttractions,
  getChildSubLocations,
  getDestinations,
  matchPackagesForDestination,
} from '../services/discoveryService'
import { fetchPackagesWithAvailability } from '../services/packageService'
import './DestinationsPage.css'

const REDUNDANT_OR_SUBLOCATION_EXCLUSIONS = new Set([
  'jaipur-jaisalmer',
  'sikkim',
  'darjeeling',
])

function DestinationCard({
  dest,
  attractionCount,
  matchedPackages = [],
  coveredSubLocations = [],
  formatPrice,
}) {
  const lowestPkg =
    matchedPackages.length > 0
      ? [...matchedPackages].sort((a, b) => Number(a.price) - Number(b.price))[0]
      : null

  const coveredNames = coveredSubLocations.map((s) => s.name.split(' ')[0]).slice(0, 4)

  return (
    <article className="tt-discover-card">
      <Link to={`/destinations/${dest.slug}`} className="tt-discover-card__media">
        <EditorialImage
          src={dest.heroImage}
          fallbackSrc={dest.fallbackImage}
          alt={`${dest.name}, ${dest.stateOrCountry}`}
        />
        <span className="tt-discover-card__badge">
          {dest.featuredGroupLabel || (dest.region === 'india' ? 'India' : 'International')}
        </span>
        <WishlistButton
          type="destination"
          slug={dest.slug}
          label={dest.name}
          variant="icon"
          stopPropagation
          className="tt-discover-card__wish"
        />
        <span className="tt-discover-card__season">
          {lowestPkg ? `From ${formatPrice(lowestPkg.price)}` : dest.bestSeason}
        </span>
      </Link>

      <div className="tt-discover-card__body">
        <div className="tt-discover-card__sub">
          <MapPin size={13} strokeWidth={1.8} aria-hidden="true" />
          <span>{dest.stateOrCountry}</span>
        </div>

        <h3 className="tt-discover-card__title">
          <Link to={`/destinations/${dest.slug}`}>{dest.name}</Link>
        </h3>

        <p className="tt-discover-card__epithet">{dest.epithet}</p>

        {coveredNames.length > 0 && (
          <p
            style={{
              fontSize: '0.76rem',
              fontWeight: 600,
              color: 'var(--color-forest)',
              marginTop: '0.2rem',
            }}
          >
            Places covered: {coveredNames.join(' · ')}
          </p>
        )}

        <p className="tt-discover-card__summary">{dest.summary}</p>

        <ul className="tt-discover-tags">
          {dest.travelInterests.slice(0, 3).map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <div className="tt-discover-card__footer">
          <div className="tt-discover-card__stats">
            <span>
              <Calendar size={13} strokeWidth={1.8} aria-hidden="true" />
              {lowestPkg ? lowestPkg.duration : dest.idealDuration}
            </span>
            <span>
              {lowestPkg
                ? 'Confirmed package available'
                : coveredNames.length > 0
                  ? `${coveredNames.length} places inside · Availability unverified`
                  : `${attractionCount} sight${attractionCount === 1 ? '' : 's'} · Availability unverified`}
            </span>
          </div>

          <Link to={`/destinations/${dest.slug}`} className="tt-discover-card__cta">
            <span>Explore Experience</span>
            <ArrowRight size={14} strokeWidth={1.85} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  )
}

/**
 * Package-First Explore Destinations Page (/destinations).
 * Displays main package destinations (Rajasthan, Kashmir, Kerala, Himachal, Meghalaya,
 * Andaman, Goa, plus confirmed W2 backend destinations) rather than flooding Explore with child cities.
 */
export function DestinationsPage() {
  const pageRef = useRef(null)
  const [searchParams, setSearchParams] = useSearchParams()
  const { formatPrice } = usePreferences()

  const rawView = searchParams.get('view')
  const view = rawView === 'attractions' ? 'attractions' : 'explore'
  const query = searchParams.get('q') || ''
  const region = searchParams.get('region') === 'international' ? 'international' : 'india'
  const indiaGroup = region === 'india' ? searchParams.get('group') || 'all' : 'all'
  const interest = searchParams.get('interest') || 'All'
  const destinationFilter = searchParams.get('destination') || 'all'

  const [livePackages, setLivePackages] = useState([])
  const [loadingPkgs, setLoadingPkgs] = useState(true)
  const [pkgsUnavailable, setPkgsUnavailable] = useState(false)
  const [pkgsIsCached, setPkgsIsCached] = useState(false)
  const [reloadCount, setReloadCount] = useState(0)

  useEffect(() => {
    let active = true
    fetchPackagesWithAvailability()
      .then(({ items, unavailable, isCached }) => {
        if (active) {
          setLivePackages(items)
          setPkgsUnavailable(unavailable)
          setPkgsIsCached(isCached)
        }
      })
      .finally(() => {
        if (active) setLoadingPkgs(false)
      })
    return () => {
      active = false
    }
  }, [reloadCount])

  const retryLoadPackages = useCallback(() => {
    setLoadingPkgs(true)
    setReloadCount((c) => c + 1)
  }, [])

  const updateParam = (key, value, defaultValue) => {
    const next = new URLSearchParams(searchParams)
    if (!value || value === defaultValue) {
      next.delete(key)
    } else {
      next.set(key, value)
    }
    if (key === 'view' && value !== 'attractions') {
      next.delete('destination')
    }
    if (key === 'region') {
      next.delete('destination')
      next.delete('group')
    }
    setSearchParams(next, { replace: true })
  }

  const clearAllFilters = () => {
    const next = new URLSearchParams()
    next.set('region', region)
    if (view !== 'explore') next.set('view', view)
    setSearchParams(next, { replace: true })
  }

  const baseRegionDestinations = useMemo(
    () => getDestinations({ query, region, interest }),
    [query, region, interest],
  )

  const matchedPackagesBySlug = useMemo(() => {
    const map = new Map()
    for (const dest of DESTINATIONS_CATALOG) {
      const matched = matchPackagesForDestination(dest, livePackages)
      map.set(dest.slug, matched)
    }
    return map
  }, [livePackages])

  // Package-First Main Destination Selection:
  // - Suppress child sub-locations (Jaipur, Udaipur, Jaisalmer, Jodhpur, Munnar, Alleppey, Wayanad, Shillong, etc.)
  //   unless the backend explicitly provides a standalone package targeting that exact child city.
  // - When backend packages (live or cached) exist for this region, prioritize those exact confirmed package destinations.
  // - When offline with no cache, show flagship parent hubs cleanly without cluttering Explore with sub-cities.
  const visibleDestinations = useMemo(() => {
    const regionLiveCount = livePackages.filter((p) => p.region === region).length

    if (regionLiveCount > 0) {
      return baseRegionDestinations.filter((dest) => {
        const hasOwnPackage = (matchedPackagesBySlug.get(dest.slug) || []).length > 0
        if (!hasOwnPackage) return false
        return true
      })
    }

    return baseRegionDestinations.filter((dest) => {
      if (PARENT_DESTINATION_MAP[dest.slug]) return false
      if (REDUNDANT_OR_SUBLOCATION_EXCLUSIONS.has(dest.slug)) return false
      if (region === 'india' && !dest.isFeaturedIndia && !query.trim()) {
        // Offline unverified discovery keeps India clean around flagship regional hubs + Hyderabad/Varanasi/Ladakh
        return ['varanasi', 'hampi', 'amritsar', 'lucknow'].includes(dest.slug)
      }
      return true
    })
  }, [baseRegionDestinations, matchedPackagesBySlug, livePackages, region, query])

  const featuredGroupSections = useMemo(() => {
    if (region !== 'india') return []
    const bySlug = new Map(visibleDestinations.map((d) => [d.slug, d]))

    return FEATURED_INDIA_REGIONS.filter(
      (grp) => indiaGroup === 'all' || grp.id === indiaGroup,
    )
      .map((grp) => ({
        ...grp,
        items: grp.slugs.map((slug) => bySlug.get(slug)).filter(Boolean),
      }))
      .filter((grp) => grp.items.length > 0)
  }, [region, indiaGroup, visibleDestinations])

  const extendedIndiaDestinations = useMemo(() => {
    if (region !== 'india' || indiaGroup !== 'all') return []
    return visibleDestinations.filter((d) => !d.isFeaturedIndia)
  }, [region, indiaGroup, visibleDestinations])

  const displayedDestinationCount = useMemo(() => {
    if (region === 'international') return visibleDestinations.length
    const featuredTotal = featuredGroupSections.reduce((sum, g) => sum + g.items.length, 0)
    return featuredTotal + extendedIndiaDestinations.length
  }, [region, visibleDestinations.length, featuredGroupSections, extendedIndiaDestinations.length])

  const filteredAttractions = useMemo(
    () =>
      getAttractions({
        query,
        region,
        interest,
        destinationSlug: destinationFilter,
      }),
    [query, region, interest, destinationFilter],
  )

  const attractionCountByDestination = useMemo(() => {
    const counts = new Map()
    const allAttractions = getAttractions()
    for (const item of allAttractions) {
      counts.set(item.destinationSlug, (counts.get(item.destinationSlug) || 0) + 1)
    }
    return counts
  }, [])

  const destinationSelectOptions = useMemo(() => {
    return DESTINATIONS_CATALOG.filter((d) => d.region === region)
  }, [region])

  const activeItemsCount =
    view === 'attractions' ? filteredAttractions.length : displayedDestinationCount

  useGsapContext((_, { gsap }) => {
    const cards = pageRef.current?.querySelectorAll('.tt-discover-card')
    if (!cards || cards.length === 0) return

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        cards,
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.42,
          stagger: 0.025,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        },
      )
    })
  }, pageRef)

  const hasFilters =
    Boolean(query) ||
    indiaGroup !== 'all' ||
    interest !== 'All' ||
    (view === 'attractions' && destinationFilter !== 'all')

  return (
    <div ref={pageRef} className="tt-page">
      <div className="tt-container">
        <header className="tt-page-header tt-discover-header">
          <div>
            <p className="tt-eyebrow-label tt-discover-kicker">
              {view === 'explore'
                ? region === 'india'
                  ? 'Signature Indian Package Destinations'
                  : 'International Package Destinations'
                : 'Signature Landmarks & Cultural Sites'}
            </p>
            <h1 className="tt-page-title">
              {region === 'india' ? 'Explore India Experiences' : 'Explore International Experiences'}
            </h1>
          </div>

          <div className="tt-discover-header-aside">
            <p className="tt-discover-lead">
              {view === 'explore'
                ? 'Select a main region — such as Rajasthan, Kashmir, Kerala, Himachal, Meghalaya, Andaman, or Goa — to explore all cities covered inside, day-wise itineraries, reviews, and confirmed packages.'
                : 'Browse individual heritage monuments, lakeside promenades, tea ridges, and landmark guides.'}
            </p>

            <div className="tt-view-toggle" role="tablist" aria-label="Explore view">
              <button
                type="button"
                role="tab"
                aria-selected={view === 'explore'}
                className={`tt-view-toggle__btn ${view === 'explore' ? 'is-active' : ''}`}
                onClick={() => updateParam('view', 'explore', 'explore')}
              >
                <MapIcon size={14} strokeWidth={1.8} aria-hidden="true" />
                <span>Main Destinations</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={view === 'attractions'}
                className={`tt-view-toggle__btn ${view === 'attractions' ? 'is-active' : ''}`}
                onClick={() => updateParam('view', 'attractions', 'explore')}
              >
                <Sparkles size={14} strokeWidth={1.8} aria-hidden="true" />
                <span>Attractions</span>
              </button>
              <Link to="/planner" className="tt-view-toggle__btn">
                <Wand2 size={14} strokeWidth={1.8} aria-hidden="true" />
                <span>Custom Planner</span>
              </Link>
            </div>
          </div>
        </header>

        <section className="tt-discover-filters" aria-label="Filter destinations and attractions">
          <div className="tt-discover-filters__top">
            <DestinationSearchBar
              variant="surface"
              region={region}
              value={query}
              onChangeValue={(val) => updateParam('q', val, '')}
              onSubmitFallback={(val) => updateParam('q', val, '')}
              placeholder={
                region === 'india'
                  ? 'Search Rajasthan, Kashmir, Kerala, Hyderabad, Srinagar, Jaipur, Kolkata…'
                  : 'Search Japan, Switzerland, Dubai, Bali, Singapore, Europe, or custom place…'
              }
            />

            <div className="tt-discover-region-switch" role="group" aria-label="Strict region category">
              {[
                { id: 'india', label: 'India' },
                { id: 'international', label: 'International' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => updateParam('region', item.id, 'india')}
                  className={`tt-discover-region-chip ${region === item.id ? 'is-active' : ''}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {region === 'india' && view === 'explore' && (
            <div className="tt-discover-group-bar" role="group" aria-label="Filter by Indian region">
              <button
                type="button"
                onClick={() => updateParam('group', 'all', 'all')}
                className={`tt-discover-chip ${indiaGroup === 'all' ? 'is-active' : ''}`}
              >
                All Indian Regions
              </button>
              {FEATURED_INDIA_REGIONS.map((grp) => (
                <button
                  key={grp.id}
                  type="button"
                  onClick={() => updateParam('group', grp.id, 'all')}
                  className={`tt-discover-chip ${indiaGroup === grp.id ? 'is-active' : ''}`}
                >
                  {grp.label}
                </button>
              ))}
            </div>
          )}

          <div className="tt-discover-filters__bottom">
            <div className="tt-discover-chips" role="group" aria-label="Travel interest filter">
              {TRAVEL_INTERESTS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => updateParam('interest', tag, 'All')}
                  className={`tt-discover-chip ${interest === tag ? 'is-active' : ''}`}
                >
                  {tag}
                </button>
              ))}
            </div>

            {view === 'attractions' && (
              <div className="tt-discover-select-group">
                <label htmlFor="attr-dest-filter" className="tt-sr-only">
                  Filter by destination
                </label>
                <select
                  id="attr-dest-filter"
                  value={destinationFilter}
                  onChange={(e) => updateParam('destination', e.target.value, 'all')}
                  className="tt-discover-select"
                >
                  <option value="all">
                    All {region === 'india' ? 'Indian' : 'International'} Destinations
                  </option>
                  {destinationSelectOptions.map((d) => (
                    <option key={d.slug} value={d.slug}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </section>

        {/* Quiet inline availability note — never blocks browsing or shows raw server errors */}
        {!loadingPkgs && pkgsUnavailable && view === 'explore' && (
          <div
            role="status"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.65rem',
              padding: '0.58rem 0.95rem',
              marginBottom: '1rem',
              borderRadius: '10px',
              backgroundColor: 'var(--color-ivory)',
              border: '1px solid var(--color-border-subtle)',
              fontSize: '0.82rem',
              color: 'var(--color-text-secondary)',
            }}
          >
            <span>
              {pkgsIsCached
                ? 'Showing main destinations matched to your last confirmed packages.'
                : 'Live package pricing is temporarily unverified. Browsing local main destination experiences.'}
            </span>
            <button
              type="button"
              onClick={retryLoadPackages}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontWeight: 600,
                color: 'var(--color-forest)',
                textDecoration: 'underline',
              }}
            >
              <RefreshCw size={13} aria-hidden="true" />
              <span>Refresh Availability</span>
            </button>
          </div>
        )}

        <div className="tt-discover-meta">
          <span>
            {loadingPkgs && view === 'explore'
              ? 'Loading curated destination experiences...'
              : `Showing ${activeItemsCount} ${region === 'india' ? 'Indian' : 'International'} ${
                  view === 'attractions' ? 'attraction' : 'main destination'
                }${activeItemsCount === 1 ? '' : 's'}`}
          </span>
          {hasFilters && (
            <button type="button" onClick={clearAllFilters} className="tt-discover-reset">
              Reset filters
            </button>
          )}
        </div>

        {activeItemsCount === 0 ? (
          <div className="tt-discover-empty">
            <h2>No matching {view === 'attractions' ? 'attractions' : 'destinations'} found</h2>
            <p>
              Try broadening your travel interest selection, clearing search terms, or planning a
              custom itinerary for off-catalog locations.
            </p>
            <div className="tt-discover-empty__actions">
              {hasFilters && (
                <button type="button" onClick={clearAllFilters} className="tt-btn tt-btn--outline">
                  <span>Reset Active Filters</span>
                </button>
              )}
              <Link
                to={
                  query.trim()
                    ? `/planner?custom=${encodeURIComponent(query.trim())}&customRegion=${region}`
                    : '/planner'
                }
                className="tt-btn tt-btn--primary"
              >
                <span>
                  {query.trim()
                    ? `Plan Custom Trip for “${query.trim()}”`
                    : 'Open Custom Trip Planner'}
                </span>
                <ArrowRight size={15} strokeWidth={1.85} aria-hidden="true" />
              </Link>
            </div>
          </div>
        ) : view === 'attractions' ? (
          <div className="tt-discover-grid">
            {filteredAttractions.map((attr) => (
              <article key={attr.id} className="tt-discover-card">
                <Link to={`/attractions/${attr.slug}`} className="tt-discover-card__media">
                  <EditorialImage
                    src={attr.image}
                    fallbackSrc={attr.fallbackImage}
                    alt={`${attr.name} in ${attr.destinationName}`}
                  />
                  <span className="tt-discover-card__badge">{attr.interest}</span>
                  <WishlistButton
                    type="attraction"
                    slug={attr.slug}
                    label={attr.name}
                    variant="icon"
                    stopPropagation
                    className="tt-discover-card__wish"
                  />
                  <span className="tt-discover-card__season">{attr.category}</span>
                </Link>

                <div className="tt-discover-card__body">
                  <div className="tt-discover-card__sub">
                    <MapPin size={13} strokeWidth={1.8} aria-hidden="true" />
                    <Link
                      to={`/destinations/${attr.destinationSlug}`}
                      className="tt-discover-card__dest-link"
                    >
                      {attr.destinationName}
                    </Link>
                  </div>

                  <h2 className="tt-discover-card__title">
                    <Link to={`/attractions/${attr.slug}`}>{attr.name}</Link>
                  </h2>

                  <p className="tt-discover-card__summary">{attr.shortSummary}</p>

                  <div className="tt-discover-card__guidance">
                    <span>
                      <Clock size={13} strokeWidth={1.8} aria-hidden="true" />
                      {attr.visitDuration}
                    </span>
                  </div>

                  <div className="tt-discover-card__footer">
                    <span className="tt-discover-card__timing">{attr.bestTimeOfDay}</span>
                    <Link to={`/attractions/${attr.slug}`} className="tt-discover-card__cta">
                      <span>View Sight</span>
                      <ArrowRight size={14} strokeWidth={1.85} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : region === 'india' ? (
          <div className="tt-discover-regions-stack">
            {featuredGroupSections.map((group) => (
              <section
                key={group.id}
                className="tt-discover-region-section"
                aria-labelledby={`reg-${group.id}`}
              >
                <div className="tt-discover-region-section__head">
                  <div>
                    <p className="tt-eyebrow-label">{group.kicker}</p>
                    <h2 id={`reg-${group.id}`}>{group.label}</h2>
                  </div>
                  <span className="tt-discover-region-section__pill">
                    {group.items.length} Destination{group.items.length === 1 ? '' : 's'}
                  </span>
                </div>

                <div className="tt-discover-grid">
                  {group.items.map((dest) => (
                    <DestinationCard
                      key={dest.id}
                      dest={dest}
                      attractionCount={attractionCountByDestination.get(dest.slug) || 0}
                      matchedPackages={matchedPackagesBySlug.get(dest.slug) || []}
                      coveredSubLocations={getChildSubLocations(dest.slug)}
                      formatPrice={formatPrice}
                    />
                  ))}
                </div>
              </section>
            ))}

            {extendedIndiaDestinations.length > 0 && (
              <section
                className="tt-discover-region-section tt-discover-region-section--extended"
                aria-labelledby="reg-extended-india"
              >
                <div className="tt-discover-region-section__head">
                  <div>
                    <p className="tt-eyebrow-label">Additional Curated Indian Hubs</p>
                    <h2 id="reg-extended-india">Heritage &amp; Cultural Gateways</h2>
                  </div>
                </div>

                <div className="tt-discover-grid">
                  {extendedIndiaDestinations.map((dest) => (
                    <DestinationCard
                      key={dest.id}
                      dest={dest}
                      attractionCount={attractionCountByDestination.get(dest.slug) || 0}
                      matchedPackages={matchedPackagesBySlug.get(dest.slug) || []}
                      coveredSubLocations={getChildSubLocations(dest.slug)}
                      formatPrice={formatPrice}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>
        ) : (
          <div className="tt-discover-grid">
            {visibleDestinations.map((dest) => (
              <DestinationCard
                key={dest.id}
                dest={dest}
                attractionCount={attractionCountByDestination.get(dest.slug) || 0}
                matchedPackages={matchedPackagesBySlug.get(dest.slug) || []}
                coveredSubLocations={getChildSubLocations(dest.slug)}
                formatPrice={formatPrice}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

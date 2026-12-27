import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Compass, MapPin, Package, Search, Sparkles, Wand2 } from 'lucide-react'
import { usePreferences } from '../../hooks'
import { searchTravelAutocomplete } from '../../services/discoveryService'
import { fetchPackagesWithAvailability } from '../../services/packageService'
import './DestinationSearchBar.css'

/**
 * Prominent destination, attraction, package, and custom-location autocomplete search bar.
 */
export function DestinationSearchBar({
  value,
  onChangeValue,
  placeholder = 'Search any Indian state, city, attraction, or custom destination…',
  variant = 'surface',
  region = 'all',
  showRegionToggle = false,
  onSubmitFallback,
}) {
  const navigate = useNavigate()
  const { formatPrice } = usePreferences()
  const wrapperRef = useRef(null)
  const [internalQuery, setInternalQuery] = useState('')
  const [internalRegion, setInternalRegion] = useState('india')
  const [livePackages, setLivePackages] = useState([])
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let active = true
    fetchPackagesWithAvailability().then(({ items }) => {
      if (active) setLivePackages(items)
    })
    return () => {
      active = false
    }
  }, [])

  const activeRegion = showRegionToggle ? internalRegion : region
  const query = value !== undefined ? value : internalQuery
  const setQuery = (nextVal) => {
    if (value === undefined) setInternalQuery(nextVal)
    onChangeValue?.(nextVal)
  }

  const results = useMemo(
    () => searchTravelAutocomplete(query, { region: activeRegion, livePackages }),
    [query, activeRegion, livePackages],
  )

  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onClickOutside)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onClickOutside)
    }
  }, [open])

  const handleSelectUrl = (url) => {
    setOpen(false)
    navigate(url)
  }

  const handleFormSubmit = (event) => {
    event.preventDefault()
    const trimmed = query.trim()
    setOpen(false)
    if (!trimmed) {
      navigate(activeRegion !== 'all' ? `/destinations?region=${activeRegion}` : '/destinations')
      return
    }
    if (onSubmitFallback) {
      onSubmitFallback(trimmed)
      return
    }
    if (results.packages.length === 1 && results.destinations.length === 0) {
      navigate(`/packages/${results.packages[0].package_id}`)
      return
    }
    if (results.destinations.length === 1) {
      navigate(`/destinations/${results.destinations[0].slug}`)
      return
    }
    if (results.destinations.length === 0 && results.attractions.length === 1) {
      navigate(`/attractions/${results.attractions[0].slug}`)
      return
    }
    if (results.destinations.length === 0 && results.attractions.length === 0) {
      const regionQuery = activeRegion !== 'all' ? `&customRegion=${activeRegion}` : ''
      navigate(`/planner?custom=${encodeURIComponent(trimmed)}${regionQuery}`)
      return
    }
    const regionSuffix = activeRegion !== 'all' ? `&region=${activeRegion}` : ''
    navigate(`/destinations?q=${encodeURIComponent(trimmed)}${regionSuffix}`)
  }

  const trimmed = query.trim()
  const showDropdown = open && (trimmed.length > 0 || results.destinations.length > 0)

  return (
    <div ref={wrapperRef} className={`tt-dsearch tt-dsearch--${variant}`}>
      {showRegionToggle && (
        <div className="tt-dsearch__scope" role="group" aria-label="Search region scope">
          {[
            { id: 'india', label: 'India' },
            { id: 'international', label: 'International' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                setInternalRegion(opt.id)
                setOpen(true)
              }}
              className={`tt-dsearch__scope-btn ${activeRegion === opt.id ? 'is-active' : ''}`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}

      <form onSubmit={handleFormSubmit} className="tt-dsearch__form" role="search">
        <Search size={16} strokeWidth={1.85} className="tt-dsearch__icon" aria-hidden="true" />
        <label htmlFor={`dsearch-input-${variant}`} className="tt-sr-only">
          Search destinations, attractions, or custom travel spots
        </label>
        <input
          id={`dsearch-input-${variant}`}
          type="search"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value)
            setOpen(true)
          }}
                  placeholder={
            showRegionToggle && activeRegion === 'international'
              ? 'Search Japan, Switzerland, Dubai, Bali, Europe, or custom place…'
              : placeholder
          }
          className="tt-dsearch__input"
          autoComplete="off"
        />
        <button type="submit" className="tt-dsearch__submit">
          <span>Search</span>
          <ArrowRight size={14} strokeWidth={1.9} aria-hidden="true" />
        </button>
      </form>

      {showDropdown && (
        <div className="tt-dsearch__dropdown" role="listbox" aria-label="Travel suggestions">
          {results.destinations.length > 0 && (
            <div className="tt-dsearch__group">
              <p className="tt-dsearch__group-title">
                <Compass size={12} aria-hidden="true" />
                <span>
                  {trimmed
                    ? 'Matching Destinations'
                    : activeRegion === 'international'
                      ? 'Popular International Destinations'
                      : 'Popular Indian Destinations'}
                </span>
              </p>
              {results.destinations.map((dest) => {
                let metaLine = `${dest.stateOrCountry} · Travel guide · Not standalone bookable`
                if (dest.hasDedicatedPackage) {
                  metaLine = `${dest.stateOrCountry} · Standalone package available`
                } else if (dest.isSubLocation && dest.parentName) {
                  metaLine = dest.parentHasPackage
                    ? `Sub-location of ${dest.parentName} · ${dest.parentName} package available`
                    : `Sub-location of ${dest.parentName} · Custom planner supported`
                }
                return (
                  <button
                    key={dest.slug}
                    type="button"
                    onClick={() => handleSelectUrl(`/destinations/${dest.slug}`)}
                    className="tt-dsearch__item"
                  >
                    <div>
                      <strong>{dest.name}</strong>
                      <span>{metaLine}</span>
                    </div>
                    <ArrowRight size={13} aria-hidden="true" />
                  </button>
                )
              })}
            </div>
          )}

          {trimmed && results.attractions.length > 0 && (
            <div className="tt-dsearch__group">
              <p className="tt-dsearch__group-title">
                <Sparkles size={12} aria-hidden="true" />
                <span>Attractions &amp; Landmarks</span>
              </p>
              {results.attractions.map((attr) => (
                <button
                  key={attr.slug}
                  type="button"
                  onClick={() => handleSelectUrl(`/attractions/${attr.slug}`)}
                  className="tt-dsearch__item"
                >
                  <div>
                    <strong>{attr.name}</strong>
                    <span>
                      <MapPin size={11} style={{ display: 'inline', verticalAlign: '-1px' }} />{' '}
                      {attr.destinationName}
                    </span>
                  </div>
                  <ArrowRight size={13} aria-hidden="true" />
                </button>
              ))}
            </div>
          )}

          {results.packages.length > 0 && (
            <div className="tt-dsearch__group">
              <p className="tt-dsearch__group-title">
                <Package size={12} aria-hidden="true" />
                <span>Bookable Backend Packages</span>
              </p>
              {results.packages.map((pkg) => (
                <button
                  key={pkg.package_id}
                  type="button"
                  onClick={() => handleSelectUrl(`/packages/${pkg.package_id}`)}
                  className="tt-dsearch__item"
                >
                  <div>
                    <strong>{pkg.title}</strong>
                    <span>
                      {pkg.destination} · {pkg.duration} · {formatPrice(pkg.price)}
                    </span>
                  </div>
                  <ArrowRight size={13} aria-hidden="true" />
                </button>
              ))}
            </div>
          )}

          {trimmed.length >= 2 && (
            <div className="tt-dsearch__custom">
              <button
                type="button"
                onClick={() => {
                  const regionQuery = activeRegion !== 'all' ? `&customRegion=${activeRegion}` : ''
                  handleSelectUrl(`/planner?custom=${encodeURIComponent(trimmed)}${regionQuery}`)
                }}
                className="tt-dsearch__custom-btn"
              >
                <Wand2 size={14} strokeWidth={1.85} aria-hidden="true" />
                <span>
                  Plan a custom trip for <strong>&ldquo;{trimmed}&rdquo;</strong>
                </span>
                <ArrowRight size={13} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

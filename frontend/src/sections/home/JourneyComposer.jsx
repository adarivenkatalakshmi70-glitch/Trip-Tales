import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Calendar, MapPin, Minus, Plus, Users } from 'lucide-react'
import { EditorialImage } from '../../components'
import { usePreferences } from '../../hooks'
import { fetchPackagesWithAvailability } from '../../services/packageService'
import { getTomorrowIsoDate } from '../../utils/formatters'
import { MOTION_EASE } from '../../components/motion/motionPresets'
import './JourneyComposer.css'

/**
 * Interactive editorial journey composer synchronized with live W2 API packages.
 * Strictly separates India and International packages and avoids inventing fake packages when unavailable.
 */
export function JourneyComposer() {
  const navigate = useNavigate()
  const { formatPrice } = usePreferences()
  const [packages, setPackages] = useState([])
  const [loading, setLoading] = useState(true)
  const [regionTab, setRegionTab] = useState('india')
  const [selectedId, setSelectedId] = useState('')
  const [departureDate, setDepartureDate] = useState('')
  const [travelers, setTravelers] = useState(2)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    fetchPackagesWithAvailability()
      .then(({ items }) => {
        if (!active) return
        setPackages(items)
        const firstIndia = items.find((item) => item.region === 'india') || items[0]
        if (firstIndia) {
          setRegionTab(firstIndia.region)
          setSelectedId(firstIndia.id)
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const regionPackages = packages.filter((item) => item.region === regionTab)
  const selectedPkg =
    regionPackages.find((item) => item.id === selectedId) ?? regionPackages[0] ?? null

  const maxSlots = selectedPkg?.available_slots ?? 12
  const clampedTravelers = Math.min(travelers, maxSlots)
  const estimatedTotal = selectedPkg ? selectedPkg.price * clampedTravelers : 0

  const handleRegionChange = (nextRegion) => {
    setRegionTab(nextRegion)
    const firstPkg = packages.find((item) => item.region === nextRegion)
    if (firstPkg) {
      setSelectedId(firstPkg.id)
      setTravelers((prev) => Math.min(prev, firstPkg.available_slots ?? 12))
    } else {
      setSelectedId('')
    }
    setError('')
  }

  const handlePackageChange = (newId) => {
    const nextPkg = regionPackages.find((item) => item.id === newId) ?? regionPackages[0]
    if (!nextPkg) return
    setSelectedId(newId)
    setTravelers((prev) => Math.min(prev, nextPkg.available_slots ?? 12))
    setError('')
  }

  const handleExploreSubmit = (event) => {
    event.preventDefault()
    if (!selectedPkg) {
      navigate(`/planner?mode=chat`)
      return
    }
    if (!departureDate) {
      setError('Select your preferred departure date to continue.')
      return
    }
    setError('')
    const params = new URLSearchParams({
      region: regionTab,
      destination: selectedPkg.destination,
      date: departureDate,
      travelers: String(clampedTravelers),
    })
    navigate(`/packages?${params.toString()}`)
  }

  const handleDirectBook = () => {
    if (!selectedPkg) return
    if (!departureDate) {
      setError('Select your preferred departure date to continue.')
      return
    }
    setError('')
    const params = new URLSearchParams({
      date: departureDate,
      travelers: String(clampedTravelers),
    })
    navigate(`/book/${selectedPkg.package_id}?${params.toString()}`)
  }

  return (
    <section
      id="journey-composer"
      className="tt-composer"
      aria-labelledby="composer-heading"
    >
      <div className="tt-container">
        <div className="tt-composer__header">
          <span className="tt-eyebrow-label tt-composer__kicker">
            Tailor Your Departure
          </span>
          <span className="tt-eyebrow-label tt-composer__note">
            Curated in Kolkata · Live Package Availability
          </span>
        </div>

        {loading ? (
          <div style={{ padding: '2rem 0', color: 'rgba(255, 253, 248, 0.85)' }}>
            Loading live departures from booking catalog…
          </div>
        ) : !selectedPkg ? (
          <div className="tt-composer__mode-row" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '1.25rem' }}>
            <h2 id="composer-heading" className="tt-composer__headline" style={{ marginBottom: 0 }}>
              Design a custom route with our <em>conversational</em> trip planner.
            </h2>
            <p style={{ color: 'rgba(255, 253, 248, 0.85)', maxWidth: '40rem' }}>
              {packages.length === 0
                ? 'Package availability is temporarily unavailable. You can still explore destinations and plan your trip day by day in the Trip Planner.'
                : `No ${regionTab === 'india' ? 'Indian' : 'International'} packages are currently listed on the server. Switch regions above or plan a custom route.`}
            </p>
            <div className="tt-composer__actions">
              {packages.length > 0 && (
                <button
                  type="button"
                  onClick={() => handleRegionChange(regionTab === 'india' ? 'international' : 'india')}
                  className="tt-btn tt-btn--marigold"
                >
                  Switch to {regionTab === 'india' ? 'International' : 'India Journeys'}
                </button>
              )}
              <Link to="/destinations" className="tt-btn tt-btn--marigold">
                <span>Explore Destinations</span>
                <ArrowRight size={15} strokeWidth={1.85} aria-hidden="true" />
              </Link>
              <Link to="/planner" className="tt-composer__book-btn">
                Open Conversational Planner
              </Link>
            </div>
          </div>
        ) : (
          <div className="tt-composer__grid">
            <form onSubmit={handleExploreSubmit} className="tt-composer__form" noValidate>
              <div className="tt-composer__mode-row">
                <h2 id="composer-heading" className="tt-composer__sublabel">
                  Configure your journey details
                </h2>
                <div className="tt-composer__region-switch" role="tablist" aria-label="Journey scope">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={regionTab === 'india'}
                    onClick={() => handleRegionChange('india')}
                    className={regionTab === 'india' ? 'is-active' : ''}
                  >
                    India Journeys
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={regionTab === 'international'}
                    onClick={() => handleRegionChange('international')}
                    className={regionTab === 'international' ? 'is-active' : ''}
                  >
                    International
                  </button>
                </div>
              </div>

              <p className="tt-composer__headline">
                Travel to{' '}
                <em className="tt-composer__dest-highlight">{selectedPkg.destination}</em>,
                with every stay, transit and sighting paced around you.
              </p>

              <div className="tt-composer__controls">
                <label className="tt-composer__control-field tt-composer__control-field--wide">
                  <span className="tt-composer__field-label">
                    Selected {regionTab === 'india' ? 'India' : 'International'} Package
                  </span>
                  <select
                    value={selectedPkg.id}
                    onChange={(e) => handlePackageChange(e.target.value)}
                    className="tt-composer__input"
                  >
                    {regionPackages.map((pkg) => (
                      <option key={pkg.id} value={pkg.id}>
                        {pkg.destination} — {pkg.title} ({pkg.duration} · {formatPrice(pkg.price)})
                      </option>
                    ))}
                  </select>
                </label>

                <label className="tt-composer__control-field">
                  <span className="tt-composer__field-label">Departure Date</span>
                  <input
                    type="date"
                    min={getTomorrowIsoDate()}
                    value={departureDate}
                    onChange={(e) => {
                      setDepartureDate(e.target.value)
                      setError('')
                    }}
                    className="tt-composer__input tt-composer__date-input"
                  />
                </label>

                <div className="tt-composer__control-field">
                  <span className="tt-composer__field-label">Travellers</span>
                  <div className="tt-composer__counter">
                    <button
                      type="button"
                      aria-label="Fewer travelers"
                      disabled={clampedTravelers <= 1}
                      onClick={() => setTravelers((v) => Math.max(1, v - 1))}
                    >
                      <Minus size={15} strokeWidth={2} />
                    </button>
                    <span className="tt-composer__count-val" aria-live="polite">
                      {clampedTravelers} {clampedTravelers === 1 ? 'Traveller' : 'Travellers'}
                    </span>
                    <button
                      type="button"
                      aria-label="More travelers"
                      disabled={clampedTravelers >= Math.min(12, maxSlots)}
                      onClick={() => setTravelers((v) => Math.min(12, maxSlots, v + 1))}
                    >
                      <Plus size={15} strokeWidth={2} />
                    </button>
                  </div>
                </div>
              </div>

              {error && (
                <p className="tt-composer__error" role="alert">
                  {error}
                </p>
              )}

              <div className="tt-composer__summary-panel">
                <div className="tt-composer__summary-item">
                  <span>Selected Package</span>
                  <strong>{selectedPkg.title}</strong>
                </div>
                <div className="tt-composer__summary-item">
                  <span>Duration</span>
                  <strong>
                    <Calendar size={13} aria-hidden="true" /> {selectedPkg.duration} ·{' '}
                    <Users size={13} aria-hidden="true" /> {clampedTravelers}{' '}
                    {clampedTravelers === 1 ? 'Guest' : 'Guests'}
                  </strong>
                </div>
                <div className="tt-composer__summary-item">
                  <span>Estimated Package Total</span>
                  <strong className="tt-composer__total-inr">
                    {formatPrice(estimatedTotal)}
                  </strong>
                </div>
              </div>

              <div className="tt-composer__actions">
                <button type="submit" className="tt-btn tt-btn--marigold">
                  <span>Explore {selectedPkg.destination} Packages</span>
                  <ArrowRight size={15} strokeWidth={1.85} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={handleDirectBook}
                  className="tt-composer__book-btn"
                >
                  Book Now
                </button>
              </div>
            </form>

            <div className="tt-composer__preview">
              <div className="tt-composer__preview-frame">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedPkg.id}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: MOTION_EASE }}
                    style={{ width: '100%', height: '100%' }}
                  >
                    <EditorialImage
                      src={selectedPkg.image}
                      fallbackSrc={selectedPkg.fallbackImage}
                      alt={selectedPkg.alt}
                      className="tt-composer__preview-img"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="tt-composer__preview-meta">
                <span className="tt-composer__preview-loc">
                  <MapPin size={13} aria-hidden="true" /> {selectedPkg.locationLabel}
                </span>
                <span className="tt-composer__preview-price">
                  {formatPrice(selectedPkg.price)} / person
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

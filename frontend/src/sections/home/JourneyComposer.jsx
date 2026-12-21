import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Calendar, MapPin, Minus, Plus } from 'lucide-react'
import { EditorialImage } from '../../components'
import { PACKAGES_CATALOG } from '../../data/packagesCatalog'
import { fetchPackages } from '../../services/packageService'
import { formatINR, getTomorrowIsoDate } from '../../utils/formatters'
import { MOTION_EASE } from '../../components/motion/motionPresets'
import './JourneyComposer.css'

/**
 * Interactive editorial journey composer connected cleanly to Package Listing & Booking.
 */
export function JourneyComposer() {
  const navigate = useNavigate()
  const [packages, setPackages] = useState(PACKAGES_CATALOG)
  const [selectedSlug, setSelectedSlug] = useState('udaipur-mewar-palaces')
  const [departureDate, setDepartureDate] = useState('')
  const [travelers, setTravelers] = useState(2)
  const [error, setError] = useState('')

  // Show the live names and prices; the built-in list is only a placeholder
  // while they load.
  useEffect(() => {
    let active = true
    fetchPackages()
      .then(({ items }) => {
        if (active && items.length > 0) setPackages(items)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  const selectedPkg = packages.find((item) => item.slug === selectedSlug) ?? packages[0]
  const estimatedTotal = selectedPkg.price * travelers

  const handlePackageChange = (slug) => {
    setSelectedSlug(slug)
    setError('')
  }

  const handleExploreSubmit = (event) => {
    event.preventDefault()
    if (!departureDate) {
      setError('Select your preferred departure date to continue.')
      return
    }
    setError('')
    const params = new URLSearchParams({
      destination: selectedPkg.destination,
      date: departureDate,
      travelers: String(travelers),
    })
    navigate(`/packages?${params.toString()}`)
  }

  const handleDirectBook = () => {
    if (!departureDate) {
      setError('Select your preferred departure date to continue.')
      return
    }
    setError('')
    const params = new URLSearchParams({
      date: departureDate,
      travelers: String(travelers),
    })
    navigate(`/book/${selectedPkg.slug}?${params.toString()}`)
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
            Curated in Kolkata · Daily Breakfast, Evening Snacks &amp; Dinner Included
          </span>
        </div>

        <div className="tt-composer__grid">
          <form onSubmit={handleExploreSubmit} className="tt-composer__form" noValidate>
            <h2 id="composer-heading" className="tt-composer__sublabel">
              Configure your journey details
            </h2>

            <p className="tt-composer__headline">
              Travel to{' '}
              <em className="tt-composer__dest-highlight">{selectedPkg.destination}</em>,
              with every stay, meal and transfer paced around you.
            </p>

            {/* Unclipped, crystal-clear form controls */}
            <div className="tt-composer__controls">
              <label className="tt-composer__control-field tt-composer__control-field--wide">
                <span className="tt-composer__field-label">Selected Package</span>
                <select
                  value={selectedPkg.slug}
                  onChange={(e) => handlePackageChange(e.target.value)}
                  className="tt-composer__input"
                >
                  {packages.map((pkg) => (
                    <option key={pkg.slug} value={pkg.slug}>
                      {pkg.destination} — {pkg.name} ({pkg.duration} · {formatINR(pkg.price)})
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
                    disabled={travelers <= 1}
                    onClick={() => setTravelers((v) => Math.max(1, v - 1))}
                  >
                    <Minus size={15} strokeWidth={2} />
                  </button>
                  <span className="tt-composer__count-val" aria-live="polite">
                    {travelers} {travelers === 1 ? 'Traveller' : 'Travellers'}
                  </span>
                  <button
                    type="button"
                    aria-label="More travelers"
                    disabled={travelers >= 12}
                    onClick={() => setTravelers((v) => Math.min(12, v + 1))}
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

            {/* Synchronized Summary Bar */}
            <div className="tt-composer__summary-panel">
              <div className="tt-composer__summary-item">
                <span>Selected Package</span>
                <strong>{selectedPkg.name}</strong>
              </div>
              <div className="tt-composer__summary-item">
                <span>Duration</span>
                <strong>
                  <Calendar size={13} aria-hidden="true" /> {selectedPkg.duration}
                </strong>
              </div>
              <div className="tt-composer__summary-item">
                <span>Estimated Package Total ({travelers} × {formatINR(selectedPkg.price)})</span>
                <strong className="tt-composer__total-inr">
                  {formatINR(estimatedTotal)}
                </strong>
              </div>
            </div>

            <div className="tt-composer__actions">
              <button type="submit" className="tt-btn tt-btn--marigold">
                <span>Explore {selectedPkg.destination} Trips</span>
                <ArrowRight size={15} strokeWidth={1.85} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleDirectBook}
                className="tt-composer__book-btn"
              >
                Book This Package
              </button>
            </div>
          </form>

          {/* Synchronized Editorial Preview Frame */}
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
                {formatINR(selectedPkg.price)} / person
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  BookmarkCheck,
  BookmarkPlus,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  FolderOpen,
  Info,
  MapPin,
  Minus,
  Navigation,
  Plus,
  RefreshCw,
  Sparkles,
  Trash2,
  Users,
  Wand2,
} from 'lucide-react'
import { EditorialImage, InteractiveRouteMap, PlannerChatbot } from '../components'
import { DESTINATIONS_CATALOG, TRAVEL_INTERESTS } from '../data/destinationsCatalog'
import { SUB_LOCATIONS_CATALOG } from '../data/subLocationsCatalog'
import { useGsapContext, usePreferences } from '../hooks'
import { getChildSubLocations, getDestinationBySlug } from '../services/discoveryService'
import {
  addCatalogAttractionToDay,
  addSubLocationToDay,
  BUDGET_TIERS,
  deleteSavedTrip,
  fetchSavedTrips,
  generateItinerary,
  PACE_OPTIONS,
  regenerateStopInDay,
  regenerateWholeDay,
  removeStopFromDay,
  reorderStopInDay,
  resolvePlannerDestination,
  saveGeneratedTrip,
} from '../services/tripPlannerService'
import { formatINR } from '../utils/formatters'
import './TripPlannerPage.css'

const PLANNER_INTEREST_TAGS = TRAVEL_INTERESTS.filter((t) => t !== 'All')

/**
 * Interactive Trip Planner (/planner).
 * Creates catalog-driven day-wise itineraries across Indian states, international frontiers, or custom locations.
 */
export function TripPlannerPage() {
  const [searchParams] = useSearchParams()
  const urlDestSlug = searchParams.get('destination') || ''
  const urlCustom = searchParams.get('custom') || ''
  const urlMode = searchParams.get('mode') === 'guided' ? 'guided' : 'chat'
  return (
    <TripPlannerContent
      key={`${urlDestSlug || 'default'}-${urlCustom || 'none'}`}
      urlDestSlug={urlDestSlug}
      urlCustom={urlCustom}
      urlMode={urlMode}
    />
  )
}

function TripPlannerContent({ urlDestSlug, urlCustom, urlMode }) {
  const pageRef = useRef(null)
  const workspaceRef = useRef(null)
  const { currency, isDefaultCurrency, formatPrice } = usePreferences()

  const initialMatch = useMemo(() => {
    if (urlCustom) {
      return resolvePlannerDestination({ customDestination: urlCustom })
    }
    return {
      destination: getDestinationBySlug(urlDestSlug) || DESTINATIONS_CATALOG[0],
      isCustom: false,
    }
  }, [urlDestSlug, urlCustom])

  const [plannerMode, setPlannerMode] = useState(urlMode)
  // Form inputs
  const [useCustomPlace, setUseCustomPlace] = useState(Boolean(urlCustom && initialMatch.isCustom))
  const [destinationSlug, setDestinationSlug] = useState(
    initialMatch.isCustom ? DESTINATIONS_CATALOG[0].slug : initialMatch.destination.slug,
  )
  const [customDestination, setCustomDestination] = useState(urlCustom || '')
  const [customRegion, setCustomRegion] = useState('india')
  const [durationDays, setDurationDays] = useState(4)
  const [travelers, setTravelers] = useState(2)
  const [interests, setInterests] = useState(() => initialMatch.destination.travelInterests.slice(0, 2))
  const [budgetTier, setBudgetTier] = useState('comfort')
  const [pace, setPace] = useState('balanced')
  const [preferencesNote, setPreferencesNote] = useState('')

  // Workspace & Persistence state
  const [activeTrip, setActiveTrip] = useState(null)
  const [plannerDisclaimer, setPlannerDisclaimer] = useState('')
  const [selectedStopId, setSelectedStopId] = useState(null)
  const [generating, setGenerating] = useState(false)
  const [formError, setFormError] = useState('')

  const [savedTrips, setSavedTrips] = useState([])
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false)
  const [saveMessage, setSaveMessage] = useState('')
  const [addDayTarget, setAddDayTarget] = useState(0)

  const indiaDestinations = useMemo(
    () => DESTINATIONS_CATALOG.filter((d) => d.region === 'india'),
    [],
  )
  const intlDestinations = useMemo(
    () => DESTINATIONS_CATALOG.filter((d) => d.region === 'international'),
    [],
  )

  const selectedDestinationObj = useMemo(() => {
    if (useCustomPlace && customDestination.trim()) {
      return resolvePlannerDestination({
        customDestination: customDestination.trim(),
        customRegion,
        interests,
        durationDays,
      }).destination
    }
    return getDestinationBySlug(destinationSlug) || DESTINATIONS_CATALOG[0]
  }, [useCustomPlace, customDestination, customRegion, interests, durationDays, destinationSlug])

  useEffect(() => {
    let active = true
    fetchSavedTrips()
      .then(({ items }) => {
        if (active) setSavedTrips(items)
      })
      .catch(() => {
        // Ignore initial load error gracefully
      })
    return () => {
      active = false
    }
  }, [])

  useGsapContext((_, { gsap }) => {
    const blocks = pageRef.current?.querySelectorAll('.tt-planner-reveal')
    if (!blocks || blocks.length === 0) return

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        blocks,
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.05,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        },
      )
    })
  }, pageRef)

  const handleChatbotTripApplied = (trip, disclaimer, draft) => {
    setActiveTrip(trip)
    setPlannerDisclaimer(disclaimer || '')
    setSelectedStopId(trip.days?.[0]?.stops?.[0]?.id || null)
    setAddDayTarget(Math.min(1, (trip.days?.length || 1) - 1))
    setSaveMessage('')
    if (draft?.destinationSlug && draft.destinationSlug !== '__custom__') {
      setUseCustomPlace(false)
      setDestinationSlug(draft.destinationSlug)
    } else if (draft?.customDestination) {
      setUseCustomPlace(true)
      setCustomDestination(draft.customDestination)
    }
    if (draft?.durationDays) setDurationDays(draft.durationDays)
    if (draft?.travelers) setTravelers(draft.travelers)
    if (draft?.budgetTier) setBudgetTier(draft.budgetTier)
    if (draft?.pace) setPace(draft.pace)
    if (Array.isArray(draft?.interests) && draft.interests.length > 0) {
      setInterests(draft.interests)
    }
  }

  const handleDestinationChange = (nextSlug) => {
    setDestinationSlug(nextSlug)
    const dest = getDestinationBySlug(nextSlug)
    if (dest) {
      setInterests(dest.travelInterests.slice(0, 2))
    }
  }

  const toggleInterest = (tag) => {
    setInterests((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag],
    )
  }

  const runGeneration = async (e) => {
    if (e) e.preventDefault()
    setFormError('')
    setSaveMessage('')

    if (useCustomPlace && customDestination.trim().length < 2) {
      setFormError('Enter your desired destination name or switch back to the curated atlas.')
      return
    }

    if (interests.length === 0) {
      setFormError('Select at least one travel interest to tailor recommendations.')
      return
    }

    setGenerating(true)
    try {
      const { trip, disclaimer } = await generateItinerary({
        destinationSlug,
        customDestination: useCustomPlace ? customDestination.trim() : '',
        customRegion,
        durationDays,
        travelers,
        interests,
        budgetTier,
        pace,
        preferencesNote,
      })

      setActiveTrip(trip)
      setPlannerDisclaimer(disclaimer)
      setSelectedStopId(trip.days?.[0]?.stops?.[0]?.id || null)
      setAddDayTarget(Math.min(1, (trip.days?.length || 1) - 1))

      requestAnimationFrame(() => {
        workspaceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    } catch (err) {
      setFormError(err.message || 'Unable to generate itinerary.')
    } finally {
      setGenerating(false)
    }
  }

  const handleReorderStop = (dayIndex, stopIndex, direction) => {
    setActiveTrip((prev) => (prev ? reorderStopInDay(prev, dayIndex, stopIndex, direction) : prev))
    setSaveMessage('')
  }

  const handleRemoveStop = (dayIndex, stopIndex) => {
    setActiveTrip((prev) => (prev ? removeStopFromDay(prev, dayIndex, stopIndex) : prev))
    setSaveMessage('')
  }

  const handleRegenerateStop = (dayIndex, stopIndex) => {
    setActiveTrip((prev) => {
      if (!prev) return prev
      const next = regenerateStopInDay(prev, dayIndex, stopIndex)
      const replacementStop = next.days[dayIndex]?.stops[stopIndex]
      if (replacementStop) setSelectedStopId(replacementStop.id)
      return next
    })
    setSaveMessage('')
  }

  const handleRegenerateDay = (dayIndex) => {
    setActiveTrip((prev) => {
      if (!prev) return prev
      const next = regenerateWholeDay(prev, dayIndex)
      const firstOfDay = next.days[dayIndex]?.stops?.[0]
      if (firstOfDay) setSelectedStopId(firstOfDay.id)
      return next
    })
    setSaveMessage('')
  }

  const handleAddRecommendedAttraction = (attractionSlug) => {
    setActiveTrip((prev) => {
      if (!prev) return prev
      const targetIdx = Math.min(addDayTarget, prev.days.length - 1)
      const next = addCatalogAttractionToDay(prev, attractionSlug, targetIdx)
      const addedStop = next.days[targetIdx]?.stops[next.days[targetIdx].stops.length - 1]
      if (addedStop) setSelectedStopId(addedStop.id)
      return next
    })
    setSaveMessage('')
  }

  const handleAddSubLocationStop = (subSlug) => {
    setActiveTrip((prev) => {
      if (!prev) return prev
      const targetIdx = Math.min(addDayTarget, prev.days.length - 1)
      const next = addSubLocationToDay(prev, subSlug, targetIdx)
      const addedStop = next.days[targetIdx]?.stops[next.days[targetIdx].stops.length - 1]
      if (addedStop) setSelectedStopId(addedStop.id)
      return next
    })
    setSaveMessage('')
  }

  const activeTripSubLocations = useMemo(() => {
    if (!activeTrip?.destinationSlug) return []
    const currentDest = getDestinationBySlug(activeTrip.destinationSlug)
    const parentSlug = currentDest?.parentSlug || activeTrip.destinationSlug
    return getChildSubLocations(parentSlug)
  }, [activeTrip])

  const handleSaveTrip = async () => {
    if (!activeTrip) return
    const { items, mode } = await saveGeneratedTrip(activeTrip)
    setSavedTrips(items)
    setSaveMessage(
      mode === 'api'
        ? 'Itinerary saved to your Trip Tales account.'
        : 'Simulated itinerary saved locally in this browser.',
    )
  }

  const handleOpenSavedTrip = (savedTrip) => {
    setActiveTrip(savedTrip)
    if (savedTrip.destinationSlug?.startsWith('custom-')) {
      setUseCustomPlace(true)
      setCustomDestination(savedTrip.destinationName || '')
      setCustomRegion(savedTrip.region || 'india')
    } else {
      setUseCustomPlace(false)
      setDestinationSlug(savedTrip.destinationSlug)
    }
    setDurationDays(savedTrip.durationDays)
    setTravelers(savedTrip.travelers)
    setInterests(savedTrip.interests || [])
    setBudgetTier(savedTrip.budgetTier || 'comfort')
    setPace(savedTrip.pace || 'balanced')
    setPreferencesNote(savedTrip.preferencesNote || '')
    setPlannerDisclaimer(
      savedTrip.isSimulatedDemo
        ? 'Loaded from locally saved browser itineraries built from Trip Tales destination catalogs (no external AI API connected).'
        : 'Loaded from your saved itineraries.',
    )
    setSelectedStopId(savedTrip.days?.[0]?.stops?.[0]?.id || null)
    setAddDayTarget(Math.min(1, (savedTrip.days?.length || 1) - 1))
    setSavedDrawerOpen(false)
    setSaveMessage('')
    requestAnimationFrame(() => {
      workspaceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  const handleDeleteSavedTrip = async (tripId) => {
    const { items } = await deleteSavedTrip(tripId)
    setSavedTrips(items)
  }

  const isCurrentTripSaved = Boolean(
    activeTrip && savedTrips.some((item) => item.id === activeTrip.id),
  )

  return (
    <div ref={pageRef} className="tt-page">
      <div className="tt-container">
        <header className="tt-page-header tt-planner-header">
          <div>
            <p className="tt-eyebrow-label tt-planner-kicker">
              Trip Planner · Catalog &amp; Custom Route Builder
            </p>
            <h1 className="tt-page-title">Compose Your Custom Journey</h1>
          </div>

          <div className="tt-planner-header-aside">
            <p className="tt-planner-lead">
              Choose from every Indian state and international frontier — or type any custom town —
              to build an editable day-by-day route with interactive map pins and realistic INR
              estimates.
            </p>

            <div className="tt-planner-header-controls">
              <div className="tt-planner-view-switch" role="tablist" aria-label="Planner mode">
                <button
                  type="button"
                  role="tab"
                  aria-selected={plannerMode === 'guided'}
                  onClick={() => setPlannerMode('guided')}
                  className={`tt-planner-mode-tab ${plannerMode === 'guided' ? 'is-active' : ''}`}
                >
                  Guided Builder
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={plannerMode === 'chat'}
                  onClick={() => setPlannerMode('chat')}
                  className={`tt-planner-mode-tab ${plannerMode === 'chat' ? 'is-active' : ''}`}
                >
                  Conversational Assistant
                </button>
              </div>

              <button
                type="button"
                onClick={() => setSavedDrawerOpen((v) => !v)}
                aria-expanded={savedDrawerOpen}
                className="tt-btn tt-btn--outline"
              >
                <FolderOpen size={15} strokeWidth={1.85} aria-hidden="true" />
                <span>Saved Trips</span>
              </button>
            </div>
          </div>
        </header>

        {/* Saved Trips Shelf */}
        {savedDrawerOpen && (
          <section className="tt-saved-trips-shelf" aria-label="Saved itineraries">
            <div className="tt-saved-trips-shelf__head">
              <div>
                <p className="tt-eyebrow-label">Local Browser Archive</p>
                <h2>Revisit Saved Trips</h2>
              </div>
              <button
                type="button"
                onClick={() => setSavedDrawerOpen(false)}
                className="tt-planner-text-btn"
              >
                Close Drawer
              </button>
            </div>

            {savedTrips.length === 0 ? (
              <p className="tt-saved-trips-shelf__empty">
                No trips saved yet. Generate an itinerary below and select &ldquo;Save Trip&rdquo;
                to revisit or customize it later.
              </p>
            ) : (
              <div className="tt-saved-trips-grid">
                {savedTrips.map((item) => (
                  <article key={item.id} className="tt-saved-trip-card">
                    <div className="tt-saved-trip-card__media">
                      <EditorialImage
                        src={item.heroImage}
                        fallbackSrc={item.fallbackImage}
                        alt={item.title}
                      />
                      <span className="tt-saved-trip-card__pill">Saved Route</span>
                    </div>
                    <div className="tt-saved-trip-card__body">
                      <h3>{item.title}</h3>
                      <p className="tt-saved-trip-card__meta">
                        {item.durationDays} Days · {item.travelers} Travellers · {item.budgetLabel}
                      </p>
                      {item.budgetSummary && (
                        <p className="tt-saved-trip-card__cost">
                          Est. {formatPrice(item.budgetSummary.indicativeTotalPerPerson)} / person
                        </p>
                      )}
                      <div className="tt-saved-trip-card__actions">
                        <button
                          type="button"
                          onClick={() => handleOpenSavedTrip(item)}
                          className="tt-btn tt-btn--primary tt-saved-trip-open"
                        >
                          <span>Open Plan</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteSavedTrip(item.id)}
                          aria-label={`Delete saved trip ${item.title}`}
                          className="tt-saved-trip-del"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Planner Mode Workspace: Conversational Assistant (default) OR Guided Builder */}
        {plannerMode === 'chat' ? (
          <PlannerChatbot
            currentTrip={activeTrip}
            initialDestination={urlCustom || (urlDestSlug ? initialMatch.destination.name : '')}
            onApplyGeneratedTrip={handleChatbotTripApplied}
            onScrollToWorkspace={() =>
              workspaceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }
          />
        ) : (
          <section className="tt-planner-studio tt-planner-reveal" aria-label="Trip builder form">
          <div className="tt-planner-preview-col">
            <div className="tt-planner-preview-card">
              <div className="tt-planner-preview-card__media">
                <EditorialImage
                  src={selectedDestinationObj.heroImage}
                  fallbackSrc={selectedDestinationObj.fallbackImage}
                  alt={`${selectedDestinationObj.name}, ${selectedDestinationObj.stateOrCountry}`}
                />
                <span className="tt-planner-preview-card__badge">
                  {selectedDestinationObj.region === 'india' ? 'India' : 'International'}
                </span>
              </div>
              <div className="tt-planner-preview-card__body">
                <p className="tt-eyebrow-label">{selectedDestinationObj.stateOrCountry}</p>
                <h2>{selectedDestinationObj.name}</h2>
                <p className="tt-planner-preview-card__epithet">
                  {selectedDestinationObj.epithet}
                </p>
                <div className="tt-planner-preview-card__facts">
                  <span>
                    <Calendar size={13} strokeWidth={1.8} aria-hidden="true" />
                    Best window: {selectedDestinationObj.bestSeason}
                  </span>
                  <span>
                    <Compass size={13} strokeWidth={1.8} aria-hidden="true" />
                    Ideal span: {selectedDestinationObj.idealDuration}
                  </span>
                </div>
                {!useCustomPlace && (
                  <Link
                    to={`/destinations/${selectedDestinationObj.slug}`}
                    className="tt-planner-preview-card__link"
                  >
                    <span>Read Full Destination Guide</span>
                    <ArrowRight size={13} strokeWidth={1.85} aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          </div>

          <form onSubmit={runGeneration} className="tt-planner-form" noValidate>
            <div className="tt-planner-form__disclosure" role="note">
              <Info size={15} strokeWidth={1.85} aria-hidden="true" />
              <span>
                <strong>Catalog-Driven Planner:</strong> Routes and indicative budgets are composed
                locally from curated destination data without an external AI server connection.
              </span>
            </div>

            <div className="tt-planner-dest-mode" role="group" aria-label="Destination source">
              <button
                type="button"
                onClick={() => setUseCustomPlace(false)}
                className={`tt-planner-mode-tab ${!useCustomPlace ? 'is-active' : ''}`}
              >
                Curated Destination Atlas
              </button>
              <button
                type="button"
                onClick={() => setUseCustomPlace(true)}
                className={`tt-planner-mode-tab ${useCustomPlace ? 'is-active' : ''}`}
              >
                Enter Custom Place
              </button>
            </div>

            <div className="tt-planner-form__row">
              {useCustomPlace ? (
                <div className="tt-field">
                  <label htmlFor="planner-custom-dest" className="tt-field__label">
                    Custom Place or Circuit *
                  </label>
                  <div className="tt-planner-custom-wrap">
                    <input
                      id="planner-custom-dest"
                      type="text"
                      value={customDestination}
                      onChange={(e) => setCustomDestination(e.target.value)}
                      placeholder="e.g. Ziro Valley, Lonavala, Puri, Coorg…"
                      className="tt-input"
                      maxLength={80}
                    />
                    <select
                      aria-label="Custom region scope"
                      value={customRegion}
                      onChange={(e) => setCustomRegion(e.target.value)}
                      className="tt-select tt-planner-region-select"
                    >
                      <option value="india">India</option>
                      <option value="international">Global</option>
                    </select>
                  </div>
                </div>
              ) : (
                <div className="tt-field">
                  <label htmlFor="planner-destination" className="tt-field__label">
                    Destination *
                  </label>
                  <select
                    id="planner-destination"
                    value={destinationSlug}
                    onChange={(e) => handleDestinationChange(e.target.value)}
                    className="tt-select"
                  >
                    <optgroup label="All Indian States, Cities &amp; Islands">
                      {indiaDestinations.map((d) => (
                        <option key={d.slug} value={d.slug}>
                          {d.name} ({d.stateOrCountry})
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="India · Sub-Locations &amp; Valley Hubs">
                      {SUB_LOCATIONS_CATALOG.map((sub) => (
                        <option key={sub.slug} value={sub.slug}>
                          {sub.name} — {sub.parentName}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="International Frontiers">
                      {intlDestinations.map((d) => (
                        <option key={d.slug} value={d.slug}>
                          {d.name} ({d.stateOrCountry})
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>
              )}

              <div className="tt-field">
                <label htmlFor="planner-pace" className="tt-field__label">
                  Daily Pace
                </label>
                <select
                  id="planner-pace"
                  value={pace}
                  onChange={(e) => setPace(e.target.value)}
                  className="tt-select"
                >
                  {PACE_OPTIONS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="tt-planner-form__row">
              <div className="tt-field">
                <div className="tt-planner-slider-label">
                  <label htmlFor="planner-days" className="tt-field__label">
                    Duration (2–10 Days)
                  </label>
                  <span className="tt-planner-num-badge">{durationDays} Days</span>
                </div>
                <input
                  id="planner-days"
                  type="range"
                  min={2}
                  max={10}
                  value={durationDays}
                  onChange={(e) => setDurationDays(Number(e.target.value))}
                  className="tt-planner-range"
                />
                <div className="tt-planner-range-ticks" aria-hidden="true">
                  <span>2 Days</span>
                  <span>6 Days</span>
                  <span>10 Days</span>
                </div>
              </div>

              <div className="tt-field">
                <span className="tt-field__label">Travellers</span>
                <div className="tt-planner-stepper">
                  <button
                    type="button"
                    onClick={() => setTravelers((t) => Math.max(1, t - 1))}
                    aria-label="Decrease travellers"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="tt-planner-stepper__val">
                    <Users size={14} strokeWidth={1.8} aria-hidden="true" />
                    <span>
                      {travelers} Traveller{travelers === 1 ? '' : 's'}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setTravelers((t) => Math.min(12, t + 1))}
                    aria-label="Increase travellers"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            </div>

            {/* Interests */}
            <div className="tt-field">
              <span className="tt-field__label">Travel Interests *</span>
              <div className="tt-planner-interests" role="group" aria-label="Travel interests">
                {PLANNER_INTEREST_TAGS.map((tag) => {
                  const active = interests.includes(tag)
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleInterest(tag)}
                      aria-pressed={active}
                      className={`tt-planner-chip ${active ? 'is-active' : ''}`}
                    >
                      {tag}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Budget Tier */}
            <div className="tt-field">
              <span className="tt-field__label">Comfort &amp; Budget Style</span>
              <div className="tt-planner-budgets" role="radiogroup" aria-label="Budget style">
                {BUDGET_TIERS.map((tier) => {
                  const selected = budgetTier === tier.id
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setBudgetTier(tier.id)}
                      className={`tt-budget-card ${selected ? 'is-selected' : ''}`}
                    >
                      <strong>{tier.label}</strong>
                      <span>{tier.subtitle}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Additional Preferences */}
            <div className="tt-field">
              <label htmlFor="planner-notes" className="tt-field__label">
                Additional Preferences (Optional)
              </label>
              <textarea
                id="planner-notes"
                rows={2}
                value={preferencesNote}
                onChange={(e) => setPreferencesNote(e.target.value)}
                placeholder="e.g., Early sunrise temple visits, vegetarian restaurants, slower afternoon buffer for seniors..."
                className="tt-textarea"
                maxLength={280}
              />
            </div>

            {formError && <div className="tt-banner tt-banner--error">{formError}</div>}

            <div className="tt-planner-form__submit-row">
              <button type="submit" disabled={generating} className="tt-btn tt-btn--primary">
                <Wand2 size={15} strokeWidth={1.85} aria-hidden="true" />
                <span>{generating ? 'Composing Itinerary…' : 'Build Custom Itinerary'}</span>
              </button>
            </div>
          </form>
        </section>
        )}

        {/* Active Generated Itinerary Workspace */}
        {activeTrip && (
          <section
            ref={workspaceRef}
            className="tt-planner-workspace"
            aria-labelledby="generated-trip-heading"
          >
            {/* Non-external-AI transparency note */}
            <div className="tt-banner tt-banner--info tt-planner-sim-banner" role="note">
              <Info size={16} strokeWidth={1.85} aria-hidden="true" />
              <div>
                <strong>Catalog-Planned Itinerary</strong> —{' '}
                {plannerDisclaimer ||
                  'Built locally from Trip Tales destination & attraction catalogs with coordinate-derived distances and indicative INR estimates (no external cloud AI service connected).'}
              </div>
            </div>

            {saveMessage && (
              <div className="tt-banner tt-banner--success tt-planner-save-banner" role="status">
                <CheckCircle2 size={16} strokeWidth={1.85} aria-hidden="true" />
                <span>{saveMessage}</span>
              </div>
            )}

            {/* Trip Summary Masthead & Budget Breakdown */}
            <div className="tt-trip-masthead">
              <div className="tt-trip-masthead__main">
                <div className="tt-trip-masthead__badges">
                  <span className="tt-trip-pill">Custom Itinerary</span>
                  <span>{activeTrip.stateOrCountry}</span>
                  <span>·</span>
                  <span>Best Window: {activeTrip.bestSeason}</span>
                </div>

                <h2 id="generated-trip-heading">{activeTrip.title}</h2>
                <p className="tt-trip-masthead__sub">
                  {activeTrip.durationDays} Days · {activeTrip.travelers} Traveller
                  {activeTrip.travelers === 1 ? '' : 's'} · {activeTrip.budgetLabel} ·{' '}
                  {activeTrip.paceLabel}
                </p>

                {activeTrip.preferencesNote && (
                  <p className="tt-trip-masthead__note">
                    Preference note: &ldquo;{activeTrip.preferencesNote}&rdquo;
                  </p>
                )}

                <div className="tt-trip-masthead__actions">
                  <button
                    type="button"
                    onClick={handleSaveTrip}
                    className="tt-btn tt-btn--primary"
                  >
                    {isCurrentTripSaved ? (
                      <BookmarkCheck size={15} strokeWidth={1.85} aria-hidden="true" />
                    ) : (
                      <BookmarkPlus size={15} strokeWidth={1.85} aria-hidden="true" />
                    )}
                    <span>{isCurrentTripSaved ? 'Update Saved Trip' : 'Save Trip'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => runGeneration()}
                    className="tt-btn tt-btn--outline"
                  >
                    <RefreshCw size={15} strokeWidth={1.85} aria-hidden="true" />
                    <span>Regenerate Full Plan</span>
                  </button>

                  {!activeTrip.destinationSlug?.startsWith('custom-') && (
                    <Link
                      to={`/destinations/${activeTrip.destinationSlug}`}
                      className="tt-trip-guide-link"
                    >
                      <span>Destination Guide</span>
                      <ArrowRight size={14} strokeWidth={1.85} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>

              {activeTrip.budgetSummary && (
                <aside
                  className="tt-trip-budget-box"
                  aria-label="Indicative trip cost estimate"
                >
                  <p className="tt-eyebrow-label">Estimated Land Budget ({currency})</p>
                  <div className="tt-reserve-box__breakdown">
                    <div>
                      <span>Stay ({Math.max(1, activeTrip.durationDays - 1)} nights)</span>
                      <span>{formatPrice(activeTrip.budgetSummary.stayPerPerson)}</span>
                    </div>
                    <div>
                      <span>Local Transport</span>
                      <span>{formatPrice(activeTrip.budgetSummary.transportPerPerson)}</span>
                    </div>
                    <div>
                      <span>Meals Estimate</span>
                      <span>{formatPrice(activeTrip.budgetSummary.mealsPerPerson)}</span>
                    </div>
                    <div>
                      <span>Entries &amp; Activities</span>
                      <span>{formatPrice(activeTrip.budgetSummary.activitiesPerPerson)}</span>
                    </div>
                    <div className="is-total">
                      <span>Est. Per Person ({currency})</span>
                      <span>{formatPrice(activeTrip.budgetSummary.indicativeTotalPerPerson)}</span>
                    </div>
                    <div>
                      <span>
                        Group Estimate ({activeTrip.travelers} traveller
                        {activeTrip.travelers === 1 ? '' : 's'})
                      </span>
                      <strong>
                        {formatPrice(activeTrip.budgetSummary.indicativeGroupTotal)}
                      </strong>
                    </div>
                  </div>
                  <p className="tt-trip-budget-note">
                    {isDefaultCurrency
                      ? 'Indicative INR estimates exclude flights/trains to hub & seasonal surcharges.'
                      : `Static demo conversion from base ${formatINR(activeTrip.budgetSummary.indicativeGroupTotal)} INR · excludes flights & seasonal surcharges.`}
                  </p>
                </aside>
              )}
            </div>

            {/* Split Workspace: Interactive Timeline (Left) + Sticky Map & Recommendations (Right) */}
            <div className="tt-planner-grid">
              <div className="tt-planner-timeline">
                {activeTrip.days.map((day, dayIndex) => (
                  <section key={day.dayNumber} className="tt-day-block">
                    <div className="tt-day-block__head">
                      <div>
                        <p className="tt-day-block__num">Day {day.dayNumber}</p>
                        <h3>{day.theme}</h3>
                      </div>

                      <div className="tt-day-block__tools">
                        <span className="tt-day-block__cost">
                          Activities ~{formatPrice(day.estimatedDayActivitiesInr)}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRegenerateDay(dayIndex)}
                          className="tt-day-regen-btn"
                          title={`Regenerate stops for Day ${day.dayNumber}`}
                        >
                          <RefreshCw size={13} strokeWidth={1.85} aria-hidden="true" />
                          <span>Regenerate Day</span>
                        </button>
                      </div>
                    </div>

                    <div className="tt-day-stops">
                      {day.stops.map((stop, stopIndex) => {
                        const isSelected = selectedStopId === stop.id
                        return (
                          <div key={stop.id} className="tt-stop-wrapper">
                            <article
                              className={`tt-stop-card ${isSelected ? 'is-selected' : ''}`}
                              onClick={() => setSelectedStopId(stop.id)}
                            >
                              <div className="tt-stop-card__media">
                                <EditorialImage
                                  src={stop.image}
                                  fallbackSrc={stop.fallbackImage}
                                  alt={stop.title}
                                />
                                <span className="tt-stop-card__marker">
                                  #{stop.markerNumber}
                                </span>
                              </div>

                              <div className="tt-stop-card__body">
                                <div className="tt-stop-card__top">
                                  <span className="tt-stop-card__slot">{stop.slot}</span>
                                  <span className="tt-stop-card__cat">
                                    {stop.category}
                                    {stop.isCatalogAttraction ? ' · Catalog Attraction' : ''}
                                  </span>
                                </div>

                                <h4 className="tt-stop-card__title">
                                  {stop.attractionSlug ? (
                                    <Link
                                      to={`/attractions/${stop.attractionSlug}`}
                                      onClick={(e) => e.stopPropagation()}
                                    >
                                      {stop.title}
                                    </Link>
                                  ) : (
                                    stop.title
                                  )}
                                </h4>

                                <p className="tt-stop-card__desc">{stop.description}</p>

                                <div className="tt-stop-card__meta">
                                  <span>
                                    <MapPin size={13} strokeWidth={1.8} aria-hidden="true" />
                                    {stop.areaLabel}
                                  </span>
                                  <span>
                                    <Clock size={13} strokeWidth={1.8} aria-hidden="true" />
                                    {stop.visitDuration}
                                  </span>
                                  <span className="tt-stop-card__cost">
                                    Est. ~{formatPrice(stop.estimatedCostInr)} / person
                                  </span>
                                </div>

                                <div
                                  className="tt-stop-card__controls"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <button
                                    type="button"
                                    disabled={stopIndex === 0}
                                    onClick={() => handleReorderStop(dayIndex, stopIndex, 'up')}
                                    aria-label={`Move ${stop.title} earlier`}
                                    title="Move up"
                                  >
                                    <ArrowUp size={13} />
                                    <span>Up</span>
                                  </button>

                                  <button
                                    type="button"
                                    disabled={stopIndex === day.stops.length - 1}
                                    onClick={() => handleReorderStop(dayIndex, stopIndex, 'down')}
                                    aria-label={`Move ${stop.title} later`}
                                    title="Move down"
                                  >
                                    <ArrowDown size={13} />
                                    <span>Down</span>
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => handleRegenerateStop(dayIndex, stopIndex)}
                                    aria-label={`Swap ${stop.title} with another option`}
                                    title="Swap stop"
                                  >
                                    <RefreshCw size={13} />
                                    <span>Swap</span>
                                  </button>

                                  <button
                                    type="button"
                                    disabled={day.stops.length <= 1}
                                    onClick={() => handleRemoveStop(dayIndex, stopIndex)}
                                    aria-label={`Remove ${stop.title} from Day ${day.dayNumber}`}
                                    title={
                                      day.stops.length <= 1
                                        ? 'Keep at least 1 stop per day'
                                        : 'Remove stop'
                                    }
                                    className="is-danger"
                                  >
                                    <Trash2 size={13} />
                                    <span>Remove</span>
                                  </button>
                                </div>
                              </div>
                            </article>

                            {/* Inter-Stop Coordinate Transit Guidance */}
                            {stop.transitToNext && (
                              <div className="tt-transit-connector">
                                <Navigation size={13} strokeWidth={1.85} aria-hidden="true" />
                                <span>
                                  Estimated transfer: <strong>{stop.transitToNext.distanceLabel}</strong>{' '}
                                  · {stop.transitToNext.durationLabel}
                                </span>
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  </section>
                ))}
              </div>

              <aside className="tt-planner-sidebar">
                <InteractiveRouteMap
                  days={activeTrip.days}
                  selectedStopId={selectedStopId}
                  onSelectStop={setSelectedStopId}
                  destinationName={activeTrip.destinationName}
                />

                {activeTripSubLocations.length > 0 && (
                  <div className="tt-rec-tray">
                    <div className="tt-rec-tray__head">
                      <div>
                        <p className="tt-eyebrow-label tt-rec-tray__kicker">
                          <MapPin size={13} strokeWidth={1.85} aria-hidden="true" />
                          <span>Regional Sub-Locations</span>
                        </p>
                        <h3>Add Sub-Location to Day {addDayTarget + 1}</h3>
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                      {activeTripSubLocations.map((sub) => (
                        <button
                          key={sub.slug}
                          type="button"
                          onClick={() => handleAddSubLocationStop(sub.slug)}
                          className="tt-planner-chip"
                          title={`Add ${sub.name} to Day ${addDayTarget + 1}`}
                        >
                          <Plus size={12} style={{ display: 'inline', verticalAlign: '-1px', marginRight: '0.25rem' }} />
                          {sub.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Recommended Catalog Attractions Tray */}
                {activeTrip.recommendedCatalogAttractions?.length > 0 && (
                  <div className="tt-rec-tray">
                    <div className="tt-rec-tray__head">
                      <div>
                        <p className="tt-eyebrow-label tt-rec-tray__kicker">
                          <Sparkles size={13} strokeWidth={1.85} aria-hidden="true" />
                          <span>Catalog Matches</span>
                        </p>
                        <h3>Add Recommended Sights</h3>
                      </div>

                      <div className="tt-rec-tray__target">
                        <label htmlFor="add-target-day">Insert into:</label>
                        <select
                          id="add-target-day"
                          value={addDayTarget}
                          onChange={(e) => setAddDayTarget(Number(e.target.value))}
                          className="tt-select"
                        >
                          {activeTrip.days.map((d, idx) => (
                            <option key={d.dayNumber} value={idx}>
                              Day {d.dayNumber}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="tt-rec-list">
                      {activeTrip.recommendedCatalogAttractions.map((rec) => {
                        const alreadyIncluded = activeTrip.days.some((d) =>
                          d.stops.some((s) => s.attractionSlug === rec.slug),
                        )
                        return (
                          <article key={rec.slug} className="tt-rec-item">
                            <div className="tt-rec-item__thumb">
                              <EditorialImage
                                src={rec.image}
                                fallbackSrc={rec.fallbackImage}
                                alt={rec.name}
                              />
                            </div>
                            <div className="tt-rec-item__body">
                              <p className="tt-rec-item__meta">
                                {rec.destinationName} · {rec.interest}
                              </p>
                              <h4>
                                <Link to={`/attractions/${rec.slug}`}>{rec.name}</Link>
                              </h4>
                              <p className="tt-rec-item__dur">{rec.visitDuration}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleAddRecommendedAttraction(rec.slug)}
                              className="tt-rec-item__add"
                              title={`Add to Day ${addDayTarget + 1}`}
                            >
                              <Plus size={14} />
                              <span>{alreadyIncluded ? 'Add Again' : 'Add'}</span>
                            </button>
                          </article>
                        )
                      })}
                    </div>
                  </div>
                )}
              </aside>
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

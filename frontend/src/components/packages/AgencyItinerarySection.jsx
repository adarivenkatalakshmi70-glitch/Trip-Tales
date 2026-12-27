import { Link } from 'react-router-dom'
import { ArrowRight, BedDouble, Clock, Compass, Info, MapPin, Sparkles, Utensils } from 'lucide-react'
import { EditorialImage } from '../common/EditorialImage'
import './AgencyItinerarySection.css'

/**
 * Editorial Travel Agency Day-by-Day Itinerary Component.
 * Supports rich per-stop photographic sequences (`day.stopDetails`) with visit durations,
 * categories, practical tips, and relaxed alternatives — plus compact numbered steps (`day.steps`).
 */
export function AgencyItinerarySection({
  title = 'Day-by-Day Journey Roadmap',
  durationLabel,
  days = [],
  isConfirmedFromSpec = false,
}) {
  if (!Array.isArray(days) || days.length === 0) return null

  return (
    <section className="tt-agency-itinerary" aria-labelledby="agency-itinerary-heading">
      <div className="tt-agency-itinerary__head">
        <div>
          <p className="tt-eyebrow-label tt-agency-itinerary__kicker">
            Curated Travel Sequence
          </p>
          <h2 id="agency-itinerary-heading">{title}</h2>
        </div>
        {durationLabel && <span className="tt-agency-itinerary__span">{durationLabel}</span>}
      </div>

      {!isConfirmedFromSpec && (
        <div className="tt-agency-itinerary__note" role="note">
          <Info size={14} strokeWidth={1.85} aria-hidden="true" />
          <span>
            Suggested sightseeing sequence tailored to destination geography. Exact hotel bookings,
            transfers, and meal inclusions apply strictly if confirmed on an active booking package.
          </span>
        </div>
      )}

      <div className="tt-agency-itinerary__list">
        {days.map((day) => {
          const hasStopDetails = Array.isArray(day.stopDetails) && day.stopDetails.length > 0
          return (
            <article key={`${day.dayNumber}-${day.title}`} className="tt-agency-day">
              <div className="tt-agency-day__media-col">
                <div className="tt-agency-day__photo">
                  <EditorialImage
                    src={day.image}
                    fallbackSrc={day.fallbackImage}
                    alt={day.imageCaption || day.title}
                  />
                  <span className="tt-agency-day__badge">{day.dayNumber}</span>
                </div>
                {day.imageCaption && (
                  <p className="tt-agency-day__caption">{day.imageCaption}</p>
                )}
              </div>

              <div className="tt-agency-day__content">
                <div className="tt-agency-day__loc">
                  <MapPin size={13} strokeWidth={1.85} aria-hidden="true" />
                  <span>{day.locationCovered}</span>
                  {day.visitDuration && (
                    <span className="tt-agency-day__dur">
                      <Clock size={12} strokeWidth={1.85} aria-hidden="true" />
                      {day.visitDuration}
                    </span>
                  )}
                </div>

                <h3 className="tt-agency-day__title">
                  {day.dayNumber} — {day.title}
                </h3>

                {day.narrative && <p className="tt-agency-day__narrative">{day.narrative}</p>}

                {day.transferGuidance && (
                  <p className="tt-agency-day__transfer">
                    <strong>Route &amp; Transfers:</strong> {day.transferGuidance}
                  </p>
                )}

                {hasStopDetails ? (
                  <div className="tt-agency-stop-cards">
                    {day.stopDetails.map((stop, sIdx) => (
                      <article key={`${day.dayNumber}-${stop.name}`} className="tt-stop-detail-card">
                        <div className="tt-stop-detail-card__thumb">
                          <EditorialImage
                            src={stop.image}
                            fallbackSrc={day.fallbackImage}
                            alt={stop.name}
                          />
                          <span className="tt-stop-detail-card__idx">
                            {String(sIdx + 1).padStart(2, '0')}
                          </span>
                        </div>

                        <div className="tt-stop-detail-card__body">
                          <div className="tt-stop-detail-card__top">
                            <span className="tt-stop-detail-card__cat">{stop.category}</span>
                            {stop.duration && (
                              <span className="tt-stop-detail-card__dur">
                                <Clock size={11} aria-hidden="true" />
                                {stop.duration}
                              </span>
                            )}
                          </div>

                          <h4>
                            {stop.attractionSlug ? (
                              <Link to={`/attractions/${stop.attractionSlug}`}>{stop.name}</Link>
                            ) : (
                              stop.name
                            )}
                          </h4>

                          <p className="tt-stop-detail-card__desc">{stop.description}</p>
                          {stop.experience && (
                            <p className="tt-stop-detail-card__exp">
                              <strong>What to expect:</strong> {stop.experience}
                            </p>
                          )}
                          {stop.tip && (
                            <p className="tt-stop-detail-card__tip">
                              <strong>Tip:</strong> {stop.tip}
                            </p>
                          )}
                          {stop.attractionSlug && (
                            <Link
                              to={`/attractions/${stop.attractionSlug}`}
                              className="tt-stop-detail-card__link"
                            >
                              <span>Open attraction guide</span>
                              <ArrowRight size={12} aria-hidden="true" />
                            </Link>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <ol className="tt-agency-steps">
                    {day.steps.map((stepText, sIdx) => (
                      <li key={`${day.dayNumber}-step-${sIdx}`}>
                        <span className="tt-agency-step-num" aria-hidden="true">
                          {sIdx + 1}
                        </span>
                        <span className="tt-agency-step-text">{stepText}</span>
                      </li>
                    ))}
                  </ol>
                )}

                {day.alternativeOption && (
                  <div className="tt-agency-day__alt" role="note">
                    <strong>{day.alternativeOption.title}:</strong> {day.alternativeOption.description}
                  </div>
                )}

                {(day.localHighlight || day.travelTip || day.confirmedStay || day.confirmedMeals) && (
                  <div className="tt-agency-day__footer">
                    {day.localHighlight && (
                      <div className="tt-agency-day__chip tt-agency-day__chip--highlight">
                        <Sparkles size={13} strokeWidth={1.85} aria-hidden="true" />
                        <span>
                          <strong>Food &amp; Local Culture:</strong> {day.localHighlight}
                        </span>
                      </div>
                    )}
                    {day.travelTip && (
                      <div className="tt-agency-day__chip">
                        <Compass size={13} strokeWidth={1.85} aria-hidden="true" />
                        <span>
                          <strong>Visitor Tip:</strong> {day.travelTip}
                        </span>
                      </div>
                    )}
                    {day.confirmedStay && (
                      <div className="tt-agency-day__chip">
                        <BedDouble size={13} strokeWidth={1.85} aria-hidden="true" />
                        <span>
                          <strong>Included Stay:</strong> {day.confirmedStay}
                        </span>
                      </div>
                    )}
                    {day.confirmedMeals && (
                      <div className="tt-agency-day__chip">
                        <Utensils size={13} strokeWidth={1.85} aria-hidden="true" />
                        <span>
                          <strong>Included Meals:</strong> {day.confirmedMeals}
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

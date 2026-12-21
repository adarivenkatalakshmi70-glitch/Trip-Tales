import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BedDouble,
  Compass,
  Info,
  MapPin,
  Route,
  ShoppingBag,
  Sparkles,
  Utensils,
} from 'lucide-react'
import { EditorialImage } from '../common/EditorialImage'
import './DestinationTravelGuideSections.css'

/**
 * Comprehensive Tripadvisor-inspired, original Trip Tales Travel Guide Sections:
 * - Curated Hotels & Stays across distinct tiers (clearly marked editorial, never live pricing)
 * - Restaurants & Local Food Specialities (no fabricated ratings or hours)
 * - Local Markets & Handicraft Quarters
 * - Sightseeing Routes & Outdoor Tracks
 * - Practical Travel Tips & Transparent Source/Image Attribution
 */
export function DestinationTravelGuideSections({ destination, guide }) {
  if (!destination || !guide) return null

  const hasStays = guide.stays?.length > 0
  const hasDining = guide.dining?.length > 0
  const hasParksOutdoor = guide.parksOutdoor?.length > 0
  const hasShopping = guide.shopping?.length > 0
  const hasRoutes = guide.routes?.length > 0
  const hasTips = guide.practicalTips?.length > 0

  return (
    <div className="tt-tguide">
      {/* Editorial & Non-Partnership Transparency Strip */}
      <div className="tt-tguide__disclosure" role="note">
        <Info size={15} strokeWidth={1.85} aria-hidden="true" />
        <span>{guide.editorialDisclaimer}</span>
      </div>

      {/* Hotels & Stays */}
      {hasStays && (
        <section className="tt-tguide__section" aria-labelledby="tguide-stays-heading">
          <div className="tt-tguide__head">
            <div>
              <p className="tt-eyebrow-label tt-tguide__kicker">
                <BedDouble size={13} strokeWidth={1.85} aria-hidden="true" />
                <span>Curated Accommodation Guide</span>
              </p>
              <h2 id="tguide-stays-heading">Where to Stay in {destination.name}</h2>
            </div>
            <Link to={`/planner?destination=${destination.slug}`} className="tt-tguide__link">
              <span>Include in Custom Planner</span>
              <ArrowRight size={14} strokeWidth={1.85} aria-hidden="true" />
            </Link>
          </div>

          <div className="tt-tguide__grid">
            {guide.stays.map((stay) => (
              <article key={stay.name} className="tt-place-card">
                <div className="tt-place-card__media">
                  <EditorialImage
                    src={stay.image}
                    fallbackSrc={guide.defaultFallbackImage}
                    alt={`${stay.name} — ${stay.area}`}
                  />
                  <span className="tt-place-card__badge">{stay.tier}</span>
                </div>
                <div className="tt-place-card__body">
                  <p className="tt-place-card__area">
                    <MapPin size={12} strokeWidth={1.8} aria-hidden="true" />
                    <span>{stay.area}</span>
                  </p>
                  <h3>{stay.name}</h3>
                  <p className="tt-place-card__desc">{stay.whyStay}</p>
                  <span className="tt-place-card__note">Editorial guide · Check live availability separately</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Local Kitchens & Restaurants */}
      {hasDining && (
        <section className="tt-tguide__section" aria-labelledby="tguide-food-heading">
          <div className="tt-tguide__head">
            <div>
              <p className="tt-eyebrow-label tt-tguide__kicker">
                <Utensils size={13} strokeWidth={1.85} aria-hidden="true" />
                <span>Culinary &amp; Iconic Kitchens</span>
              </p>
              <h2 id="tguide-food-heading">Local Food &amp; Dining in {destination.name}</h2>
            </div>
          </div>

          <div className="tt-tguide__grid">
            {guide.dining.map((spot) => (
              <article key={spot.name} className="tt-place-card">
                <div className="tt-place-card__media">
                  <EditorialImage
                    src={spot.image}
                    fallbackSrc={guide.defaultFallbackImage}
                    alt={`${spot.name} — ${spot.area}`}
                  />
                  <span className="tt-place-card__badge">{spot.category}</span>
                </div>
                <div className="tt-place-card__body">
                  <p className="tt-place-card__area">
                    <MapPin size={12} strokeWidth={1.8} aria-hidden="true" />
                    <span>{spot.area}</span>
                  </p>
                  <h3>{spot.name}</h3>
                  {spot.signatureDish && (
                    <p className="tt-place-card__signature">
                      <strong>Worth trying:</strong> {spot.signatureDish}
                    </p>
                  )}
                  <p className="tt-place-card__desc">{spot.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Parks & Green Outdoor Spaces */}
      {hasParksOutdoor && (
        <section className="tt-tguide__section" aria-labelledby="tguide-parks-heading">
          <div className="tt-tguide__head">
            <div>
              <p className="tt-eyebrow-label tt-tguide__kicker">
                <Compass size={13} strokeWidth={1.85} aria-hidden="true" />
                <span>Lakes, Gardens &amp; Outdoor Walks</span>
              </p>
              <h2 id="tguide-parks-heading">Parks &amp; Outdoor Spaces in {destination.name}</h2>
            </div>
          </div>

          <div className="tt-tguide__grid">
            {guide.parksOutdoor.map((park) => (
              <article key={park.name} className="tt-place-card">
                <div className="tt-place-card__media">
                  <EditorialImage
                    src={park.image}
                    fallbackSrc={guide.defaultFallbackImage}
                    alt={`${park.name} — ${park.area}`}
                  />
                  <span className="tt-place-card__badge">{park.category}</span>
                </div>
                <div className="tt-place-card__body">
                  <p className="tt-place-card__area">
                    <MapPin size={12} strokeWidth={1.8} aria-hidden="true" />
                    <span>{park.area}</span>
                  </p>
                  <h3>{park.name}</h3>
                  <p className="tt-place-card__desc">{park.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Shopping & Sightseeing Routes Side-by-Side when both concise */}
      {(hasShopping || hasRoutes) && (
        <div className="tt-tguide__split">
          {hasShopping && (
            <section className="tt-tguide__panel" aria-labelledby="tguide-shop-heading">
              <p className="tt-eyebrow-label tt-tguide__kicker">
                <ShoppingBag size={13} strokeWidth={1.85} aria-hidden="true" />
                <span>Markets &amp; Local Craft</span>
              </p>
              <h2 id="tguide-shop-heading">Shopping &amp; Bazaars</h2>
              <div className="tt-tguide__stack">
                {guide.shopping.map((shop) => (
                  <article key={shop.name} className="tt-compact-place-card">
                    <div className="tt-compact-place-card__thumb">
                      <EditorialImage
                        src={shop.image}
                        fallbackSrc={guide.defaultFallbackImage}
                        alt={shop.name}
                      />
                    </div>
                    <div className="tt-compact-place-card__body">
                      <span className="tt-compact-place-card__loc">{shop.area}</span>
                      <h3>{shop.name}</h3>
                      <p>{shop.craft}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {hasRoutes && (
            <section className="tt-tguide__panel tt-tguide__panel--sage" aria-labelledby="tguide-routes-heading">
              <p className="tt-eyebrow-label tt-tguide__kicker">
                <Route size={13} strokeWidth={1.85} aria-hidden="true" />
                <span>Suggested Routes</span>
              </p>
              <h2 id="tguide-routes-heading">Scenic &amp; Sightseeing Loops</h2>
              <div className="tt-tguide__stack">
                {guide.routes.map((rt) => (
                  <article key={rt.title} className="tt-compact-place-card">
                    <div className="tt-compact-place-card__thumb">
                      <EditorialImage
                        src={rt.image}
                        fallbackSrc={guide.defaultFallbackImage}
                        alt={rt.title}
                      />
                    </div>
                    <div className="tt-compact-place-card__body">
                      <span className="tt-compact-place-card__loc">
                        {rt.area} · {rt.duration}
                      </span>
                      <h3>{rt.title}</h3>
                      <p>{rt.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* Practical Travel Tips + Transparent Research & Photo Attribution */}
      {(hasTips || guide.sourceReferences?.length > 0) && (
        <section className="tt-tguide__sources" aria-label="Travel advice and editorial references">
          {hasTips && (
            <div className="tt-tguide__tips">
              <h3>
                <Compass size={16} strokeWidth={1.85} aria-hidden="true" />
                <span>On-the-Ground Practical Advice</span>
              </h3>
              <ul>
                {guide.practicalTips.map((tip) => (
                  <li key={tip}>
                    <Sparkles size={13} strokeWidth={1.85} aria-hidden="true" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="tt-tguide__refs">
            <p>
              <strong>Research References:</strong> {guide.sourceReferences.join(' · ')}
            </p>
            <p>{guide.imageCreditNote}</p>
          </div>
        </section>
      )}
    </div>
  )
}

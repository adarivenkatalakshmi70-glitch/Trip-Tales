import { Link, useLocation } from 'react-router-dom'
import { useCompare, usePreferences } from '../../hooks'
import './Footer.css'

/**
 * Editorial footer for Trip Tales India (based in Kolkata, West Bengal).
 */
export function Footer() {
  const { pathname } = useLocation()
  const { compareCount } = useCompare()
  const { countryMeta, languageMeta, currencyMeta } = usePreferences()
  const hasCompareBar = compareCount > 0 && pathname !== '/compare'

  return (
    <footer className={`tt-footer ${hasCompareBar ? 'tt-footer--with-compare' : ''}`.trim()}>
      <div className="tt-container">
        <div className="tt-footer__top">
          <div className="tt-footer__brand-col">
            <div className="tt-footer__brand">
              <span className="tt-footer__dot" aria-hidden="true" />
              <span className="tt-footer__wordmark">Trip Tales India</span>
            </div>
            <p className="tt-footer__tagline">
              Slow, story-led journeys across Kashmir, Himachal, Ladakh, Meghalaya,
              Rajasthan, Kerala, Goa, Sikkim, Andaman, Uttarakhand, and curated global
              horizons — tailored for Indian travellers.
            </p>
            <p className="tt-footer__offices">
              Curated in Kolkata, West Bengal, India
            </p>
          </div>

          <div className="tt-footer__columns">
            <div className="tt-footer__col">
              <p className="tt-footer__heading">India &amp; Islands</p>
              <ul>
                <li><Link to="/packages?destination=Kashmir">Kashmir</Link></li>
                <li><Link to="/packages?destination=Himachal">Himachal &amp; Spiti</Link></li>
                <li><Link to="/packages?destination=Ladakh">Ladakh</Link></li>
                <li><Link to="/packages?destination=Meghalaya">Meghalaya</Link></li>
                <li><Link to="/packages?destination=Rajasthan">Rajasthan</Link></li>
                <li><Link to="/packages?destination=Kerala">Kerala</Link></li>
                <li><Link to="/packages?destination=Goa">Goa</Link></li>
                <li><Link to="/packages?destination=Sikkim">Sikkim &amp; Darjeeling</Link></li>
                <li><Link to="/packages?destination=Andaman">Andaman</Link></li>
                <li><Link to="/packages?destination=Uttarakhand">Uttarakhand</Link></li>
              </ul>
            </div>

            <div className="tt-footer__col">
              <p className="tt-footer__heading">International</p>
              <ul>
                <li><Link to="/packages?region=international&destination=Japan">Japan</Link></li>
                <li><Link to="/packages?region=international&destination=Dubai">Dubai</Link></li>
                <li><Link to="/packages?region=international&destination=Bali">Bali, Indonesia</Link></li>
                <li><Link to="/packages?region=international&destination=Vietnam">Vietnam</Link></li>
                <li><Link to="/packages?region=international&destination=Thailand">Thailand</Link></li>
                <li><Link to="/packages?region=international&destination=Singapore%20%26%20Malaysia">Singapore &amp; Malaysia</Link></li>
                <li><Link to="/packages?region=international&destination=Europe">Switzerland &amp; Europe</Link></li>
              </ul>
            </div>

            <div className="tt-footer__col">
              <p className="tt-footer__heading">Traveler Desk</p>
              <ul>
                <li><Link to="/destinations">Destination Atlas</Link></li>
                <li><Link to="/planner">Trip Planner (Demo)</Link></li>
                <li><Link to="/saved">Saved Wishlist</Link></li>
                <li><Link to="/packages">All Packages</Link></li>
                <li><Link to="/compare">Compare Packages</Link></li>
                <li><Link to="/book">Book a Journey</Link></li>
                <li><Link to="/bookings">My Bookings</Link></li>
                <li><Link to="/bookings/history">Booking History</Link></li>
                <li><Link to="/login">Traveler Sign In</Link></li>
                <li><Link to="/register">Create Account</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="tt-footer__bottom">
          <span>© {new Date().getFullYear()} Trip Tales India · Kolkata, West Bengal</span>
          <span>
            {countryMeta.name} · {languageMeta.name} · Display {currencyMeta.code} (Base INR)
          </span>
        </div>
      </div>
    </footer>
  )
}

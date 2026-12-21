import { AuthProvider } from '../../context/AuthContext'
import { CompareProvider } from '../../context/CompareContext'
import { PreferencesProvider } from '../../context/PreferencesContext'
import { WishlistProvider } from '../../context/WishlistContext'
import { MotionProvider } from '../motion/MotionProvider'
import { SmoothScrollProvider } from './SmoothScrollProvider'

/**
 * Root application providers composing Preferences, Auth, Wishlist, Compare, Motion configuration, and Lenis + GSAP ScrollTrigger.
 */
export function AppProviders({ children }) {
  return (
    <PreferencesProvider>
      <AuthProvider>
        <WishlistProvider>
          <CompareProvider>
            <MotionProvider>
              <SmoothScrollProvider>{children}</SmoothScrollProvider>
            </MotionProvider>
          </CompareProvider>
        </WishlistProvider>
      </AuthProvider>
    </PreferencesProvider>
  )
}

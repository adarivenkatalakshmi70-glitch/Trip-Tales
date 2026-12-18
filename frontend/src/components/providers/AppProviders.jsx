import { AuthProvider } from '../../context/AuthContext'
import { MotionProvider } from '../motion/MotionProvider'
import { SmoothScrollProvider } from './SmoothScrollProvider'

/**
 * Root application providers composing Auth, Motion configuration, and Lenis + GSAP ScrollTrigger.
 */
export function AppProviders({ children }) {
  return (
    <AuthProvider>
      <MotionProvider>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </MotionProvider>
    </AuthProvider>
  )
}

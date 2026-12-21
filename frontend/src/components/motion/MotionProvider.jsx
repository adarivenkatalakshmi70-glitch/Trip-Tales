import { MotionConfig } from 'motion/react'
import { MOTION_TRANSITION } from './motionPresets'

/**
 * Configures global Motion behavior and respects the user's reduced-motion preference.
 */
export function MotionProvider({ children }) {
  return (
    <MotionConfig reducedMotion="user" transition={MOTION_TRANSITION}>
      {children}
    </MotionConfig>
  )
}

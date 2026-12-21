import { motion } from 'motion/react'
import {
  FADE_UP_VARIANTS,
  SPRING_PRESETS,
  VIEWPORT_CONFIG,
} from './motionPresets'

/**
 * Subtle viewport reveal wrapper for future UI blocks and content cards.
 */
export function MotionReveal({
  children,
  delay = 0,
  className = '',
  as = 'div',
  ...props
}) {
  const Component = motion[as] ?? motion.div

  return (
    <Component
      className={className}
      variants={FADE_UP_VARIANTS}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      custom={delay}
      {...props}
    >
      {children}
    </Component>
  )
}

/**
 * Tactile hover/tap interaction wrapper for buttons, cards, and interactive controls.
 */
export function MotionInteractive({
  children,
  className = '',
  hoverScale = 1.02,
  tapScale = 0.98,
  as = 'div',
  ...props
}) {
  const Component = motion[as] ?? motion.div

  return (
    <Component
      className={className}
      whileHover={{ scale: hoverScale }}
      whileTap={{ scale: tapScale }}
      transition={SPRING_PRESETS.snappy}
      {...props}
    >
      {children}
    </Component>
  )
}

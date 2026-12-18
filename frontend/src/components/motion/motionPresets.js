/**
 * Shared Motion transition and interaction presets for Trip Tales UI.
 */

export const MOTION_EASE = [0.16, 1, 0.3, 1]

export const MOTION_TRANSITION = {
  duration: 0.55,
  ease: MOTION_EASE,
}

export const SPRING_PRESETS = {
  snappy: {
    type: 'spring',
    stiffness: 380,
    damping: 30,
    mass: 0.8,
  },
  gentle: {
    type: 'spring',
    stiffness: 220,
    damping: 26,
    mass: 1,
  },
}

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.2,
}

export const FADE_UP_VARIANTS = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay,
      ease: MOTION_EASE,
    },
  }),
}

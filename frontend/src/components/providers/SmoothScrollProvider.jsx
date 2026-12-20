import { useEffect, useMemo, useRef } from 'react'
import { ReactLenis, useLenis } from 'lenis/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from 'motion/react'

gsap.registerPlugin(ScrollTrigger)

function ScrollTriggerSync() {
  useLenis(() => {
    ScrollTrigger.update()
  })

  return null
}

/**
 * Configures root Lenis smooth scrolling synchronized with GSAP's ticker and ScrollTrigger.
 */
export function SmoothScrollProvider({ children }) {
  const lenisRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const lenisOptions = useMemo(
    () => ({
      autoRaf: false,
      lerp: shouldReduceMotion ? 1 : 0.085,
      smoothWheel: !shouldReduceMotion,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    }),
    [shouldReduceMotion],
  )

  useEffect(() => {
    const update = (time) => {
      lenisRef.current?.lenis?.raf(time * 1000)
    }

    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)
    ScrollTrigger.refresh()

    return () => {
      gsap.ticker.remove(update)
    }
  }, [])

  return (
    <ReactLenis root ref={lenisRef} options={lenisOptions}>
      <ScrollTriggerSync />
      {children}
    </ReactLenis>
  )
}

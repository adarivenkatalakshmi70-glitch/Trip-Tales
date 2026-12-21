import { useCallback, useMemo } from 'react'
import { useLenis } from 'lenis/react'

/**
 * Subscribe to the root Lenis instance or execute a callback on each scroll tick.
 *
 * @param {Function} [callback] Optional Lenis scroll callback.
 * @param {Array} [deps] Dependency list for the scroll callback.
 * @param {number} [priority] Execution priority for the callback.
 * @returns {import('lenis').default | undefined}
 */
export function useSmoothScroll(callback, deps = [], priority = 0) {
  return useLenis(callback, deps, priority)
}

/**
 * Convenience controls for programmatic scrolling with Lenis.
 *
 * @returns {{
 *   lenis: import('lenis').default | undefined,
 *   scrollTo: (target: string | number | HTMLElement, options?: object) => void,
 *   stop: () => void,
 *   start: () => void,
 * }}
 */
export function useScrollControls() {
  const lenis = useLenis()

  const scrollTo = useCallback(
    (target, options = {}) => {
      lenis?.scrollTo(target, {
        duration: 1.15,
        ...options,
      })
    },
    [lenis],
  )

  const stop = useCallback(() => {
    lenis?.stop()
  }, [lenis])

  const start = useCallback(() => {
    lenis?.start()
  }, [lenis])

  return useMemo(
    () => ({
      lenis,
      scrollTo,
      stop,
      start,
    }),
    [lenis, scrollTo, stop, start],
  )
}

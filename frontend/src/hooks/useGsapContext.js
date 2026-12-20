import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Scopes GSAP and ScrollTrigger animations to a container ref and cleans them up
 * automatically on unmount or React StrictMode re-mount.
 *
 * @param {(ctx: gsap.Context, tools: { gsap: typeof gsap, ScrollTrigger: typeof ScrollTrigger }) => void} setup
 * @param {import('react').RefObject<HTMLElement | null>} scopeRef
 */
export function useGsapContext(setup, scopeRef) {
  useLayoutEffect(() => {
    const scopeEl = scopeRef?.current
    if (!scopeEl || typeof setup !== 'function') return undefined

    const ctx = gsap.context((self) => {
      setup(self, { gsap, ScrollTrigger })
    }, scopeEl)

    return () => {
      ctx.revert()
    }
  }, [setup, scopeRef])
}

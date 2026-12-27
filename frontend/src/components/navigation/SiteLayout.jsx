import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { useSmoothScroll } from '../../hooks'
import { CompareBar } from '../packages/CompareBar'
import { Navbar } from './Navbar'
import { Footer } from './Footer'

/**
 * Shared application layout shell with smooth scroll reset on route changes.
 */
export function SiteLayout() {
  const { pathname, search } = useLocation()
  const lenis = useSmoothScroll()

  useEffect(() => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, search, lenis])

  return (
    <>
      <Navbar />
      <main id="main-content" className="tt-main">
        <Outlet />
      </main>
      <Footer />
      <CompareBar />
    </>
  )
}

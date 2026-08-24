import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'

const LenisContext = createContext(null)

// eslint-disable-next-line react-refresh/only-export-components
export function useSmoothScroll() {
  return useContext(LenisContext)
}

/**
 * Momentum smooth-scroll via Lenis, driven by a single rAF loop.
 * - Smooths the wheel only (native touch scrolling stays untouched → best mobile feel).
 * - Skips entirely when the user prefers reduced motion (native scroll instead).
 * - Exposes stop/start/scrollTo so the mobile menu can lock the page.
 * Motion's useScroll reads real scroll position, so it stays in sync automatically.
 */
export default function SmoothScroll({ children }) {
  const lenisRef = useRef(null)
  const [api, setApi] = useState(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    const lenis = new Lenis({
      duration: 1.05,
      lerp: 0.1,
      smoothWheel: true,
      syncTouch: false, // let mobile use native scrolling
      wheelMultiplier: 1,
      touchMultiplier: 1.2,
    })
    lenisRef.current = lenis
    document.documentElement.classList.add('lenis')

    let raf
    const loop = (time) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    // One-time setup: expose the Lenis instance to consumers via context.
    // (Runs once on mount — not a cascading render.)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setApi({
      lenis,
      stop: () => lenis.stop(),
      start: () => lenis.start(),
      scrollTo: (target, opts) => lenis.scrollTo(target, opts),
    })

    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      lenisRef.current = null
      document.documentElement.classList.remove('lenis')
      setApi(null)
    }
  }, [])

  return <LenisContext.Provider value={api}>{children}</LenisContext.Provider>
}

/**
 * Fallback lock for when Lenis is disabled (reduced motion / touch):
 * toggles body overflow. Safe to call alongside Lenis stop/start.
 */
// eslint-disable-next-line react-refresh/only-export-components
export function useScrollLock() {
  const api = useSmoothScroll()
  return useCallback(
    (locked) => {
      if (locked) {
        api?.stop()
        document.body.style.overflow = 'hidden'
      } else {
        api?.start()
        document.body.style.overflow = ''
      }
    },
    [api],
  )
}

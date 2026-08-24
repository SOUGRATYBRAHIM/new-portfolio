import { useCallback, useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useSmoothScroll } from './SmoothScroll'

export const NAV_ITEMS = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

/**
 * Returns a fn(id) that smooth-scrolls to a home section.
 * If we're on another route, it navigates home first and defers the scroll
 * (Home reads location.state.scrollTo on mount).
 */
export function useGoToSection() {
  const api = useSmoothScroll()
  const navigate = useNavigate()
  const location = useLocation()

  return useCallback(
    (id) => {
      if (location.pathname === '/') {
        const el = document.getElementById(id)
        if (!el) return
        if (api?.scrollTo) api.scrollTo(el, { offset: -70 })
        else el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else {
        navigate('/', { state: { scrollTo: id } })
      }
    },
    [api, navigate, location.pathname],
  )
}

/** Scroll-spy: returns the id of the section currently near viewport center. */
export function useSectionSpy(ids, enabled = true) {
  const [active, setActive] = useState(null)

  useEffect(() => {
    if (!enabled) return
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!els.length) return

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [ids, enabled])

  // When disabled (e.g. off the home route) report no active section without
  // mutating state inside the effect.
  return enabled ? active : null
}

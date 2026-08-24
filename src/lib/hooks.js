import { useEffect, useLayoutEffect, useState } from 'react'

// Avoid React's useLayoutEffect SSR warning (harmless in this SPA, tidy anyway)
export const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect

/**
 * Subscribe to a CSS media query. Returns current match as boolean.
 */
export function useMediaQuery(query) {
  const get = () =>
    typeof window !== 'undefined' && 'matchMedia' in window
      ? window.matchMedia(query).matches
      : false

  const [matches, setMatches] = useState(get)

  useEffect(() => {
    if (typeof window === 'undefined' || !('matchMedia' in window)) return
    const mql = window.matchMedia(query)
    const onChange = () => setMatches(mql.matches)
    onChange()
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [query])

  return matches
}

/**
 * True on devices with a precise pointer + hover (desktop mice / trackpads).
 * Used to gate the custom cursor, project image-follow, and magnetic effects.
 */
export function usePointerFine() {
  return useMediaQuery('(hover: hover) and (pointer: fine)')
}

/** True when the user asked the OS to reduce motion. */
export function usePrefersReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}

/** Common breakpoint helpers. */
export function useIsMobile() {
  return useMediaQuery('(max-width: 767px)')
}

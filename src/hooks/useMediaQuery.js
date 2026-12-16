import { useEffect, useState } from 'react'

// Same breakpoint as the @media (min-width: 1024px) rules in the CSS
export const DESKTOP_QUERY = '(min-width: 1024px)'

// true while the media query matches; updates when the window is resized
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)

  useEffect(() => {
    const mql = window.matchMedia(query)
    const onChange = (event) => setMatches(event.matches)
    setMatches(mql.matches)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [query])

  return matches
}

export const useIsDesktop = () => useMediaQuery(DESKTOP_QUERY)

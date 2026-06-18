import { useState, useEffect } from 'react'

/**
 * Reusable media-query hook for responsive logic in JS.
 * @param {string} query - e.g. '(max-width: 768px)'
 * @returns {boolean} whether the query currently matches
 */
export default function useMediaQuery(query) {
  const [matches, setMatches] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches
  )

  useEffect(() => {
    const mql = window.matchMedia(query)
    const handler = (e) => setMatches(e.matches)
    setMatches(mql.matches)
    mql.addEventListener('change', handler)
    return () => mql.removeEventListener('change', handler)
  }, [query])

  return matches
}

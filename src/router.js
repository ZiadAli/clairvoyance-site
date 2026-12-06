import { useEffect, useState } from 'react'

// Minimal client-side routing: no extra dependency needed for a handful of pages.
// netlify.toml already rewrites every path to index.html, so deep links work.

const NAV_EVENT = 'cv:navigate'

export function navigate(to) {
  if (to === window.location.pathname) return
  window.history.pushState({}, '', to)
  window.dispatchEvent(new Event(NAV_EVENT))
  window.scrollTo(0, 0)
}

export function usePathname() {
  const [path, setPath] = useState(window.location.pathname)
  useEffect(() => {
    const update = () => setPath(window.location.pathname)
    window.addEventListener('popstate', update)
    window.addEventListener(NAV_EVENT, update)
    return () => {
      window.removeEventListener('popstate', update)
      window.removeEventListener(NAV_EVENT, update)
    }
  }, [])
  // Treat "/careers/" and "/careers" the same.
  return path.length > 1 ? path.replace(/\/+$/, '') : path
}

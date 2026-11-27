import { useEffect } from 'react'

/** Stops the page scrolling while `active` (Framer sets overflow: hidden on <html> for overlays). */
export function useDocumentScrollLock(active) {
  useEffect(() => {
    if (!active) return
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = previous
    }
  }, [active])
}

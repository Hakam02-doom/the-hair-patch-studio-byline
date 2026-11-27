import { useEffect, useState } from 'react'

/**
 * Tracks an element's content-box width with a ResizeObserver.
 * Returns `initial` until the first measurement (the width Framer used for its
 * server render), so the first frame matches the static markup.
 */
export function useElementWidth(ref, initial) {
  const [width, setWidth] = useState(initial)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref])
  return width
}

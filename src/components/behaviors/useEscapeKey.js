import { useEffect } from 'react'

/** Calls `onEscape` when Escape is pressed, while `active` is true. */
export function useEscapeKey(active, onEscape) {
  useEffect(() => {
    if (!active) return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onEscape()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [active, onEscape])
}

import { useEffect, useState } from 'react'
import { LEGAL_SCROLL_OFFSET } from './legal.js'

// Framer "Legal contents" code component: an "On this page" list of the
// section headings. The heading that has scrolled past the top offset is
// highlighted (white pill), clicking smooth-scrolls to the heading and
// updates the URL hash.

const token = (name, fallback) => `var(--token-${name}, ${fallback})`
const ACTIVE_BG = token('W3E87PSnA', '#FFFFFF')
const INK = token('v9fCMiKK9', '#2A2C31')
const INK_STRONG = token('KYsHHQoL6', '#121316')
const FOCUS = token('HEAoiLlTm', '#FF5A1F')

const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/** Id of the last heading whose top has passed `offset`; the first one before that. */
function useScrollSpy(ids, offset) {
  const [active, setActive] = useState(ids[0] ?? '')
  const key = ids.join('|')
  useEffect(() => {
    const list = key ? key.split('|') : []
    const update = () => {
      let current = list[0] ?? ''
      for (const id of list) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top - offset - 8 <= 0) current = id
      }
      setActive(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [key, offset])
  return active
}

/** @param items [{ id, text }] in page order; `id` is the heading element's id */
export default function LegalContents({ items, offset = LEGAL_SCROLL_OFFSET, style }) {
  const active = useScrollSpy(items.map((i) => i.id), offset)
  const [hovered, setHovered] = useState('')
  const [focused, setFocused] = useState('')

  const scrollTo = (event, id) => {
    const el = document.getElementById(id)
    if (!el) return
    event.preventDefault()
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    window.history.replaceState(window.history.state, '', `#${id}`)
  }

  return (
    <nav aria-label="On this page" style={{ ...style, display: 'flex', flexDirection: 'column', gap: '4px' }}>
      {items.map(({ id, text }) => {
        const isActive = active === id
        return (
          <a
            key={id}
            href={`#${id}`}
            onClick={(e) => scrollTo(e, id)}
            onMouseEnter={() => setHovered(id)}
            onMouseLeave={() => setHovered('')}
            onFocus={(e) => setFocused(e.currentTarget.matches(':focus-visible') ? id : '')}
            onBlur={() => setFocused('')}
            aria-current={isActive ? 'location' : undefined}
            style={{
              fontFamily: '"Hedvig Letters Sans", "Hedvig Letters Sans Placeholder", sans-serif',
              fontSize: 16,
              lineHeight: 1.4,
              letterSpacing: '-0.02em',
              padding: '8px 12px',
              borderRadius: 10,
              textDecoration: 'none',
              color: isActive || hovered === id ? INK_STRONG : INK,
              background: isActive ? ACTIVE_BG : 'transparent',
              boxShadow: isActive ? '0px 2px 8px rgba(18,19,22,0.06)' : 'none',
              outline: focused === id ? `2px solid ${FOCUS}` : 'none',
              outlineOffset: 2,
              transition: 'background 0.25s ease, color 0.25s ease, box-shadow 0.25s ease',
            }}
          >
            {text}
          </a>
        )
      })}
    </nav>
  )
}

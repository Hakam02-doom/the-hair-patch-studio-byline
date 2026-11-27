import { useEffect, useMemo, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'

// Same pattern the Framer count-up override uses: optional prefix, a number
// (with optional thousands separators / decimals), optional suffix.
const NUMBER = /^([^\d-]*)(-?[\d,]*\.?\d+)(.*)$/s

/** The Framer counters ease with an ease-out cubic: 1 - (1 - t)^3. */
export const easeOutCubic = (t) => 1 - (1 - t) ** 3

/**
 * Parses a display string such as "4.9", "29" or "4,200+" into a target number
 * and a renderer that formats intermediate values the same way (same decimals,
 * same grouping, same prefix/suffix). Returns null for non-numeric text.
 */
export function parseCount(text) {
  const match = typeof text === 'string' ? text.trim().match(NUMBER) : null
  if (!match) return null
  const [, prefix, num, suffix] = match
  const target = parseFloat(num.replace(/,/g, ''))
  if (!Number.isFinite(target)) return null
  const grouped = num.includes(',')
  const decimals = (num.split('.')[1] || '').length
  const format = (v) =>
    grouped
      ? v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
      : v.toFixed(decimals)
  return { target, render: (v) => prefix + format(v) + suffix }
}

/**
 * Counts `text` up from 0 the first time `ref` scrolls into view.
 * Shows the zero value until then; non-numeric text and reduced motion
 * return the final text untouched.
 *
 * Defaults mirror the Framer "count up" text override (1.2s, 30% visible).
 */
export function useCountUp(text, ref, { duration = 1.2, amount = 0.3 } = {}) {
  const reduceMotion = useReducedMotion()
  const parsed = useMemo(() => parseCount(text), [text])
  const enabled = Boolean(parsed) && !reduceMotion
  const inView = useInView(ref, { once: true, amount })
  // null = show the final text as written.
  const [value, setValue] = useState(() => (enabled ? 0 : null))

  useEffect(() => {
    if (!enabled) {
      setValue(null)
      return
    }
    if (!inView) {
      setValue(0)
      return
    }
    const controls = animate(0, parsed.target, {
      duration,
      ease: easeOutCubic,
      onUpdate: setValue,
      onComplete: () => setValue(null),
    })
    return () => controls.stop()
  }, [enabled, inView, parsed, duration])

  return value === null || !parsed ? text : parsed.render(value)
}

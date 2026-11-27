import { useRef } from 'react'
import { useCountUp } from './useCountUp.js'

/**
 * Text element whose number counts up from 0 when it scrolls into view.
 * Renders as `as` (default span) with any className/style passed through, so it
 * can stand in for the framer text node it replaces. Non-numeric values
 * ("Same day") render unchanged.
 */
export default function Counter({ value, as: Tag = 'span', duration, amount, ...rest }) {
  const ref = useRef(null)
  const text = useCountUp(String(value), ref, { duration, amount })
  return (
    <Tag ref={ref} {...rest}>
      {text}
    </Tag>
  )
}

import { MotionConfig } from 'motion/react'

/** Honour prefers-reduced-motion for every motion element inside (transform and layout animations are skipped). */
export default function MotionScope({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}

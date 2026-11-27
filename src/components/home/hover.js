// Shared pieces for the Framer "hover" variants rebuilt with motion.
import { motion } from 'motion/react'
import FLink from '@/components/FLink.jsx'

/** A router link that accepts motion props (whileHover, variants…). */
export const MotionLink = motion.create(FLink)

/**
 * Framer's "Hover fill" layers fade in by animating a mask gradient from
 * transparent to opaque. These are the two ends of that animation.
 */
const mask = (a) => `linear-gradient(180deg, rgba(0,0,0,${a}) 0%, rgba(0,0,0,${a}) 100%) add`
export const MASK_HIDDEN = mask(0)
export const MASK_SHOWN = mask(1)

export const hoverFill = {
  rest: { mask: MASK_HIDDEN, WebkitMask: MASK_HIDDEN },
  hover: { mask: MASK_SHOWN, WebkitMask: MASK_SHOWN },
}

/** Props for the root element of a hoverable Framer component. */
export const hoverRoot = { initial: false, animate: 'rest', whileHover: 'hover' }

/** Framer's standard "smooth" tween, used by most card hovers. */
export const smooth = (duration) => ({ type: 'tween', delay: 0, duration, ease: [0.22, 1, 0.36, 1] })

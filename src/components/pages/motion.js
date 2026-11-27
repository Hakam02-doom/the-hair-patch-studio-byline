// Motion building blocks for the inner pages, with the exact values the
// Byline Framer components use for their hover / variant transitions.
import { motion } from 'motion/react'
import FLink from '@/components/FLink.jsx'

/** A router link that accepts motion props (variants, whileHover…). */
export const MotionLink = motion.create(FLink)

/** Framer tweens. `smooth` is the card/hover curve, `ease` the chip/button one. */
export const smooth = (duration = 0.45) => ({ type: 'tween', delay: 0, duration, ease: [0.22, 1, 0.36, 1] })
export const ease = (duration = 0.25) => ({ type: 'tween', delay: 0, duration, ease: [0.44, 0, 0.56, 1] })

/**
 * Root props for a component with a Framer "hover" gesture variant: children
 * declare `rest` / `hover` variants and follow the root's state.
 */
export const hoverRoot = { initial: false, animate: 'rest', whileHover: 'hover' }

/** "Hover fill" layers fade in by animating their mask gradient to opaque. */
const mask = (a) => `linear-gradient(180deg, rgba(0,0,0,${a}) 0%, rgba(0,0,0,${a}) 100%) add`
export const MASK_HIDDEN = mask(0)
export const MASK_SHOWN = mask(1)
export const hoverFill = {
  rest: { mask: MASK_HIDDEN, WebkitMask: MASK_HIDDEN },
  hover: { mask: MASK_SHOWN, WebkitMask: MASK_SHOWN },
}
/** Initial inline style for a hover fill layer (what Framer server-renders). */
export const hoverFillStyle = (backgroundColor) => ({ backgroundColor, mask: MASK_HIDDEN, WebkitMask: MASK_HIDDEN })

/**
 * Framer's scroll "appear" effect used by section headers and lists:
 * fade up 16px, 0.6s smooth tween, once, when 30% is in view.
 */
export const appear = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { ...smooth(0.6), delay },
})

// Shared animation presets (values taken from the Byline Framer project).

// Framer's appear effect on section headers and their content groups:
// fade up 16px, tween 0.6s ease [.22, 1, .36, 1], once, when 30% is in view.
const appearEase = [0.22, 1, 0.36, 1]

/** Sections and headers fade up 16px the first time they scroll into view. */
export const reveal = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { type: 'tween', duration: 0.6, ease: appearEase, delay: 0 },
}

/** The same reveal for the group that follows a header (tiles, cards, plans…): 0.1s later. */
export const revealDelayed = {
  ...reveal,
  transition: { ...reveal.transition, delay: 0.1 },
}

/** Nav variant changes (Phone ⇄ Phone open): spring, stiffness 400, damping 40. */
export const navTransition = { type: 'spring', stiffness: 400, damping: 40, mass: 1 }

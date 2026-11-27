// Shared animation presets (values taken from the Byline Framer project).

/** Sections and headers fade up 16px the first time they scroll into view. */
export const reveal = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { type: 'spring', duration: 0.8, bounce: 0 },
}

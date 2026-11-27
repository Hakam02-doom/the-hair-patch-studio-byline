// Shared rules for the legal pages' sections and their "On this page" list.

/** Heading id for a section title (same slug rule as the Framer "Legal contents" component). */
export function legalHeadingId(title) {
  return title.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60)
}

/** Distance kept between the top of the viewport and a section heading (clears the sticky nav). */
export const LEGAL_SCROLL_OFFSET = 110

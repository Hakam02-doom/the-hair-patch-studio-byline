// Journal filter chips, in the order and with the wrapper classes of the Framer page.
// `value` is the ?topic= search param (null = "All guides").
export const TOPICS = [
  { label: 'All guides', value: null, container: 'framer-v8pip2-container' },
  { label: 'Systems', value: 'Systems', container: 'framer-2vriv3-container' },
  { label: 'Aftercare', value: 'Aftercare', container: 'framer-y1av2-container' },
  { label: 'Options', value: 'Options', container: 'framer-19zwa09-container' },
  { label: 'First visit', value: 'First visit', container: 'framer-1m8jacj-container' },
]

/** The active topic for a ?topic= value; unknown values fall back to all guides, as on the live site. */
export function resolveTopic(param) {
  return TOPICS.some((t) => t.value && t.value === param) ? param : null
}

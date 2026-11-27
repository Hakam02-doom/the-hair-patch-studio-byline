export { journal } from './journal.js'
export { services } from './services.js'

const byDateDesc = (a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0)

/** newest first, optionally leaving out the item being viewed */
export function latest(list, n, exclude) {
  return [...list].sort(byDateDesc).filter((e) => e !== exclude).slice(0, n)
}

/** a hand-picked selection, in the given order */
export function pick(list, slugs) {
  return slugs.map((s) => list.find((e) => e.slug === s)).filter(Boolean)
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

/** short: "Sep 17" · medium: "Sep 17, 2026" · long: "September 17" · full: "September 17, 2026" */
export function formatDate(iso, style = 'medium') {
  const d = new Date(iso)
  const m = MONTHS[d.getUTCMonth()]
  const day = d.getUTCDate()
  const y = d.getUTCFullYear()
  switch (style) {
    case 'short': return `${m.slice(0, 3)} ${day}`
    case 'long': return `${m} ${day}`
    case 'full': return `${m} ${day}, ${y}`
    default: return `${m.slice(0, 3)} ${day}, ${y}`
  }
}

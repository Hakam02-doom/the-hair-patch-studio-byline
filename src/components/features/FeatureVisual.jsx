import { useRef } from 'react'
import { useInView, useReducedMotion } from 'motion/react'
import { useElementWidth } from './useElementWidth.js'

// Port of the Byline "Feature visual" code component: Streak / Bars / Chips /
// Frameworks. Visuals reveal once, when 30% of them is in view, using the same
// CSS transitions (durations, easing, stagger) as the Framer original.

const token = (id, fallback) => `var(--token-${id}, ${fallback})`
const ACCENT = token('HEAoiLlTm', '#FF5A1F')
const INK = token('KYsHHQoL6', '#121316')
const BODY = token('v9fCMiKK9', '#2A2C31')
const SURFACE = token('RQKVQIJ2l', '#F7F7F5')
const MUTED = token('C8iq1r8Jl', '#C9CBD1')
const ACCENT_SOFT = token('zER_T7m2v', '#FFE3D6')
const BLUE = token('NNTSTAZx2', '#DCE8FF')
const GREEN = token('ftmGvvIgh', '#D9F2E4')
const VIOLET = token('DzpVY_2to', '#ECE3FF')
const SANS = '"Hedvig Letters Sans", "Hedvig Letters Sans Placeholder", sans-serif'
const SMALL_TEXT = { fontFamily: SANS, fontSize: '14px', lineHeight: '1.45', letterSpacing: '-0.02em', margin: '0' }
const EASE = 'cubic-bezier(0.22,1,0.36,1)'

const list = (v) => (Array.isArray(v) ? v : String(v || '').split(',')).map((s) => String(s).trim())
const toNumber = (v) => parseFloat(String(v).replace(/[^0-9.-]/g, '')) || 0

/** Reveal state shared by the animated visuals. */
function useReveal(ref) {
  const reduceMotion = useReducedMotion()
  const inView = useInView(ref, { once: true, amount: 0.3 })
  return { shown: reduceMotion || inView, animate: !reduceMotion }
}

function Streak({ data, shown, animate }) {
  const gridRef = useRef(null)
  const width = useElementWidth(gridRef, null)
  // Framer's first render uses 16 columns, then one per 22px (14px dot + 8px gap).
  const columns = width === null ? 16 : Math.max(4, Math.floor((width + 8) / 22))
  const total = Math.min(160, Math.max(columns, Math.round(toNumber(data) / columns) * columns || columns * 4))
  const rows = Math.max(1, Math.round(total / columns))
  const count = Math.min(rows, 5) * columns
  return (
    <div ref={gridRef} style={{ display: 'grid', gridTemplateColumns: `repeat(${columns}, 1fr)`, gap: '8px', width: '100%' }}>
      {Array.from({ length: count }, (_, n) => {
        const col = n % columns
        const opacity = 0.3 + (0.7 * col) / Math.max(1, columns - 1)
        return (
          <span
            key={n}
            style={{
              width: '14px',
              height: '14px',
              borderRadius: '99px',
              background: ACCENT,
              opacity: shown ? opacity : 0,
              boxShadow: n === count - 1 ? `0 0 0 4px ${ACCENT_SOFT}` : 'none',
              transition: animate ? `opacity 0.4s ease ${(col * 0.04).toFixed(2)}s` : 'none',
            }}
          />
        )
      })}
    </div>
  )
}

function Bars({ labels, data, values, shown, animate }) {
  const names = list(labels)
  const amounts = list(data).map(toNumber)
  const ends = list(values)
  const max = Math.max(1, ...amounts)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%' }}>
      {names.map((name, i) => {
        const last = i === names.length - 1
        const color = last ? INK : BODY
        return (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
              <p style={{ ...SMALL_TEXT, color }}>{name}</p>
              <p style={{ ...SMALL_TEXT, color }}>{ends[i]}</p>
            </div>
            <div style={{ height: '12px', width: '100%', borderRadius: '99px', overflow: 'hidden' }}>
              <div
                style={{
                  height: '100%',
                  width: `${Math.max(4, (100 * (amounts[i] || 0)) / max)}%`,
                  borderRadius: '99px',
                  background: last ? ACCENT : MUTED,
                  transformOrigin: 'left',
                  transform: shown ? 'scaleX(1)' : 'scaleX(0)',
                  transition: animate ? `transform 1.2s ${EASE} ${i * 0.2}s` : 'none',
                }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}

function Chips({ labels, shown, animate }) {
  const chips = list(labels).filter(Boolean)
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', width: '100%' }}>
      {chips.map((chip, i) => {
        const delay = i * 0.06
        return (
          <span
            key={i}
            style={{
              fontFamily: SANS,
              fontSize: '15px',
              lineHeight: '1.25',
              letterSpacing: '-0.02em',
              padding: '8px 14px',
              borderRadius: '99px',
              color: INK,
              background: i === chips.length - 1 ? ACCENT_SOFT : SURFACE,
              opacity: shown ? 1 : 0,
              transform: shown ? 'none' : 'translateY(8px)',
              transition: animate ? `opacity 0.4s ease ${delay}s, transform 0.4s ${EASE} ${delay}s` : 'none',
            }}
          >
            {chip}
          </span>
        )
      })}
    </div>
  )
}

const svgStyle = { width: '100%', height: 'auto', maxWidth: '96px', display: 'block' }
const FRAMEWORK_ICONS = [
  <svg key="a" viewBox="0 0 120 80" style={svgStyle}>
    <rect x="42" y="2" width="36" height="20" rx="5" fill={ACCENT} />
    <path d="M60,22 L24,50 M60,22 L60,50 M60,22 L96,50" stroke={MUTED} strokeWidth="2" fill="none" />
    <rect x="6" y="50" width="36" height="20" rx="5" fill={ACCENT_SOFT} />
    <rect x="42" y="50" width="36" height="20" rx="5" fill={ACCENT_SOFT} />
    <rect x="78" y="50" width="36" height="20" rx="5" fill={ACCENT_SOFT} />
  </svg>,
  <svg key="b" viewBox="0 0 120 80" style={svgStyle}>
    <circle cx="24" cy="26" r="14" fill={BLUE} />
    <circle cx="60" cy="26" r="14" fill={ACCENT_SOFT} />
    <circle cx="96" cy="26" r="14" fill={GREEN} />
    <circle cx="24" cy="60" r="14" fill={VIOLET} />
    <circle cx="60" cy="60" r="14" fill={ACCENT} />
    <circle cx="96" cy="60" r="14" fill={INK} />
  </svg>,
  <svg key="c" viewBox="0 0 120 80" style={svgStyle}>
    {[22, 28, 34, 42, 50, 60].map((h, i) => (
      <rect key={i} x={4 + i * 16} y={76 - h} width="12" height={h} rx="3" fill={ACCENT_SOFT} />
    ))}
    <rect x="100" y="4" width="12" height="72" rx="3" fill={ACCENT} />
  </svg>,
]

/** Static in the original too: three illustrated steps with captions. */
function Frameworks({ labels }) {
  const names = list(labels)
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(88px, 1fr))', gap: '8px', width: '100%' }}>
      {FRAMEWORK_ICONS.map((icon, i) => (
        <div
          key={i}
          style={{ minWidth: '0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', padding: '16px 8px 12px', borderRadius: '16px', background: SURFACE }}
        >
          <div style={{ width: '100%', maxWidth: '120px', display: 'flex', justifyContent: 'center' }}>{icon}</div>
          <p style={{ ...SMALL_TEXT, color: BODY, textAlign: 'center', overflowWrap: 'anywhere' }}>{names[i] || ''}</p>
        </div>
      ))}
    </div>
  )
}

function defaultLabel({ visual, data, labels, values }) {
  if (visual === 'Streak') return `${toNumber(data)} issues in a row`
  if (visual === 'Bars') return list(labels).map((l, i) => `${l} ${list(values)[i] || ''}`).join(', ')
  return list(labels).join(', ')
}

/**
 * @param {'Streak'|'Bars'|'Chips'|'Frameworks'} visual
 * @param data   Streak: dot count source. Bars: one number per bar (comma-separated).
 * @param labels Comma-separated labels (Bars/Chips/Frameworks).
 * @param values Bars: the text at the end of each bar.
 * @param ariaLabel Overrides the generated accessible label.
 */
export default function FeatureVisual({ visual = 'Bars', data = '', labels = '', values = '', ariaLabel }) {
  const ref = useRef(null)
  const { shown, animate } = useReveal(ref)
  const props = { data, labels, values, shown, animate }
  return (
    <div ref={ref} role="img" aria-label={ariaLabel ?? defaultLabel({ visual, data, labels, values })} style={{ width: '100%' }}>
      {visual === 'Streak' ? (
        <Streak {...props} />
      ) : visual === 'Chips' ? (
        <Chips {...props} />
      ) : visual === 'Frameworks' ? (
        <Frameworks labels={labels} />
      ) : (
        <Bars {...props} />
      )}
    </div>
  )
}

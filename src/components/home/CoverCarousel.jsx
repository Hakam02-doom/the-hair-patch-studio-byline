import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import FLink from '@/components/FLink.jsx'

// Port of Byline's "Cover carousel" code component: a centred fan of cover
// tiles that steps one card to the left every `interval + duration` seconds.
// Card width, offsets (fractions of the container width) and scales per layout:
const LAYOUTS = {
  desktop: { card: 0.22, offsets: [0, 0.215, 0.39, 0.66], scales: [1, 0.8, 0.64, 0.64] },
  tablet: { card: 0.36, offsets: [0, 0.37, 0.67, 1], scales: [1, 0.8, 0.64, 0.64] },
  phone: { card: 0.56, offsets: [0, 0.58, 1, 1.4], scales: [1, 0.78, 0.6, 0.6] },
}
const EASE = 'cubic-bezier(0.65, 0, 0.35, 1)'

function CoverTile({ entry, width }) {
  return (
    <FLink className="framer-PWQny framer-f2blq framer-wo49b9 framer-v-wo49b9 framer-16r9edg" data-framer-name="Default" to={entry.url} style={{width: "100%"}}>
      <div className="framer-6ql4nr" data-framer-name="Image" style={{borderBottomLeftRadius: "18px", borderBottomRightRadius: "18px", borderTopLeftRadius: "18px", borderTopRightRadius: "18px", boxShadow: "0px 18px 40px 0px rgba(18, 19, 22, 0.1)"}}>
        <div style={{position: "absolute", borderRadius: "inherit", cornerShape: "inherit", top: "0", right: "0", bottom: "0", left: "0"}} data-framer-background-image-wrapper="true">
          <img decoding="async" width="1800" height="2400" sizes={`${width}px`} srcSet={entry.portrait.srcSet} src={entry.portrait.src} alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", cornerShape: "inherit", objectPosition: "center", objectFit: "cover"}} />
        </div>
      </div>
      <div className="framer-8bdc97" data-framer-name="Text">
        <div className="framer-17afd6p" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
          <h5 className="framer-text framer-styles-preset-rjtfd2" data-styles-preset="WGW2eOZma" dir="auto">
            {entry.title}
          </h5>
        </div>
      </div>
    </FLink>
  )
}

/** Container width, measured before paint and kept up to date. */
function useWidth(ref) {
  const [width, setWidth] = useState(1440)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => setWidth(el.clientWidth || 1440)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref])
  return width
}

/** Height of the tallest card, so the stage hugs its content (Framer sizes it at runtime). */
function useTallest(slots, deps) {
  const [height, setHeight] = useState(0)
  useLayoutEffect(() => {
    const els = slots.current.filter(Boolean)
    if (!els.length) return
    const update = () => setHeight(Math.max(...els.map((el) => el.offsetHeight)))
    update()
    const ro = new ResizeObserver(update)
    els.forEach((el) => ro.observe(el))
    return () => ro.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
  return height
}

export default function CoverCarousel({ entries, interval = 3, duration = 1, tabletBelow = 900, phoneBelow = 600, style }) {
  const rootRef = useRef(null)
  const slots = useRef([])
  const prevPositions = useRef([])
  const [step, setStep] = useState(0)
  const reduceMotion = useReducedMotion()
  const width = useWidth(rootRef)
  const height = useTallest(slots, [entries.length, width])
  const count = entries.length

  useEffect(() => {
    if (count < 3 || reduceMotion) return
    const id = setInterval(() => {
      if (document.visibilityState === 'visible') setStep((s) => s + 1)
    }, (interval + duration) * 1000)
    return () => clearInterval(id)
  }, [count, interval, duration, reduceMotion])

  const layout = width < phoneBelow ? LAYOUTS.phone : width < tabletBelow ? LAYOUTS.tablet : LAYOUTS.desktop
  const cardWidth = Math.round(width * layout.card)
  const last = layout.offsets.length - 1
  const half = Math.floor(count / 2)

  // signed distance of each card from the centre slot
  const positions = entries.map((_, i) => {
    let p = (((i - step) % count) + count) % count
    if (p > half) p -= count
    return p
  })
  // a card that wraps from the far left to the far right jumps without a transition
  const jumps = positions.map((p, i) => prevPositions.current[i] !== undefined && p - prevPositions.current[i] > 1)
  useLayoutEffect(() => {
    prevPositions.current = positions
  })

  return (
    <div ref={rootRef} style={{...style, position: "relative", overflow: "hidden", height: height || 480}}>
      {entries.map((entry, i) => {
        const p = positions[i]
        const d = Math.min(Math.abs(p), last)
        const beyond = Math.abs(p) >= last
        const spread = beyond ? 1 + (Math.abs(p) - last) * 0.3 : 1
        const x = (p < 0 ? -1 : 1) * layout.offsets[d] * width * spread
        return (
          <div
            key={entry.slug}
            ref={(el) => { slots.current[i] = el }}
            aria-hidden={beyond || undefined}
            inert={beyond || undefined}
            style={{
              position: "absolute",
              left: "50%",
              bottom: 0,
              width: cardWidth,
              zIndex: 10 - Math.abs(p),
              transformOrigin: "50% 100%",
              transform: `translateX(-50%) translateX(${x}px) scale(${layout.scales[d]})`,
              transition: jumps[i] ? "none" : `transform ${duration}s ${EASE}`,
              willChange: "transform",
              pointerEvents: beyond ? "none" : "auto",
            }}
          >
            <div className="framer-1n9ymrr-container" style={{width: "100%", position: "relative"}}>
              <CoverTile entry={entry} width={cardWidth} />
            </div>
          </div>
        )
      })}
    </div>
  )
}

import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { useElementWidth } from './useElementWidth.js'
import { useCountUp } from './useCountUp.js'

// Port of the Byline "Reader orbit" code component. Faces travel backwards
// along the inner dashed ellipse (one lap per 110s), quote cards forwards along
// the outer ellipse (one lap per 140s), both tilted -8°. The clock only advances
// while the orbit is on screen. Below `stackBelow` px it becomes a stacked list.

const token = (id, fallback) => `var(--token-${id}, ${fallback})`
const INK = token('KYsHHQoL6', '#121316')
const BODY = token('v9fCMiKK9', '#2A2C31')
const CAPTION = token('ar6P22KQw', '#4A4D54')
const WHITE = token('W3E87PSnA', '#FFFFFF')
const LINE = token('toABmSU45', '#E7E8EB')
const SERIF = '"Hedvig Letters Serif", "Hedvig Letters Serif Placeholder", serif'
const SANS = '"Hedvig Letters Sans", "Hedvig Letters Sans Placeholder", sans-serif'

const TILT = (-8 * Math.PI) / 180
const NOTE_SPEED = (2 * Math.PI) / 140
const FACE_SPEED = (2 * Math.PI) / 110
const FACE = 44

function orbitGeometry(width, height) {
  return {
    width,
    height,
    outer: { rx: width * 0.43, ry: height * 0.36 },
    inner: { rx: width * 0.3, ry: height * 0.24 },
    cardWidth: Math.min(240, Math.max(180, width * 0.19)),
  }
}

/** Point on an ellipse centred in the box, rotated by the -8° tilt. */
function ellipsePoint({ width, height }, { rx, ry }, angle) {
  const x = rx * Math.cos(angle)
  const y = ry * Math.sin(angle)
  return {
    x: width / 2 + x * Math.cos(TILT) - y * Math.sin(TILT),
    y: height / 2 + x * Math.sin(TILT) + y * Math.cos(TILT),
  }
}

function faceTransform(geo, index, total, t, speed) {
  const p = ellipsePoint(geo, geo.inner, (index / Math.max(1, total)) * Math.PI * 2 - t * FACE_SPEED * speed)
  return `translate(${p.x - FACE / 2}px, ${p.y - FACE / 2}px)`
}

function noteTransform(geo, index, total, t, speed) {
  const p = ellipsePoint(geo, geo.outer, (index / Math.max(1, total)) * Math.PI * 2 + t * NOTE_SPEED * speed - Math.PI / 2)
  return `translate(${p.x - geo.cardWidth / 2}px, ${p.y - 46}px)`
}

/** Seconds of on-screen time; frame deltas are capped at 0.1s like the original. */
function useOrbitClock(ref, enabled) {
  const time = useMotionValue(0)
  const inView = useInView(ref)
  useAnimationFrame((_, delta) => {
    if (enabled && inView) time.set(time.get() + Math.min(0.1, delta / 1000))
  })
  return time
}

/** Transform for item `index` of `total`, derived from the clock and the container width. */
function useOrbitTransform({ time, size, height, speed }, place, index, total) {
  return useTransform([time, size], ([t, w]) => place(orbitGeometry(w, height), index, total, t, speed))
}

function OrbitingFace({ src, index, total, orbit }) {
  const transform = useOrbitTransform(orbit, faceTransform, index, total)
  return (
    <motion.img
      src={src}
      alt=""
      style={{ position: 'absolute', left: '0', top: '0', transform, willChange: 'transform', width: `${FACE}px`, height: `${FACE}px`, borderRadius: '999px', objectFit: 'cover', border: `3px solid ${WHITE}`, boxShadow: '0 6px 16px rgba(18,19,22,0.12)' }}
    />
  )
}

function OrbitingNote({ note, index, total, cardWidth, orbit }) {
  const transform = useOrbitTransform(orbit, noteTransform, index, total)
  return <Note as={motion.figure} note={note} style={{ position: 'absolute', left: '0', top: '0', transform, width: `${cardWidth}px`, willChange: 'transform' }} />
}

function Note({ note, style, as: Tag = 'figure' }) {
  return (
    <Tag
      style={{ margin: '0', padding: '14px 16px', borderRadius: '16px', background: WHITE, boxShadow: '0 10px 30px rgba(18,19,22,0.08), 0 0 0 1px rgba(18,19,22,0.04)', display: 'flex', flexDirection: 'column', gap: '10px', ...style }}
    >
      <blockquote style={{ margin: '0', fontFamily: SERIF, fontSize: '18px', lineHeight: '1.25', letterSpacing: '-0.02em', color: INK }}>{note.quote}</blockquote>
      <figcaption style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: SANS, fontSize: '14px', lineHeight: '1.3', letterSpacing: '-0.01em', color: CAPTION }}>
        {note.photo ? <img src={note.photo} alt="" style={{ width: '28px', height: '28px', borderRadius: '999px', objectFit: 'cover', flexShrink: '0' }} /> : null}
        {note.name}
      </figcaption>
    </Tag>
  )
}

/**
 * @param count   Big number in the middle ("29"); counts up on first view (1.4s, 40% visible).
 * @param caption Line under the number.
 * @param faces   Image URLs orbiting on the inner ellipse.
 * @param notes   [{ quote, name, photo }] cards orbiting on the outer ellipse.
 */
export default function ReaderOrbit({ count, caption, faces = [], notes = [], speed = 1, orbitHeight = 760, stackBelow = 640, style }) {
  const rootRef = useRef(null)
  // The centre block is a different node in the orbit and stacked layouts, so
  // track it by element: the count-up observer must follow it across the switch.
  const [centerEl, setCenterEl] = useState(null)
  const centerRef = useMemo(() => ({ current: centerEl }), [centerEl])
  // 1200 is the width Framer server-rendered with (matches the static markup).
  const width = useElementWidth(rootRef, 1200)
  const reduceMotion = useReducedMotion()
  const isOrbit = width >= stackBelow
  const display = useCountUp(String(count), centerRef, { duration: 1.4, amount: 0.4 })
  const time = useOrbitClock(rootRef, isOrbit && !reduceMotion)
  const size = useMotionValue(width)
  useEffect(() => size.set(width), [size, width])

  const height = orbitHeight
  const geo = orbitGeometry(width, height)
  const orbit = { time, size, height, speed }

  if (!isOrbit) {
    return (
      <div ref={rootRef} style={{ ...style, height: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'stretch', gap: '32px' }}>
        <div ref={setCenterEl} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', textAlign: 'center' }}>
          {faces.length ? (
            <div style={{ display: 'flex', marginBottom: '6px' }}>
              {faces.slice(0, 6).map((src, i) => (
                <img key={i} src={src} alt="" style={{ width: '40px', height: '40px', marginLeft: i ? '-10px' : '0', borderRadius: '999px', objectFit: 'cover', border: `3px solid ${WHITE}` }} />
              ))}
            </div>
          ) : null}
          <div style={{ fontFamily: SERIF, fontSize: '72px', lineHeight: '1', letterSpacing: '-0.04em', color: INK, fontVariantNumeric: 'tabular-nums' }}>{display}</div>
          <div style={{ fontFamily: SANS, fontSize: '18px', lineHeight: '1.5', letterSpacing: '-0.02em', color: BODY, textWrap: 'balance' }}>{caption}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {notes.map((note, i) => (
            <Note key={i} note={note} style={{ padding: '22px 22px 20px', gap: '14px', borderRadius: '20px' }} />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div ref={rootRef} style={{ ...style, position: 'relative', height: `${height}px`, overflow: 'visible' }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: '0', overflow: 'visible', pointerEvents: 'none' }} aria-hidden="true">
        <g transform={`rotate(-8 ${width / 2} ${height / 2})`}>
          <ellipse cx={width / 2} cy={height / 2} rx={geo.outer.rx} ry={geo.outer.ry} fill="none" stroke={LINE} strokeWidth="1.5" />
          <ellipse cx={width / 2} cy={height / 2} rx={geo.inner.rx} ry={geo.inner.ry} fill="none" stroke={LINE} strokeWidth="1.5" strokeDasharray="2 6" />
        </g>
      </svg>
      {faces.map((src, i) => (
        <OrbitingFace key={`f${i}`} src={src} index={i} total={faces.length} orbit={orbit} />
      ))}
      <div
        ref={setCenterEl}
        style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', width: `${Math.min(520, width * 0.6)}px`, textAlign: 'center' }}
      >
        <div style={{ fontFamily: SERIF, fontSize: `${Math.max(72, Math.min(136, width * 0.11))}px`, lineHeight: '1', letterSpacing: '-0.04em', color: INK, fontVariantNumeric: 'tabular-nums' }}>{display}</div>
        <div style={{ fontFamily: SANS, fontSize: '18px', lineHeight: '1.5', letterSpacing: '-0.02em', color: BODY, textWrap: 'balance' }}>{caption}</div>
      </div>
      {notes.map((note, i) => (
        <OrbitingNote key={`n${i}`} note={note} index={i} total={notes.length} cardWidth={geo.cardWidth} orbit={orbit} />
      ))}
    </div>
  )
}

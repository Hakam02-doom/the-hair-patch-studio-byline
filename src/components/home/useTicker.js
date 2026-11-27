import { useLayoutEffect, useRef, useState } from 'react'
import { animate, useAnimationFrame, useInView, useMotionValue, useReducedMotion } from 'motion/react'

/**
 * Framer's Ticker effect: the list scrolls left at `velocity` px/s and each
 * item jumps one loop-length ahead once it has fully left the start edge, so
 * the row never runs out. Extra copies of the items are only added when one
 * set is too short to cover the container. Hovering eases the speed to
 * `velocity * hoverFactor`.
 *
 * Transforms are written straight to the elements every frame (as Framer does)
 * so React does not re-render 60 times a second.
 */
export function useTicker({ count, gap, velocity = 40, hoverFactor = 1 }) {
  const containerRef = useRef(null)
  const listRef = useRef(null)
  const itemRefs = useRef([])
  const offset = useRef(0)
  const speed = useMotionValue(1)
  const [metrics, setMetrics] = useState(null) // { bounds: [{start, end}], period }
  const [copies, setCopies] = useState(1)
  const inView = useInView(containerRef, { margin: '100px' })
  const reduceMotion = useReducedMotion()

  // measure one set of items and work out how many copies are needed
  useLayoutEffect(() => {
    const container = containerRef.current
    const list = listRef.current
    if (!container || !list) return
    const measure = () => {
      const items = itemRefs.current.slice(0, count).filter(Boolean)
      if (!items.length) return
      const first = items[0].offsetLeft
      const sets = items.map((el) => ({ start: el.offsetLeft - first, end: el.offsetLeft - first + el.offsetWidth }))
      const setLength = sets[sets.length - 1].end + gap
      const widest = Math.max(...sets.map((b) => b.end - b.start))
      const need = Math.max(1, Math.ceil((container.clientWidth + widest + gap) / setLength))
      setCopies(need)
      const bounds = []
      for (let c = 0; c < need; c++) sets.forEach((b) => bounds.push({ start: b.start + c * setLength, end: b.end + c * setLength }))
      setMetrics({ bounds, period: setLength * need })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(container)
    itemRefs.current.slice(0, count).forEach((el) => el && ro.observe(el))
    return () => ro.disconnect()
  }, [count, gap])

  const paint = () => {
    if (!metrics || !listRef.current) return
    const { bounds, period } = metrics
    const o = ((offset.current % period) + period) % period
    listRef.current.style.transform = `translateX(${-o}px)`
    bounds.forEach((b, i) => {
      const el = itemRefs.current[i]
      if (el) el.style.transform = b.end <= o ? `translateX(${period}px)` : 'none'
    })
  }

  useLayoutEffect(paint)

  useAnimationFrame((_, delta) => {
    if (!metrics || !inView || reduceMotion || document.visibilityState !== 'visible') return
    offset.current += (delta / 1000) * velocity * speed.get()
    paint()
  })

  const hoverHandlers = hoverFactor === 1 ? {} : {
    onPointerEnter: () => animate(speed, hoverFactor),
    onPointerLeave: () => animate(speed, 1),
  }

  return { containerRef, listRef, itemRefs, copies, measured: metrics !== null, hoverHandlers }
}

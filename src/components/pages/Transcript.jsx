import { useId, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { smooth } from './motion.js'

// Framer "Transcript" (lHdmJyL3…): Closed shows a 260px window with a fade;
// the toggle switches to Open (window grows to its content, fade removed,
// chevron turns 180deg). Framer runs it as a 0.4s smooth layout transition.
const VARIANT = {
  closed: { className: 'framer-v-1n949qz', name: 'Closed' },
  open: { className: 'framer-v-11vmktk', name: 'Open' },
}
const CLOSED_HEIGHT = 260

/**
 * @param children   the transcript content
 * @param showLabel  toggle label while closed
 * @param hideLabel  toggle label while open
 */
export default function Transcript({ children, showLabel, hideLabel }) {
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()
  const windowId = useId()
  const v = VARIANT[open ? 'open' : 'closed']
  const transition = reduce ? { duration: 0 } : smooth(0.4)
  return (
    <div
      className={`framer-6VjHq framer-4jFKj framer-Igmjy framer-gpMse framer-6sMwG framer-oqMXb framer-1n949qz ${v.className}`}
      data-framer-name={v.name}
      style={{ backgroundColor: 'var(--token-RQKVQIJ2l)', width: '100%', borderBottomLeftRadius: '24px', borderBottomRightRadius: '24px', borderTopLeftRadius: '24px', borderTopRightRadius: '24px' }}
    >
      <motion.div
        id={windowId}
        className="framer-1jiwo7i"
        data-framer-name="Window"
        initial={false}
        animate={{ height: open ? 'auto' : CLOSED_HEIGHT }}
        transition={transition}
      >
        <div className="framer-tu5k2i" data-framer-name="Transcript" data-framer-component-type="RichTextContainer" style={{ transform: 'none' }}>
          {children}
        </div>
        {!open && (
          <div className="framer-cm4kl5" data-framer-name="Fade" style={{ background: 'linear-gradient(0deg, rgb(247, 247, 245) 25%, rgba(247, 247, 245, 0) 100%)' }} />
        )}
      </motion.div>
      <button
        type="button"
        className="framer-1emkxl1"
        data-framer-name="Toggle"
        data-highlight="true"
        data-reset="button"
        aria-expanded={open}
        aria-controls={windowId}
        onClick={() => setOpen((o) => !o)}
        style={{ backgroundColor: 'var(--token-KYsHHQoL6)', borderBottomLeftRadius: '999px', borderBottomRightRadius: '999px', borderTopLeftRadius: '999px', borderTopRightRadius: '999px' }}
      >
        <div className="framer-12kgj8d" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{ '--extracted-1w3ko1f': 'var(--token-z4ZKBbViq)', '--extracted-r6o4lv': 'var(--token-z4ZKBbViq)', transform: 'none' }}>
          <p className="framer-text framer-styles-preset-1a4kbz2" data-styles-preset="pW9VJKkY0" dir="auto" style={{ '--framer-text-color': 'var(--extracted-r6o4lv, var(--token-z4ZKBbViq))' }}>
            <span className="framer-text" style={{ '--framer-text-color': 'var(--extracted-1w3ko1f, var(--token-z4ZKBbViq))' }}>
              {open ? hideLabel : showLabel}
            </span>
          </p>
        </div>
        <motion.div
          className="framer-xBuWg framer-1j2zf7r"
          initial={false}
          animate={{ rotate: open ? 180 : 0 }}
          transition={transition}
          style={{ '--szd5nr': 'var(--token-z4ZKBbViq)' }}
        />
      </button>
    </div>
  )
}

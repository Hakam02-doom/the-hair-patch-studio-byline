import { motion } from 'motion/react'
import { ease, hoverFill, hoverFillStyle } from './motion.js'

// Framer "Filter chip" (dP7Jjef…): Default / Selected variants plus a hover
// fill. Switching variant tweens the background over 0.25s.
const CHIP = {
  default: { className: 'framer-v-k78st8', name: 'Default', bg: 'var(--token-RQKVQIJ2l)', ink: 'var(--token-KYsHHQoL6)' },
  selected: { className: 'framer-v-1fwhjwt', name: 'Selected', bg: 'var(--token-KYsHHQoL6)', ink: 'var(--token-W3E87PSnA)' },
}

export default function FilterChip({ label, selected, onSelect }) {
  const v = CHIP[selected ? 'selected' : 'default']
  const onKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onSelect()
    }
  }
  return (
    <motion.a
      className={`framer-qdDbg framer-Xehb0 framer-k78st8 ${v.className} framer-v48n8h`}
      data-framer-name={v.name}
      data-highlight="true"
      data-reset="button"
      role="button"
      aria-pressed={selected}
      tabIndex="0"
      onClick={onSelect}
      onKeyDown={onKeyDown}
      initial={false}
      animate={{ backgroundColor: v.bg }}
      whileHover="hover"
      transition={ease(0.25)}
      style={{ backgroundColor: v.bg, borderBottomLeftRadius: '999px', borderBottomRightRadius: '999px', borderTopLeftRadius: '999px', borderTopRightRadius: '999px' }}
    >
      <motion.div className="framer-ucgv9e" data-framer-name="Hover fill" variants={hoverFill} style={hoverFillStyle('var(--token-toABmSU45)')} />
      <div className="framer-11n14jq" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{ '--extracted-1w3ko1f': v.ink, '--extracted-r6o4lv': v.ink, transform: 'none' }}>
        <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto" style={{ '--framer-text-color': `var(--extracted-r6o4lv, ${v.ink})` }}>
          <span className="framer-text" style={{ '--framer-text-color': `var(--extracted-1w3ko1f, ${v.ink})` }}>
            {label}
          </span>
        </p>
      </div>
    </motion.a>
  )
}

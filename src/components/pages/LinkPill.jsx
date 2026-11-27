import { motion } from 'motion/react'
import { ease, hoverFill, hoverFillStyle } from './motion.js'

// Framer "Link pill" (lHdmJyL3…): a hover fill fades in over 0.25s.
export default function LinkPill({ href, label }) {
  return (
    <motion.a
      className="framer-ZPcv2 framer-Xehb0 framer-1dwmy7x framer-v-1dwmy7x framer-1cfd04m"
      data-border="true"
      data-framer-name="Default"
      href={href}
      target="_blank"
      rel="noopener"
      initial={false}
      animate="rest"
      whileHover="hover"
      transition={ease(0.25)}
      style={{ '--border-bottom-width': '1px', '--border-color': 'var(--token-toABmSU45)', '--border-left-width': '1px', '--border-right-width': '1px', '--border-style': 'solid', '--border-top-width': '1px', backgroundColor: 'var(--token-W3E87PSnA)', borderBottomLeftRadius: '999px', borderBottomRightRadius: '999px', borderTopLeftRadius: '999px', borderTopRightRadius: '999px' }}
    >
      <motion.div className="framer-1iub55i" data-framer-name="Hover fill" variants={hoverFill} style={hoverFillStyle('var(--token-RQKVQIJ2l)')} />
      <div className="framer-vrtskd" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{ '--extracted-1w3ko1f': 'var(--token-KYsHHQoL6)', '--extracted-r6o4lv': 'var(--token-KYsHHQoL6)', transform: 'none' }}>
        <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto" style={{ '--framer-text-color': 'var(--extracted-r6o4lv, var(--token-KYsHHQoL6))' }}>
          <span className="framer-text" style={{ '--framer-text-color': 'var(--extracted-1w3ko1f, var(--token-KYsHHQoL6))' }}>
            {label}
          </span>
        </p>
      </div>
    </motion.a>
  )
}

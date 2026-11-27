import { motion } from 'motion/react'
import { smooth } from './motion.js'

// Framer "Platform button" (A9CUVBuc5): on hover the border inks and the
// background turns light grey (0.35s smooth tween).
const hover = { '--border-color': 'var(--token-KYsHHQoL6)', backgroundColor: 'var(--token-RQKVQIJ2l)' }

/** @param icon className of the icon layer, e.g. "framer-DzuGK" */
export default function PlatformButton({ href, icon, label }) {
  return (
    <motion.a
      className="framer-aNkqk framer-Xehb0 framer-1epunmg framer-v-1epunmg framer-2scorn"
      data-border="true"
      data-framer-name="Default"
      href={href}
      target="_blank"
      rel="noopener"
      whileHover={hover}
      transition={smooth(0.35)}
      style={{ '--border-bottom-width': '1px', '--border-color': 'var(--token-toABmSU45)', '--border-left-width': '1px', '--border-right-width': '1px', '--border-style': 'solid', '--border-top-width': '1px', backgroundColor: 'var(--token-W3E87PSnA)', borderBottomLeftRadius: '999px', borderBottomRightRadius: '999px', borderTopLeftRadius: '999px', borderTopRightRadius: '999px' }}
    >
      <div className={`${icon} framer-1wdag8l`} style={{ '--t829wi': 'rgb(0, 0, 0)' }} />
      <div className="framer-16yfa8w" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{ '--extracted-1w3ko1f': 'var(--token-KYsHHQoL6)', '--extracted-r6o4lv': 'var(--token-KYsHHQoL6)', transform: 'none' }}>
        <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto" style={{ '--framer-text-color': 'var(--extracted-r6o4lv, var(--token-KYsHHQoL6))' }}>
          <span className="framer-text" style={{ '--framer-text-color': 'var(--extracted-1w3ko1f, var(--token-KYsHHQoL6))' }}>
            {label}
          </span>
        </p>
      </div>
    </motion.a>
  )
}

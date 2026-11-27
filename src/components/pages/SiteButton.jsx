import { motion } from 'motion/react'
import { MotionLink, ease, hoverFill, hoverFillStyle } from './motion.js'

// Framer "Button" (site component, O_qrtz2Ad): a hover fill fades in over
// 0.25s; on the Outline variant the label turns white as the ink fill appears.
const VARIANT = {
  accent: {
    className: 'framer-v-zozd6u', name: 'Accent', border: false,
    root: { rest: { backgroundColor: 'var(--token-KGebfkxZB)' }, hover: { backgroundColor: 'var(--token-Uw1kw2HWK)' } },
    fill: 'var(--token-Uw1kw2HWK)', ink: 'var(--token-z4ZKBbViq)',
  },
  ink: {
    className: 'framer-v-1hdjqf7', name: 'Ink', border: false,
    root: { rest: { backgroundColor: 'var(--token-KYsHHQoL6)' }, hover: { backgroundColor: 'var(--token-KYsHHQoL6)' } },
    fill: 'var(--token-eU23Vf5ni)', ink: 'var(--token-z4ZKBbViq)',
  },
  outline: {
    className: 'framer-v-17zqk9', name: 'Outline', border: true,
    root: { rest: { backgroundColor: 'rgba(0, 0, 0, 0)' }, hover: { backgroundColor: 'rgba(0, 0, 0, 0)' } },
    fill: 'var(--token-KYsHHQoL6)', ink: 'var(--token-KYsHHQoL6)', hoverInk: 'var(--token-z4ZKBbViq)',
  },
}

const PILL = { borderBottomLeftRadius: '999px', borderBottomRightRadius: '999px', borderTopLeftRadius: '999px', borderTopRightRadius: '999px' }
const inkVars = (ink) => ({ '--extracted-1w3ko1f': ink, '--extracted-r6o4lv': ink })

/** @param variant 'accent' | 'ink' | 'outline' */
export default function SiteButton({ variant = 'accent', to, label }) {
  const v = VARIANT[variant]
  const border = v.border
    ? { '--border-bottom-width': '1px', '--border-color': 'var(--token-KYsHHQoL6)', '--border-left-width': '1px', '--border-right-width': '1px', '--border-style': 'solid', '--border-top-width': '1px' }
    : { '--border-bottom-width': '0px', '--border-color': 'rgba(0, 0, 0, 0)', '--border-left-width': '0px', '--border-right-width': '0px', '--border-style': 'solid', '--border-top-width': '0px' }
  const labelVariants = v.hoverInk ? { rest: inkVars(v.ink), hover: inkVars(v.hoverInk) } : undefined
  return (
    <MotionLink
      className={`framer-N1maN framer-oqMXb framer-zozd6u ${v.className} framer-t7thcq`}
      data-framer-name={v.name}
      data-border={v.border ? 'true' : undefined}
      to={to}
      initial={false}
      animate="rest"
      whileHover="hover"
      variants={v.root}
      transition={ease(0.25)}
      style={{ ...border, backgroundColor: v.root.rest.backgroundColor, ...PILL }}
    >
      <motion.div className="framer-1qra6ud" data-framer-name="Hover fill" variants={hoverFill} style={hoverFillStyle(v.fill)} />
      <motion.div className="framer-1ckuksv" data-framer-name="Label" data-framer-component-type="RichTextContainer" variants={labelVariants} style={{ ...inkVars(v.ink), transform: 'none' }}>
        <p className="framer-text framer-styles-preset-1a4kbz2" data-styles-preset="pW9VJKkY0" dir="auto" style={{ '--framer-text-color': `var(--extracted-r6o4lv, ${v.ink})` }}>
          <span className="framer-text" style={{ '--framer-text-color': `var(--extracted-1w3ko1f, ${v.ink})` }}>
            {label}
          </span>
        </p>
      </motion.div>
    </MotionLink>
  )
}

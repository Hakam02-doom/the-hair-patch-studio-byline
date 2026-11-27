import { useState } from 'react'
import { motion } from 'motion/react'
import SiteButton from './SiteButton.jsx'
import { ease, hoverFill, hoverFillStyle, smooth } from './motion.js'

// Framer "Founding members" (oVm1HejH0…): a card listing "Name chip"s, the
// first ones always visible. A "Toggle chip" (hover fill, 0.25s) expands the
// card to show the rest and a "Show fewer" chip collapses it again. Framer
// animates the card as a 0.45s smooth layout transition; motion's `layout`
// does the same here (skipped under prefers-reduced-motion via MotionScope).

const VARIANT = {
  collapsed: { className: 'framer-v-1npoyvg', name: 'Collapsed' },
  expanded: { className: 'framer-v-1jqvh1r', name: 'Expanded' },
  collapsedStacked: { className: 'framer-v-18mjogr', name: 'Collapsed stacked' },
  expandedStacked: { className: 'framer-v-1uye7hy', name: 'Expanded stacked' },
}

// Wrapper classes Framer gives the chips, in order (they all share one CSS rule).
const CHIP_CONTAINERS = [
  'framer-1royr6i-container', 'framer-fwi59n-container', 'framer-1cqbl1r-container', 'framer-nxy50p-container',
  'framer-1pmfhxh-container', 'framer-12nam3f-container', 'framer-1d9xqeo-container', 'framer-1h8lppf-container',
  'framer-1btqdoz-container', 'framer-t7fte5-container', 'framer-13dolw9-container', 'framer-1v7z5g-container',
  'framer-11niqgr-container', 'framer-ah8qjm-container', 'framer-f39eiy-container', 'framer-17sjy92-container',
  'framer-gist3s-container', 'framer-1u939z0-container', 'framer-1go979v-container', 'framer-11sy7yu-container',
]
const chipContainer = (i) => CHIP_CONTAINERS[i % CHIP_CONTAINERS.length]

const PILL = { borderBottomLeftRadius: '999px', borderBottomRightRadius: '999px', borderTopLeftRadius: '999px', borderTopRightRadius: '999px' }
const ACCENT = 'var(--token-Uw1kw2HWK)'

function NameChip({ name }) {
  const ink = 'var(--token-KYsHHQoL6)'
  return (
    <div className="framer-pXj4i framer-ksQnk framer-da145 framer-v-da145" data-framer-name="Default" style={{ backgroundColor: 'var(--token-W3E87PSnA)', ...PILL }}>
      <div className="framer-127xlb" data-framer-name="Name" data-framer-component-type="RichTextContainer" style={{ '--extracted-1w3ko1f': ink, '--extracted-r6o4lv': ink, transform: 'none' }}>
        <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto" style={{ '--framer-text-color': `var(--extracted-r6o4lv, ${ink})` }}>
          <span className="framer-text" style={{ '--framer-text-color': `var(--extracted-1w3ko1f, ${ink})` }}>
            {name}
          </span>
        </p>
      </div>
    </div>
  )
}

function ChipLabel({ label }) {
  return (
    <div className="framer-1vsgoke" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{ '--extracted-1w3ko1f': ACCENT, '--extracted-r6o4lv': ACCENT, transform: 'none' }}>
      <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto" style={{ '--framer-text-color': `var(--extracted-r6o4lv, ${ACCENT})` }}>
        <span className="framer-text" style={{ '--framer-text-color': `var(--extracted-1w3ko1f, ${ACCENT})` }}>
          {label}
        </span>
      </p>
    </div>
  )
}

/** Without `onToggle` the chip is a static tag (nothing to reveal). */
function ToggleChip({ label, onToggle, expanded }) {
  const style = { backgroundColor: 'var(--token-zER_T7m2v)', ...PILL }
  const fill = <motion.div className="framer-19o5jie" data-framer-name="Hover fill" variants={hoverFill} style={hoverFillStyle('rgba(255, 90, 31, 0.18)')} />
  if (!onToggle) {
    return (
      <div className="framer-ciqFl framer-ksQnk framer-1jf8yca framer-v-1jf8yca" data-framer-name="Default" style={{ ...style, cursor: 'default' }}>
        <ChipLabel label={label} />
      </div>
    )
  }
  return (
    <motion.button
      type="button"
      className="framer-ciqFl framer-ksQnk framer-1jf8yca framer-v-1jf8yca"
      data-framer-name="Default"
      data-highlight="true"
      data-reset="button"
      aria-expanded={expanded}
      onClick={onToggle}
      initial={false}
      animate="rest"
      whileHover="hover"
      transition={ease(0.25)}
      style={style}
    >
      {fill}
      <ChipLabel label={label} />
    </motion.button>
  )
}

/**
 * @param title, subtitle  header copy
 * @param button           { label, to } outline button under the header
 * @param names            chips always shown
 * @param more             chips revealed by the toggle chip (may be empty)
 * @param moreLabel        toggle chip label while collapsed
 * @param lessLabel        toggle chip label while expanded
 * @param stacked          the tablet/phone layout (header above the chips)
 */
export default function FoundingMembers({ title, subtitle, button, names, more = [], moreLabel, lessLabel = 'Show fewer', stacked = false }) {
  const [expanded, setExpanded] = useState(false)
  const canExpand = more.length > 0
  const v = VARIANT[(expanded ? 'expanded' : 'collapsed') + (stacked ? 'Stacked' : '')]
  const layoutTransition = { layout: smooth(0.45) }
  const shown = expanded ? [...names, ...more] : names
  return (
    <motion.div
      layout
      transition={layoutTransition}
      className={`framer-mTtTV framer-Jsby8 framer-cwMQM framer-1npoyvg ${v.className}`}
      data-framer-name={v.name}
      style={{ backgroundColor: 'var(--token-RQKVQIJ2l)', width: '100%', borderBottomLeftRadius: '28px', borderBottomRightRadius: '28px', borderTopLeftRadius: '28px', borderTopRightRadius: '28px' }}
    >
      <motion.div layout transition={layoutTransition} className="framer-xg2upm" data-framer-name="Header">
        <div className="framer-z9j0u7" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{ transform: 'none' }}>
          <h2 className="framer-text framer-styles-preset-1ff8oje" data-styles-preset="pWgNsfC4a" dir="auto">
            {title}
          </h2>
        </div>
        <div className="framer-ubbzyq" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{ transform: 'none' }}>
          <p className="framer-text framer-styles-preset-1xntage" data-styles-preset="z9I6gmmWU" dir="auto">
            {subtitle}
          </p>
        </div>
        <div className="framer-x79ya3-container">
          <SiteButton variant="outline" to={button.to} label={button.label} />
        </div>
      </motion.div>
      <motion.div layout transition={layoutTransition} className="framer-ti98sh" data-framer-name="Names">
        {shown.map((name, i) => (
          <motion.div layout="position" transition={layoutTransition} key={name} className={chipContainer(i)}>
            <NameChip name={name} />
          </motion.div>
        ))}
        {expanded ? (
          <motion.div layout="position" transition={layoutTransition} key="less" className="framer-71ov7f-container">
            <ToggleChip label={lessLabel} expanded onToggle={() => setExpanded(false)} />
          </motion.div>
        ) : (
          <motion.div layout="position" transition={layoutTransition} key="more" className="framer-8nymuo-container">
            <ToggleChip label={moreLabel} expanded={false} onToggle={canExpand ? () => setExpanded(true) : undefined} />
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  )
}

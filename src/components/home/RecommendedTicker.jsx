import { Fragment } from 'react'
import { MotionConfig, motion } from 'motion/react'
import { MotionLink, MASK_HIDDEN, hoverFill, hoverRoot } from './hover.js'
import { useTicker } from './useTicker.js'

// Framer "Recommended ticker": a label above an endless row of chips.
// Ticker settings from the Framer project: 40px/s to the left, 16px gap,
// half speed while hovered.
const GAP = 16
const VARIANTS = {
  desktop: { className: 'framer-v-p690tm', name: 'Desktop' },
  tablet: { className: 'framer-v-1d268kr', name: 'Tablet' },
  phone: { className: 'framer-v-1ugfypl', name: 'Phone' },
}

// one container class per chip slot (Framer node ids), in order
const SLOT_CLASSES = ['framer-kuubhf-container', 'framer-ob2q99-container', 'framer-1x0hkrc-container', 'framer-2zye23-container', 'framer-k6sfac-container', 'framer-owegp5-container']

/** Framer "Recommended chip": pill link whose hover fill fades in. */
export function RecommendedChip({ chip }) {
  return (
    <MotionConfig transition={{ type: 'tween', delay: 0, duration: 0.25, ease: [0.44, 0, 0.56, 1] }}>
      <MotionLink {...hoverRoot} className="framer-RgvFZ framer-f2blq framer-ksQnk framer-1kxo92y framer-v-1kxo92y framer-kmct31" data-border="true" data-framer-name="Default" to={chip.to} style={{"--border-bottom-width": "1px", "--border-color": "var(--token-toABmSU45)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", backgroundColor: "var(--token-W3E87PSnA)", borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px"}}>
        <div className="framer-e37b1" data-framer-name="Mark" style={{borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px"}}>
          <div style={{position: "absolute", borderRadius: "inherit", cornerShape: "inherit", top: "0", right: "0", bottom: "0", left: "0"}} data-framer-background-image-wrapper="true">
            <img decoding="async" width="192" height="192" src={chip.logo} alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", cornerShape: "inherit", objectPosition: "center", objectFit: "cover"}} />
          </div>
        </div>
        <div className="framer-ksmgv2" data-framer-name="Name" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
          <h5 className="framer-text framer-styles-preset-rjtfd2" data-styles-preset="WGW2eOZma" dir="auto">
            {chip.name}
          </h5>
        </div>
        <div className="framer-1q36uwh" data-framer-name="Readers" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
          <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto">
            {chip.detail}
          </p>
        </div>
        <motion.div className="framer-16rypeo" data-framer-name="Hover fill" variants={hoverFill} style={{backgroundColor: "var(--token-RQKVQIJ2l)", mask: MASK_HIDDEN, WebkitMask: MASK_HIDDEN}} />
      </MotionLink>
    </MotionConfig>
  )
}

function Ticker({ chips }) {
  const { containerRef, listRef, itemRefs, copies, measured, hoverHandlers } = useTicker({ count: chips.length, gap: GAP, velocity: 40, hoverFactor: 0.5 })
  const sets = Array.from({ length: copies }, (_, c) => c)
  return (
    <div ref={containerRef} {...hoverHandlers} className="framer-bnty24" data-framer-name="Ticker" style={{overflowX: "clip", display: "flex", position: "relative", mask: "linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 15%, rgba(0,0,0,1) 85%, rgba(0,0,0,0) 100%) add", WebkitMask: "linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 15%, rgba(0,0,0,1) 85%, rgba(0,0,0,0) 100%) add"}}>
      <ul ref={listRef} style={{display: "flex", position: "relative", listStyleType: "none", padding: "0", margin: "0", justifyContent: "flex-start", flexDirection: "row", gap: `${GAP}px`, opacity: measured ? 1 : 0, alignItems: "flex-start", width: "100%", height: "100%", maxHeight: "100%", maxWidth: "100%", willChange: "transform"}}>
        {sets.map((c) => (
          <Fragment key={c}>
            {chips.map((chip, i) => {
              const n = c * chips.length + i
              const clone = c > 0
              return (
                <li
                  key={chip.name}
                  ref={(el) => { itemRefs.current[n] = el }}
                  className="ticker-item"
                  aria-hidden={clone ? 'true' : 'false'}
                  aria-posinset={clone ? undefined : i + 1}
                  aria-setsize={clone ? undefined : chips.length}
                  data-item-index={i}
                  inert={clone || undefined}
                  style={{flexGrow: "0", flexShrink: "0", position: "relative", height: "fit-content", width: "fit-content"}}
                >
                  <div className={SLOT_CLASSES[i % SLOT_CLASSES.length]}>
                    <RecommendedChip chip={chip} />
                  </div>
                </li>
              )
            })}
          </Fragment>
        ))}
      </ul>
    </div>
  )
}

/** The whole "Recommended ticker" component in one of its three layouts. */
export default function RecommendedTicker({ variant = 'desktop', label, chips }) {
  const v = VARIANTS[variant]
  const align = variant === 'phone' ? { "--framer-text-alignment": "center" } : null
  return (
    <div className={`framer-O3zoJ framer-Xehb0 framer-p690tm ${v.className}`} data-framer-name={v.name} style={{width: "100%"}}>
      <div className="framer-1i5zb5l" data-framer-name="Container">
        <div className="framer-lzz6dn" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"--extracted-1w3ko1f": "var(--token-ar6P22KQw)", "--extracted-r6o4lv": "var(--token-ar6P22KQw)", transform: "none"}}>
          <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto" style={{...align, "--framer-text-color": "var(--extracted-r6o4lv, var(--token-ar6P22KQw))"}}>
            <span className="framer-text" style={{"--framer-text-color": "var(--extracted-1w3ko1f, var(--token-ar6P22KQw))"}}>
              {label}
            </span>
          </p>
        </div>
        <Ticker chips={chips} />
      </div>
    </div>
  )
}

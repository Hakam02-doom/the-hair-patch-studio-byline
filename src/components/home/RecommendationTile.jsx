import { MotionConfig, motion } from 'motion/react'
import { MotionLink, hoverRoot, smooth } from './hover.js'

// Framer "Recommendation tile": on hover the tile lifts with a soft shadow and
// the arrow badge takes the accent tint. 0.35s smooth tween.
const tile = { rest: { boxShadow: "0px 0px 0px 0px rgba(18, 19, 22, 0)" }, hover: { boxShadow: "0px 16px 40px 0px rgba(18, 19, 22, 0.08)" } }
const arrow = { rest: { backgroundColor: "var(--token-RQKVQIJ2l)" }, hover: { backgroundColor: "var(--token-HEAoiLlTm)" } }

export default function RecommendationTile({ tile: t }) {
  return (
    <MotionConfig transition={smooth(0.35)}>
      <MotionLink {...hoverRoot} variants={tile} className="framer-oTpyJ framer-L1WIP framer-Xehb0 framer-hdedzd framer-v-hdedzd framer-9aj4vk" data-framer-name="Tile" to={t.to} style={{backgroundColor: "var(--token-W3E87PSnA)", height: "100%", width: "100%", borderBottomLeftRadius: "20px", borderBottomRightRadius: "20px", borderTopLeftRadius: "20px", borderTopRightRadius: "20px", boxShadow: "none"}}>
        <div className="framer-1vp57vw" data-framer-name="Top">
          <div className="framer-k2lazb" data-framer-name="Mark" style={{borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px"}}>
            <div style={{position: "absolute", borderRadius: "inherit", cornerShape: "inherit", top: "0", right: "0", bottom: "0", left: "0"}} data-framer-background-image-wrapper="true">
              <img decoding="async" width="192" height="192" src={t.logo} alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", cornerShape: "inherit", objectPosition: "center", objectFit: "cover"}} />
            </div>
          </div>
          <motion.div className="framer-190rsga" data-framer-name="Arrow" variants={arrow} style={{backgroundColor: "var(--token-RQKVQIJ2l)", borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px"}}>
            <div className="framer-WzhHM framer-3798j8" style={{"--szd5nr": "var(--token-KYsHHQoL6)"}} />
          </motion.div>
        </div>
        <div className="framer-szz22b" data-framer-name="Text">
          <div className="framer-1v4zcu3" data-framer-name="Name" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
            <h4 className="framer-text framer-styles-preset-1dto0ow" data-styles-preset="Vxkya5lON" dir="auto">
              {t.name}
            </h4>
          </div>
          <div className="framer-1w8t1z4" data-framer-name="Text" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
            <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto">
              {t.text}
            </p>
          </div>
        </div>
      </MotionLink>
    </MotionConfig>
  )
}

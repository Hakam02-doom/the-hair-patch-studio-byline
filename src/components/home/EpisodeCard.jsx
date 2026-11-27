import { MotionConfig, motion } from 'motion/react'
import { formatDate } from '@/data'
import { MotionLink, hoverRoot, smooth } from './hover.js'

// Framer "Episode card", "Feature on dark" variant (used for the home page
// services). Hover zooms the thumbnail photo to 1.04 over a 0.45s tween.
const photo = { rest: { scale: 1 }, hover: { scale: 1.04 } }

export default function EpisodeCard({ entry }) {
  return (
    <MotionConfig transition={smooth(0.45)} reducedMotion="user">
      <MotionLink {...hoverRoot} className="framer-xKlGv framer-ksQnk framer-L1WIP framer-gpMse framer-f2blq framer-Xehb0 framer-1jfvk4t framer-v-18d7k6k framer-3r1ufd" data-framer-name="Feature on dark" to={entry.url} style={{backgroundColor: "var(--token-YSt5HPPuP)", height: "100%", width: "100%"}}>
        <div className="framer-jw9ss6" data-framer-name="Thumbnail" style={{borderBottomLeftRadius: "18px", borderBottomRightRadius: "18px", borderTopLeftRadius: "18px", borderTopRightRadius: "18px"}}>
          <motion.div className="framer-157f9fh" data-framer-name="Photo" variants={photo}>
            <div style={{position: "absolute", borderRadius: "inherit", cornerShape: "inherit", top: "0", right: "0", bottom: "0", left: "0"}} data-framer-background-image-wrapper="true">
              <img decoding="async" width="2560" height="1440" sizes="(min-width: 1200px) max((max(min(100vw - 80px, 1248px), 1px) - 48px) / 3, 50px), (max-width: 809.98px) max(min(100vw - 40px, 1248px), 50px), (min-width: 810px) and (max-width: 1199.98px) max((max(min(100vw - 64px, 1248px), 1px) - 24px) / 2, 50px)" srcSet={entry.cover.srcSet} src={entry.cover.src} alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", cornerShape: "inherit", objectPosition: "center", objectFit: "cover"}} />
            </div>
          </motion.div>
        </div>
        <div className="framer-vso8x2" data-framer-name="Text">
          <div className="framer-1ymaukb" data-framer-name="Meta">
            <div className="framer-1oa2tmt" data-framer-name="Episode label" data-framer-component-type="RichTextContainer" style={{"--extracted-1w3ko1f": "var(--token-cMLWEuXLT)", "--extracted-r6o4lv": "var(--token-cMLWEuXLT)", transform: "none"}}>
              <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto" style={{"--framer-text-color": "var(--extracted-r6o4lv, var(--token-cMLWEuXLT))"}}>
                <span className="framer-text" style={{"--framer-text-color": "var(--extracted-1w3ko1f, var(--token-cMLWEuXLT))"}}>
                  Service
                </span>
              </p>
            </div>
            <div className="framer-xjnwss" data-framer-name="Episode" data-framer-component-type="RichTextContainer" style={{"--extracted-1w3ko1f": "var(--token-cMLWEuXLT)", "--extracted-r6o4lv": "var(--token-cMLWEuXLT)", transform: "none"}}>
              <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto" style={{"--framer-text-color": "var(--extracted-r6o4lv, var(--token-cMLWEuXLT))"}}>
                <span className="framer-text" style={{"--framer-text-color": "var(--extracted-1w3ko1f, var(--token-cMLWEuXLT))"}}>
                  {entry.number}
                </span>
              </p>
            </div>
            <div className="framer-1s9e80f" data-framer-name="Dot" data-framer-component-type="RichTextContainer" style={{"--extracted-1w3ko1f": "var(--token-cMLWEuXLT)", "--extracted-r6o4lv": "var(--token-cMLWEuXLT)", transform: "none"}}>
              <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto" style={{"--framer-text-color": "var(--extracted-r6o4lv, var(--token-cMLWEuXLT))"}}>
                <span className="framer-text" style={{"--framer-text-color": "var(--extracted-1w3ko1f, var(--token-cMLWEuXLT))"}}>
                  ·
                </span>
              </p>
            </div>
            <div className="framer-1ifzbzp" data-framer-name="Date" data-framer-component-type="RichTextContainer" style={{"--extracted-1w3ko1f": "var(--token-cMLWEuXLT)", "--extracted-r6o4lv": "var(--token-cMLWEuXLT)", transform: "none"}}>
              <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto" style={{"--framer-text-color": "var(--extracted-r6o4lv, var(--token-cMLWEuXLT))"}}>
                <span className="framer-text" style={{"--framer-text-color": "var(--extracted-1w3ko1f, var(--token-cMLWEuXLT))"}}>
                  {formatDate(entry.date, "long")}
                </span>
              </p>
            </div>
          </div>
          <div className="framer-lnnvjm" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{"--extracted-1k2zljd": "var(--token-E6DyLblJ4)", "--extracted-a0htzi": "var(--token-E6DyLblJ4)", transform: "none"}}>
            <h3 className="framer-text framer-styles-preset-15667mh" data-styles-preset="fdQg8u11h" dir="auto" style={{"--framer-text-color": "var(--extracted-a0htzi, var(--token-E6DyLblJ4))"}}>
              <span className="framer-text" style={{"--framer-text-color": "var(--extracted-1k2zljd, var(--token-E6DyLblJ4))"}}>
                {entry.title}
              </span>
            </h3>
          </div>
          <div className="framer-9ourrc" data-framer-name="Guest" data-framer-component-type="RichTextContainer" style={{"--extracted-1w3ko1f": "var(--token-rsWJGGh8G)", "--extracted-r6o4lv": "var(--token-rsWJGGh8G)", transform: "none"}}>
            <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto" style={{"--framer-text-color": "var(--extracted-r6o4lv, var(--token-rsWJGGh8G))"}}>
              <span className="framer-text" style={{"--framer-text-color": "var(--extracted-1w3ko1f, var(--token-rsWJGGh8G))"}}>
                {entry.guest}
              </span>
            </p>
          </div>
        </div>
      </MotionLink>
    </MotionConfig>
  )
}

import { Fragment } from 'react'
import { motion } from 'motion/react'
import { reveal, revealDelayed } from '@/lib/motion.js'
import FLink from '@/components/FLink.jsx'
import EpisodeCard from '@/components/home/EpisodeCard.jsx'
import { services, latest } from '@/data'

export default function Podcast() {
  return (
    <>
      <div className="framer-qbdxkl" data-framer-name="Podcast">
        <div className="framer-1by8c9h" data-framer-name="Container">
          <div className="framer-2pynlm" data-framer-name="Header group">
            <motion.div className="framer-1o1qahi" data-framer-name="Header" {...reveal}>
              <div className="framer-nzjxw3" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                <h2 className="framer-text framer-styles-preset-1ff8oje" data-styles-preset="pWgNsfC4a" dir="auto" style={{"--framer-text-alignment": "start", "--framer-text-color": "var(--token-E6DyLblJ4)"}}>
                  <span style={{"--framer-text-color": "var(--token-E6DyLblJ4)"}} className="framer-text">
                    Hair systems, fitted by specialists
                  </span>
                </h2>
              </div>
              <div className="framer-1ooepql" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                <p className="framer-text framer-styles-preset-1xntage" data-styles-preset="z9I6gmmWU" dir="auto" style={{"--framer-text-alignment": "start", "--framer-text-color": "var(--token-rsWJGGh8G)"}}>
                  <span style={{"--framer-text-color": "var(--token-rsWJGGh8G)"}} className="framer-text">
                    Seven non-surgical services, from your first fitting to regular upkeep. Pick the one that suits your life.
                  </span>
                </p>
              </div>
            </motion.div>
            <motion.div className="framer-1wzib7y-container" {...revealDelayed}>
              <FLink className="framer-N1maN framer-oqMXb framer-zozd6u framer-v-176wp6r framer-t7thcq" data-framer-name="Outline on dark" data-border="true" to="/services" style={{"--border-bottom-width": "1px", "--border-color": "var(--token-r1PAnIpER)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", backgroundColor: "var(--token-YSt5HPPuP)", borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px"}}>
                <div className="framer-1qra6ud" data-framer-name="Hover fill" style={{backgroundColor: "rgba(255, 255, 255, 0.12)", mask: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%) add", WebkitMask: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%) add"}} />
                <div className="framer-1ckuksv" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"--extracted-1w3ko1f": "var(--token-E6DyLblJ4)", "--extracted-r6o4lv": "var(--token-E6DyLblJ4)", transform: "none"}}>
                  <p className="framer-text framer-styles-preset-1a4kbz2" data-styles-preset="pW9VJKkY0" dir="auto" style={{"--framer-text-color": "var(--extracted-r6o4lv, var(--token-E6DyLblJ4))"}}>
                    <span className="framer-text" style={{"--framer-text-color": "var(--extracted-1w3ko1f, var(--token-E6DyLblJ4))"}}>
                      All services
                    </span>
                  </p>
                </div>
              </FLink>
            </motion.div>
          </div>
          <div className="framer-7znfeu" data-framer-name="Episodes">
            <div className="framer-1n5zr0l" data-framer-name="Newest episode">
              {latest(services, 3).map((entry) => (
                <Fragment key={entry.slug}>
                  <div className="ssr-variant">
                    <div className="framer-1xltka8-container">
                      <EpisodeCard entry={entry} />
                    </div>
                  </div>
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

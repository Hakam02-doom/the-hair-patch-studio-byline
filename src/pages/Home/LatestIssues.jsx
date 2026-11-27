import { Fragment } from 'react'
import { motion } from 'motion/react'
import { reveal } from '@/lib/motion.js'
import FLink from '@/components/FLink.jsx'
import PostCard from '@/components/home/PostCard.jsx'
import { journal, latest } from '@/data'

export default function LatestIssues() {
  return (
    <>
      <div className="framer-3p0w94" data-framer-name="Latest issues" id="latest-issues">
        <div className="framer-1xgxvvo" data-framer-name="Container">
          <motion.div className="framer-aur3kv" data-framer-name="Header" {...reveal}>
            <div className="framer-1eqmdf3" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
              <h2 className="framer-text framer-styles-preset-1ff8oje" data-styles-preset="pWgNsfC4a" dir="auto" style={{"--framer-text-alignment": "start"}}>
                From the journal
              </h2>
            </div>
            <div className="framer-18ca49g" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
              <p className="framer-text framer-styles-preset-1xntage" data-styles-preset="z9I6gmmWU" dir="auto" style={{"--framer-text-alignment": "start"}}>
                Honest guides to hair loss and hair systems.
              </p>
            </div>
          </motion.div>
          <div className="framer-1an6ptv" data-framer-name="Issues list">
            {latest(journal, 4).map((entry) => (
              <Fragment key={entry.slug}>
                <div className="ssr-variant hidden-1gwsp8u">
                  <div className="framer-kh6ax1-container">
                    <PostCard entry={entry} variant="row" />
                  </div>
                </div>
                <div className="ssr-variant hidden-b4t1dv hidden-72rtr7">
                  <div className="framer-kh6ax1-container">
                    <PostCard entry={entry} variant="card" />
                  </div>
                </div>
              </Fragment>
            ))}
          </div>
          <div className="framer-16ouaq2" data-framer-name="Buttons">
            <div className="framer-vaik7u-container">
              <FLink className="framer-N1maN framer-oqMXb framer-zozd6u framer-v-17zqk9 framer-t7thcq" data-framer-name="Outline" data-border="true" to="/journal" style={{"--border-bottom-width": "1px", "--border-color": "var(--token-KYsHHQoL6)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", backgroundColor: "rgba(0, 0, 0, 0)", borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px"}}>
                <div className="framer-1qra6ud" data-framer-name="Hover fill" style={{backgroundColor: "var(--token-KYsHHQoL6)", mask: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%) add", WebkitMask: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%) add"}} />
                <div className="framer-1ckuksv" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"--extracted-1w3ko1f": "var(--token-KYsHHQoL6)", "--extracted-r6o4lv": "var(--token-KYsHHQoL6)", transform: "none"}}>
                  <p className="framer-text framer-styles-preset-1a4kbz2" data-styles-preset="pW9VJKkY0" dir="auto" style={{"--framer-text-color": "var(--extracted-r6o4lv, var(--token-KYsHHQoL6))"}}>
                    <span className="framer-text" style={{"--framer-text-color": "var(--extracted-1w3ko1f, var(--token-KYsHHQoL6))"}}>
                      Open the journal
                    </span>
                  </p>
                </div>
              </FLink>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

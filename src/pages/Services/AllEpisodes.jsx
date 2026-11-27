import { Fragment } from 'react'
import { motion } from 'motion/react'
import { appear } from '@/components/pages/motion.js'
import EpisodeCard from '@/components/pages/EpisodeCard.jsx'
import { services, latest } from '@/data'

export default function AllEpisodes() {
  return (
    <>
      <div className="framer-1hrr6wi" data-framer-name="All episodes">
        <div className="framer-2w8apg" data-framer-name="Container">
          <motion.div className="framer-19esmgw" data-framer-name="Header" {...appear(0)}>
            <div className="framer-1jrdzkp" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
              <h2 className="framer-text framer-styles-preset-1ff8oje" data-styles-preset="pWgNsfC4a" dir="auto">
                All services
              </h2>
            </div>
            <div className="framer-9g4jir" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
              <p className="framer-text framer-styles-preset-1xntage" data-styles-preset="z9I6gmmWU" dir="auto">
                Each service has its own page with the details, the steps and common questions.
              </p>
            </div>
          </motion.div>
          <motion.div className="framer-1x9qrxr" data-framer-name="Episodes" {...appear(0.1)}>
            {latest(services, 7).slice(1).map((entry) => (
              <Fragment key={entry.slug}>
                <div className="ssr-variant">
                  <div className="framer-d6ul9z-container">
                    <EpisodeCard entry={entry} />
                  </div>
                </div>
              </Fragment>
            ))}
          </motion.div>
        </div>
      </div>
    </>
  )
}

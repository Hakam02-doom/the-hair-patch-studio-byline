import { Fragment } from 'react'
import EpisodeCard from '@/components/pages/EpisodeCard.jsx'
import { services, latest } from '@/data'

export default function MoreEpisodes({ item }) {
  return (
    <>
      <div className="framer-174gzzn" data-framer-name="More episodes">
        <div className="framer-2hggcs" data-framer-name="Container">
          <div className="framer-ro3l4m" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
            <h2 className="framer-text framer-styles-preset-1ff8oje" data-styles-preset="pWgNsfC4a" dir="auto">
              More services
            </h2>
          </div>
          <div className="framer-e4oc34" data-framer-name="Episodes">
            {latest(services, 3, item).map((entry1) => (
              <Fragment key={entry1.slug}>
                <div className="ssr-variant">
                  <div className="framer-1il4aqm-container">
                    <EpisodeCard entry={entry1} />
                  </div>
                </div>
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

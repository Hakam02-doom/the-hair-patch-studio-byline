import { Fragment } from 'react'
import PostCard from '@/components/pages/PostCard.jsx'
import { journal, latest } from '@/data'

export default function StartWithThese() {
  return (
    <>
      <div className="framer-xzhmpr" data-framer-name="Start with these">
        <div className="framer-1397itr" data-framer-name="Container">
          <div className="framer-apmu7b" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
            <h3 className="framer-text framer-styles-preset-15667mh" data-styles-preset="fdQg8u11h" dir="auto">
              Start with these
            </h3>
          </div>
          <div className="framer-1wuj165" data-framer-name="Issues list">
            {latest(journal, 3).map((entry) => (
              <Fragment key={entry.slug}>
                <div className="framer-1g8hcsz-container">
                  <PostCard entry={entry} variant="card" sizes="(min-width: 1200px) 100vw, (min-width: 810px) and (max-width: 1199.98px) 100vw, (max-width: 809.98px) 100vw" excerpt={entry.summary} />
                </div>
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

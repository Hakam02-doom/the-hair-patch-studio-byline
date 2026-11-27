import { Fragment } from 'react'
import PostCard from '@/components/pages/PostCard.jsx'
import { journal, latest } from '@/data'

const PAGE_SIZE = 10
const SIZES = '(min-width: 1200px) 220px, (min-width: 810px) and (max-width: 1199.98px) 220px, (max-width: 809.98px) min(100vw - 40px, 1248px)'

// Like the Framer page, the unfiltered list and the per-topic list are two
// different layers ("All issues list" / "Issues by topic"); only one renders.
const LIST = {
  all: { className: 'framer-dgu75', name: 'All issues list', item: 'framer-mqxc6j-container' },
  topic: { className: 'framer-522pv8', name: 'Issues by topic', item: 'framer-13spwbf-container' },
}

/** @param topic the active topic, or null for all guides */
export default function Issues({ topic }) {
  const list = LIST[topic ? 'topic' : 'all']
  const entries = latest(topic ? journal.filter((e) => e.category === topic) : journal, PAGE_SIZE)
  return (
    <>
      <div className="framer-2fr9hc" data-framer-name="Issues">
        <div className="framer-hmbpje" data-framer-name="Container">
          <div key={list.className} className={list.className} data-framer-name={list.name}>
            {entries.map((entry) => (
              <Fragment key={entry.slug}>
                <div className="ssr-variant hidden-15ed6oo">
                  <div className={list.item}>
                    <PostCard entry={entry} variant="row" sizes={SIZES} />
                  </div>
                </div>
                <div className="ssr-variant hidden-1jozf9p hidden-1r33j7e">
                  <div className={list.item}>
                    <PostCard entry={entry} variant="card" sizes={SIZES} />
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

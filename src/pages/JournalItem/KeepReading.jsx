import { Fragment } from 'react'
import PostCard from '@/components/pages/PostCard.jsx'
import { journal, latest } from '@/data'

export default function KeepReading({ item }) {
  return (
    <>
      <div className="framer-idqukt" data-framer-name="Keep reading">
        <div className="framer-14q4r4k" data-framer-name="Container">
          <div className="framer-ne0872" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
            <h2 className="framer-text framer-styles-preset-1ff8oje" data-styles-preset="pWgNsfC4a" dir="auto">
              Keep reading
            </h2>
          </div>
          <div className="framer-1hrosvd" data-framer-name="Posts">
            {latest(journal, 3, item).map((entry1) => (
              <Fragment key={entry1.slug}>
                <div className="ssr-variant">
                  <div className="framer-2q37ge-container">
                    <PostCard entry={entry1} variant="card" sizes="(min-width: 1200px) max((min(100vw - 80px, 1248px) - 48px) / 3, 50px), (max-width: 809.98px) max(min(100vw - 40px, 1248px), 50px), (min-width: 810px) and (max-width: 1199.98px) max((min(100vw - 64px, 1248px) - 24px) / 2, 50px)" />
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

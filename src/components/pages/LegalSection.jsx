import { legalHeadingId, LEGAL_SCROLL_OFFSET } from './legal.js'

// Framer "Legal section" inside its page anchor wrapper. The heading gets the
// id the "Legal contents" list links to (Framer derives it from the heading
// text and keeps it clear of the sticky nav with scroll-margin-top).

/**
 * @param section { anchor: { id, className, name }, container, title, text }
 */
export default function LegalSection({ section }) {
  const { anchor, container, title, text } = section
  return (
    <div className={anchor.className} data-framer-name={anchor.name} id={anchor.id}>
      <div className="ssr-variant">
        <div className={container}>
          <div className="framer-zWL5l framer-gpMse framer-6sMwG framer-ecclb4 framer-v-ecclb4" data-framer-name="Default" style={{ backgroundColor: 'var(--token-W3E87PSnA)', width: '100%' }}>
            <div className="framer-crhu54" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{ transform: 'none' }}>
              <h3 id={legalHeadingId(title)} className="framer-text framer-styles-preset-15667mh" data-styles-preset="fdQg8u11h" dir="auto" style={{ scrollMarginTop: `${LEGAL_SCROLL_OFFSET}px` }}>
                {title}
              </h3>
            </div>
            <div className="framer-5a91jd" data-framer-name="Text" data-framer-component-type="RichTextContainer" style={{ transform: 'none' }}>
              <p className="framer-text framer-styles-preset-1uujgho" data-styles-preset="zz3tC3WUn" dir="auto">
                {text}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

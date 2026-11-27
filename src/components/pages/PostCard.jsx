import { motion } from 'motion/react'
import { formatDate } from '@/data'
import { MotionLink, hoverRoot, hoverFill, hoverFillStyle, smooth } from './motion.js'

// Framer "Post card" (Hh8UTdBOt). Variants used on these pages:
//   row  – desktop/tablet library list: hover fades in a fill, zooms the photo and inks the arrow
//   card – grid card: hover zooms the photo
const VARIANT = {
  row: { className: 'framer-v-1nmo1nf', name: 'Row', radius: '20px' },
  card: { className: 'framer-v-qtbu2b', name: 'Card', radius: '0px' },
}

const photo = { rest: { scale: 1 }, hover: { scale: 1.04 } }
const arrow = {
  rest: { '--border-color': 'var(--token-toABmSU45)', backgroundColor: 'var(--token-W3E87PSnA)' },
  hover: { '--border-color': 'var(--token-KYsHHQoL6)', backgroundColor: 'var(--token-KYsHHQoL6)' },
}
const arrowIcon = { rest: { '--szd5nr': 'var(--token-KYsHHQoL6)' }, hover: { '--szd5nr': 'var(--token-z4ZKBbViq)' } }

const META_FONT = {
  fontFamily: '"Hedvig Letters Sans", "Hedvig Letters Sans Placeholder", sans-serif',
  fontSize: '14px', fontStyle: 'normal', fontWeight: '400', letterSpacing: '-0.02em', lineHeight: '1.45em',
  color: 'var(--token-ar6P22KQw)', display: 'inline-block', whiteSpace: 'nowrap', margin: '0',
}

/**
 * @param entry   journal entry from src/data
 * @param variant 'row' | 'card'
 * @param sizes   the image `sizes` attribute for this placement
 * @param excerpt text under the title (defaults to entry.excerpt)
 */
export default function PostCard({ entry, variant = 'card', sizes, excerpt = entry.excerpt }) {
  const v = VARIANT[variant]
  const isRow = variant === 'row'
  return (
    <MotionLink
      {...hoverRoot}
      transition={smooth(0.45)}
      ro_l3jidh="540"
      className={`framer-vt7m7 framer-L1WIP framer-ksQnk framer-gpMse framer-Jsby8 framer-Xehb0 framer-cwMQM framer-oqMXb framer-qtbu2b ${v.className} framer-124awg4`}
      data-framer-name={v.name}
      to={entry.url}
      style={{ backgroundColor: 'rgba(0, 0, 0, 0)', width: '100%', borderBottomLeftRadius: v.radius, borderBottomRightRadius: v.radius, borderTopLeftRadius: v.radius, borderTopRightRadius: v.radius, boxShadow: 'none' }}
    >
      {isRow && (
        <motion.div className="framer-ej3x24" data-framer-name="Hover fill" variants={hoverFill} style={hoverFillStyle('var(--token-RQKVQIJ2l)')} />
      )}
      {isRow && (
        <div className="framer-1yf2gnh" data-framer-name="Date" data-framer-component-type="RichTextContainer" style={{ transform: 'none' }}>
          <h4 className="framer-text framer-styles-preset-1dto0ow" data-styles-preset="Vxkya5lON" dir="auto">
            {formatDate(entry.date, 'short')}
          </h4>
        </div>
      )}
      <div className="framer-1et1sai" data-framer-name="Image" style={{ borderBottomLeftRadius: '16px', borderBottomRightRadius: '16px', borderTopLeftRadius: '16px', borderTopRightRadius: '16px' }}>
        <motion.div className="framer-oj4wdf" data-framer-name="Photo" variants={photo}>
          <div style={{ position: 'absolute', borderRadius: 'inherit', cornerShape: 'inherit', top: '0', right: '0', bottom: '0', left: '0' }} data-framer-background-image-wrapper="true">
            <img decoding="async" width={entry.cover.width} height={entry.cover.height} sizes={sizes} srcSet={entry.cover.srcSet} src={entry.cover.src} alt="" style={{ display: 'block', width: '100%', height: '100%', borderRadius: 'inherit', cornerShape: 'inherit', objectPosition: 'center', objectFit: 'cover' }} />
          </div>
        </motion.div>
      </div>
      <div className="framer-1ccr23i" data-framer-name="Text">
        <div className="framer-7kntjx" data-framer-name="Meta">
          <div className="framer-139znp5" data-framer-name="Category" data-framer-component-type="RichTextContainer" style={{ transform: 'none' }}>
            <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto">
              {entry.category}
            </p>
          </div>
          <div className="framer-1mpv059" data-framer-name="Dot" data-framer-component-type="RichTextContainer" style={{ transform: 'none' }}>
            <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto">
              ·
            </p>
          </div>
          <div className="framer-yl9wxk-container">
            <div style={META_FONT}>{entry.readTime}</div>
          </div>
        </div>
        <div className="framer-krzzlq" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{ transform: 'none' }}>
          <h4 className="framer-text framer-styles-preset-1dto0ow" data-styles-preset="Vxkya5lON" dir="auto">
            {entry.title}
          </h4>
        </div>
        <div className="framer-1k7c8d1" data-framer-name="Excerpt" data-framer-component-type="RichTextContainer" style={{ transform: 'none' }}>
          <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto">
            {excerpt}
          </p>
        </div>
      </div>
      {isRow && (
        <motion.div
          className="framer-nioepq"
          data-framer-name="Arrow"
          data-border="true"
          variants={arrow}
          style={{ '--border-bottom-width': '1px', '--border-color': 'var(--token-toABmSU45)', '--border-left-width': '1px', '--border-right-width': '1px', '--border-style': 'solid', '--border-top-width': '1px', backgroundColor: 'var(--token-W3E87PSnA)', borderBottomLeftRadius: '999px', borderBottomRightRadius: '999px', borderTopLeftRadius: '999px', borderTopRightRadius: '999px' }}
        >
          <motion.div className="framer-vn1v7 framer-1thm3yc" variants={arrowIcon} style={{ '--szd5nr': 'var(--token-KYsHHQoL6)' }} />
        </motion.div>
      )}
    </MotionLink>
  )
}

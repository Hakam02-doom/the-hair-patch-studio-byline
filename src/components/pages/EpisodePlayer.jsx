import { useState } from 'react'
import { motion } from 'motion/react'
import './pages.css'

// Framer "Episode player" (lHdmJyL3…), "Cover" variant. On the template a tap
// swaps the cover for a YouTube embed; the studio has no videos, so the cover
// opens the studio's Instagram in a new tab instead. Hovering adds Framer's
// `hover` class, which grows the play button from 88px to 96px (pages.css
// animates that change over 0.25s like Framer's layout transition).

/**
 * @param cover  responsive image ({ src, srcSet, width, height })
 * @param href   where the play button leads (opens in a new tab)
 * @param label  accessible name for the link
 * @param sizes  the image `sizes` attribute
 */
export default function EpisodePlayer({ cover, href, label, sizes }) {
  const [hovered, setHovered] = useState(false)
  return (
    <motion.a
      className={`framer-64xur framer-1tlmzrn framer-v-1tlmzrn${hovered ? ' hover' : ''}`}
      data-framer-name="Cover"
      data-highlight="true"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{ backgroundColor: 'rgba(0, 0, 0, 0)', height: '100%', width: '100%', borderBottomLeftRadius: '28px', borderBottomRightRadius: '28px', borderTopLeftRadius: '28px', borderTopRightRadius: '28px' }}
    >
      <div style={{ position: 'absolute', borderRadius: 'inherit', cornerShape: 'inherit', top: '0', right: '0', bottom: '0', left: '0' }} data-framer-background-image-wrapper="true">
        <img decoding="async" width={cover.width} height={cover.height} sizes={sizes} srcSet={cover.srcSet} src={cover.src} alt="" style={{ display: 'block', width: '100%', height: '100%', borderRadius: 'inherit', cornerShape: 'inherit', objectPosition: 'center', objectFit: 'cover' }} />
      </div>
      <div className="framer-kjowfw" data-framer-name="Play button" style={{ backgroundColor: 'var(--token-W3E87PSnA)', borderBottomLeftRadius: '999px', borderBottomRightRadius: '999px', borderTopLeftRadius: '999px', borderTopRightRadius: '999px', boxShadow: '0px 12px 32px 0px rgba(18, 19, 22, 0.18)' }}>
        <div className="framer-OhGOz framer-1fqhtso" style={{ '--szd5nr': 'var(--token-KYsHHQoL6)' }} />
      </div>
    </motion.a>
  )
}

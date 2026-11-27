import { motion } from 'motion/react'
import { reveal, revealDelayed } from '@/lib/motion.js'
import RecommendationTile from '@/components/home/RecommendationTile.jsx'

// the six details we tailor; each tile links to the journal entry about it
const TILES = [
  { slot: 'framer-1lu4pa4-container', name: 'Hair colour', text: 'Shades blended to your roots and greys.', logo: '/img/s0N1jiQfIdSircaxSDWnbIKdE.png', to: '/journal/how-a-hair-system-is-made' },
  { slot: 'framer-1oie5au-container', name: 'Density', text: 'From light coverage to full volume.', logo: '/img/9oK4JMjU2RT9qyBL50PH6199U.png', to: '/journal/glue-tape-or-clip-on' },
  { slot: 'framer-1ffsid2-container', name: 'Texture', text: 'Straight, wavy or curly, to match your own.', logo: '/img/Hhk8BE0Z2OM8iNWN7dlgIF6faA.png', to: '/journal/blending-a-hair-system' },
  { slot: 'framer-18optvh-container', name: 'Hairline', text: 'Hand-finished for a soft, natural front.', logo: '/img/KHxXoSXMZW9h7hdjuC1MItTGTFA.png', to: '/journal/natural-hairline-design' },
  { slot: 'framer-1l76lc1-container', name: 'Base', text: 'Lace or skin bases for comfort and realism.', logo: '/img/zf1X1VvK3K4ZY63FHtePWY1kiVQ.png', to: '/journal/living-with-a-hair-system' },
  { slot: 'framer-15gx7d0-container', name: 'Style', text: 'Cut and styled to suit your face and life.', logo: '/img/7gAcX6ZpslhIoyNXGX4IWBLuBBI.png', to: '/journal/why-maintenance-matters' },
]

export default function Recommendations() {
  return (
    <>
      <div className="framer-hm252l" data-framer-name="Recommendations" id="recommendations">
        <div className="framer-gcacru" data-framer-name="Container">
          <motion.div className="framer-1xfb5ve" data-framer-name="Header" {...reveal}>
            <div className="framer-1tsc0xp" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
              <h2 className="framer-text framer-styles-preset-1ff8oje" data-styles-preset="pWgNsfC4a" dir="auto" style={{"--framer-text-alignment": "start"}}>
                What we match for you
              </h2>
            </div>
            <div className="framer-tay6l3" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
              <p className="framer-text framer-styles-preset-1xntage" data-styles-preset="z9I6gmmWU" dir="auto" style={{"--framer-text-alignment": "start"}}>
                Six details we tailor on every system. Tell us which matter most at your visit.
              </p>
            </div>
          </motion.div>
          <motion.div className="framer-1mj9io0" data-framer-name="Tiles" {...revealDelayed}>
            {TILES.map((t) => (
              <div key={t.slot} className={t.slot}>
                <RecommendationTile tile={t} />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </>
  )
}

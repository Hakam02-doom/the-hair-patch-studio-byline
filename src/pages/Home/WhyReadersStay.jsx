import { motion } from 'motion/react'
import { reveal, revealDelayed } from '@/lib/motion.js'
import FeatureTile from '@/components/features/FeatureTile.jsx'

// Each tile renders twice, like Framer's SSR: the Default variant for desktop
// and the Compact variant for tablet/phone (the inactive one is hidden by CSS).
const ROWS = [
  {
    className: 'framer-1fax8bm',
    name: 'Row 1',
    tiles: [
      {
        container: 'framer-zgxhe6-container',
        label: 'Rated 4.9 stars on Google',
        title: 'From 29 client reviews',
        value: '29',
        caption: 'reviews on Google',
        // `data` drives the dot count exactly as on the live template (5 rows).
        visual: { visual: 'Streak', data: '140', ariaLabel: '29 reviews on Google' },
      },
      {
        container: 'framer-hom361-container',
        label: 'Non-surgical on purpose',
        title: 'No surgery, no recovery, no donor hair',
        visual: {
          visual: 'Bars',
          data: '180, 90, 10',
          labels: 'Hair transplant, Medication, The Hair Patch Studio',
          values: '12 months, 6 months, Same day',
          ariaLabel: 'Time to see results: hair transplant 12 months, medication 6 months, The Hair Patch Studio same day',
        },
      },
    ],
  },
  {
    className: 'framer-1ant7ht',
    name: 'Row 2',
    tiles: [
      {
        container: 'framer-88m05u-container',
        label: 'Every system custom-made',
        title: 'Matched to your colour, density and style',
        visual: { visual: 'Chips', labels: 'Glue bond, Tape bond, Clip-on, Toppers, Lace base, Skin base, + refits' },
      },
      {
        container: 'framer-hjm6hf-container',
        label: 'How a fitting works',
        title: 'Consultation, design and fitting, on one page',
        visual: { visual: 'Frameworks', labels: 'Consult, Design, Fit' },
      },
    ],
  },
]

function ResponsiveTile({ container, ...tile }) {
  return (
    <>
      <div className="ssr-variant hidden-1gwsp8u">
        <div className={container}>
          <FeatureTile variant="Default" {...tile} />
        </div>
      </div>
      <div className="ssr-variant hidden-b4t1dv hidden-72rtr7">
        <div className={container}>
          <FeatureTile variant="Compact" {...tile} />
        </div>
      </div>
    </>
  )
}


export default function WhyReadersStay() {
  return (
    <>
      <div className="framer-c35rsa" data-framer-name="Why readers stay">
        <div className="framer-1x57av" data-framer-name="Container">
          <motion.div className="framer-156zpy5" data-framer-name="Header" {...reveal}>
            <div className="framer-15hoeig" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
              <h2 className="framer-text framer-styles-preset-1ff8oje" data-styles-preset="pWgNsfC4a" dir="auto" style={{"--framer-text-alignment": "start"}}>
                Why clients stay
              </h2>
            </div>
            <div className="framer-74dsrg" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
              <p className="framer-text framer-styles-preset-1xntage" data-styles-preset="z9I6gmmWU" dir="auto" style={{"--framer-text-alignment": "start"}}>
                Natural, comfortable and looked after. Here is what you get from every visit, and what you won’t.
              </p>
            </div>
          </motion.div>
          <motion.div className="framer-1ddl7u0" data-framer-name="Tiles" {...revealDelayed}>
            {ROWS.map((row) => (
              <div key={row.name} className={row.className} data-framer-name={row.name}>
                {row.tiles.map((tile) => (
                  <ResponsiveTile key={tile.container} {...tile} />
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </>
  )
}

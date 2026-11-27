import CoverCarousel from '@/components/home/CoverCarousel.jsx'
import { journal, latest } from '@/data'

export default function Gallery() {
  const entries = latest(journal, 7)
  return (
    <>
      <div className="framer-1jd8dmk" data-framer-name="Gallery">
        <div className="framer-oowqi0-container">
          <div className="ssr-variant hidden-1gwsp8u">
            <CoverCarousel entries={entries} style={{maxWidth: "100%", width: "100%"}} />
          </div>
          <div className="ssr-variant hidden-b4t1dv hidden-72rtr7">
            <CoverCarousel entries={entries} style={{width: "100%"}} />
          </div>
        </div>
      </div>
    </>
  )
}

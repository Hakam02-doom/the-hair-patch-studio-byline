import RecommendedTicker from '@/components/home/RecommendedTicker.jsx'
import { recommendedChips, tickerLabel } from '@/components/home/recommendedChips.js'

export default function RecommendedBy() {
  return (
    <>
      <div className="framer-1of4o5r" data-framer-name="Recommended by">
        <div className="framer-17f0tre-container">
          <div className="ssr-variant hidden-mi0krt hidden-l9r6en">
            <RecommendedTicker variant="desktop" label={tickerLabel} chips={recommendedChips} />
          </div>
          <div className="ssr-variant hidden-l9r6en hidden-1p7l7uv">
            <RecommendedTicker variant="tablet" label={tickerLabel} chips={recommendedChips} />
          </div>
          <div className="ssr-variant hidden-mi0krt hidden-1p7l7uv">
            <RecommendedTicker variant="phone" label={tickerLabel} chips={recommendedChips} />
          </div>
        </div>
      </div>
    </>
  )
}

import RecommendedTicker from '@/components/home/RecommendedTicker.jsx'
import { recommendedChips, tickerLabel } from '@/components/home/recommendedChips.js'

export default function RecommendedTickerSection() {
  return (
    <>
      <div className="framer-1es5wo0-container">
        <div className="ssr-variant hidden-1gwsp8u hidden-b4t1dv">
          <RecommendedTicker variant="desktop" label={tickerLabel} chips={recommendedChips} />
        </div>
        <div className="ssr-variant hidden-b4t1dv hidden-72rtr7">
          <RecommendedTicker variant="phone" label={tickerLabel} chips={recommendedChips} />
        </div>
        <div className="ssr-variant hidden-1gwsp8u hidden-72rtr7">
          <RecommendedTicker variant="tablet" label={tickerLabel} chips={recommendedChips} />
        </div>
      </div>
    </>
  )
}

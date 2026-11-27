import Page from '@/components/Page.jsx'
import Hero from './Hero.jsx'
import Gallery from './Gallery.jsx'
import RecommendedTicker from './RecommendedTicker.jsx'
import LatestIssues from './LatestIssues.jsx'
import Podcast from './Podcast.jsx'
import WhyReadersStay from './WhyReadersStay.jsx'
import ReaderWall from './ReaderWall.jsx'
import AboutTheWriter from './AboutTheWriter.jsx'
import Membership from './Membership.jsx'
import Recommendations from './Recommendations.jsx'
import Faq from './Faq.jsx'
import FinalCall from './FinalCall.jsx'

const META = { title: "The Hair Patch Studio: non-surgical hair replacement in London", description: "Custom hair patches and hair systems, fitted by specialists in London. Free consultation. Rated 4.9 on Google." }

export default function HomePage() {
  return (
    <Page meta={META} wrapperClass="framer-y7AGd framer-114gpqj" wrapperStyle={{minHeight: "100vh", width: "auto"}} mainClass="framer-ed1RQ framer-4jFKj framer-cwMQM framer-Jsby8 framer-6sMwG framer-72rtr7" mainStyle={{minHeight: "100vh", width: "auto", display: "contents"}}>
      <Hero />
      <Gallery />
      <RecommendedTicker />
      <LatestIssues />
      <Podcast />
      <WhyReadersStay />
      <ReaderWall />
      <AboutTheWriter />
      <Membership />
      <Recommendations />
      <Faq />
      <FinalCall />
    </Page>
  )
}

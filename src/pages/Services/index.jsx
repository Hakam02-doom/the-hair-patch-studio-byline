import Page from '@/components/Page.jsx'
import MotionScope from '@/components/pages/MotionScope.jsx'
import PodcastHero from './PodcastHero.jsx'
import LatestEpisode from './LatestEpisode.jsx'
import AllEpisodes from './AllEpisodes.jsx'
import FinalCall from './FinalCall.jsx'

const META = { title: "Services | The Hair Patch Studio", description: "Seven non-surgical hair services, each with a free consultation." }

export default function ServicesPage() {
  return (
    <Page meta={META} wrapperClass="framer-y7AGd framer-114gpqj" wrapperStyle={{minHeight: "100vh", width: "auto"}} mainClass="framer-SPnoi framer-4jFKj framer-cwMQM framer-d4PNg framer-Xehb0 framer-Jsby8 framer-6sMwG framer-oqMXb framer-1wmf3a" mainStyle={{minHeight: "100vh", width: "auto", display: "contents"}}>
      <PodcastHero />
      <MotionScope>
        <LatestEpisode />
        <AllEpisodes />
      </MotionScope>
      <FinalCall />
    </Page>
  )
}

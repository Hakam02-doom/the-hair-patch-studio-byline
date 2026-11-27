import Page from '@/components/Page.jsx'
import PublicationHero from './PublicationHero.jsx'
import HowAnIssueIsMade from './HowAnIssueIsMade.jsx'
import RecommendedBy from './RecommendedBy.jsx'
import AboutTheWriter from './AboutTheWriter.jsx'
import FoundingMembers from './FoundingMembers.jsx'
import FinalCall from './FinalCall.jsx'

const META = { title: "About | The Hair Patch Studio", description: "A specialist London studio for non-surgical hair replacement. How a fitting comes together." }

export default function AboutPage() {
  return (
    <Page meta={META} wrapperClass="framer-y7AGd framer-114gpqj" wrapperStyle={{minHeight: "100vh", width: "auto"}} mainClass="framer-euDrj framer-4jFKj framer-cwMQM framer-Jsby8 framer-6sMwG framer-1p7l7uv" mainStyle={{minHeight: "100vh", width: "auto", display: "contents"}}>
      <PublicationHero />
      <HowAnIssueIsMade />
      <RecommendedBy />
      <AboutTheWriter />
      <FoundingMembers />
      <FinalCall />
    </Page>
  )
}

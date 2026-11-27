import Page from '@/components/Page.jsx'
import MembershipHero from './MembershipHero.jsx'
import MoreWaysToJoin from './MoreWaysToJoin.jsx'
import ReaderWall from './ReaderWall.jsx'
import BillingQuestions from './BillingQuestions.jsx'
import FinalCall from './FinalCall.jsx'

const META = { title: "Membership | The Hair Patch Studio", description: "Your consultation is always free. Systems and maintenance are quoted after we meet." }

export default function MembershipPage() {
  return (
    <Page meta={META} wrapperClass="framer-y7AGd framer-114gpqj" wrapperStyle={{minHeight: "100vh", width: "auto"}} mainClass="framer-Nfkmf framer-4jFKj framer-cwMQM framer-Jsby8 framer-sano2j" mainStyle={{minHeight: "100vh", width: "auto", display: "contents"}}>
      <MembershipHero />
      <MoreWaysToJoin />
      <ReaderWall />
      <BillingQuestions />
      <FinalCall />
    </Page>
  )
}

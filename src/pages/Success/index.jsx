import Page from '@/components/Page.jsx'
import MotionScope from '@/components/pages/MotionScope.jsx'
import NotFound from './NotFound.jsx'
import StartWithThese from './StartWithThese.jsx'

const META = { title: "You're on the list | The Hair Patch Studio", description: "Thanks for getting in touch. We will reply within a day." }

export default function SuccessPage() {
  return (
    <Page meta={META} wrapperClass="framer-y7AGd framer-114gpqj" wrapperStyle={{minHeight: "100vh", width: "auto"}} mainClass="framer-VPM5n framer-8qS4q framer-cwMQM framer-gpMse framer-80qnag" mainStyle={{minHeight: "100vh", width: "auto", display: "contents"}}>
      <MotionScope>
        <NotFound />
        <StartWithThese />
      </MotionScope>
    </Page>
  )
}

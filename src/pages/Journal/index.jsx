import { useSearchParams } from 'react-router-dom'
import Page from '@/components/Page.jsx'
import MotionScope from '@/components/pages/MotionScope.jsx'
import Header from './Header.jsx'
import Issues from './Issues.jsx'
import FinalCall from './FinalCall.jsx'
import { resolveTopic } from './topics.js'

const META = { title: "Journal | The Hair Patch Studio", description: "Every Hair Patch Studio guide, newest first." }

export default function JournalPage() {
  // The selected topic lives in the URL (?topic=Aftercare), like Framer's query-param variable.
  const [params, setParams] = useSearchParams()
  const topic = resolveTopic(params.get('topic'))
  const setTopic = (value) => {
    setParams(value ? { topic: value } : {}, { replace: true, preventScrollReset: true })
  }
  return (
    <Page meta={META} wrapperClass="framer-y7AGd framer-114gpqj" wrapperStyle={{minHeight: "100vh", width: "auto"}} mainClass="framer-QdPFF framer-4jFKj framer-cwMQM framer-1jozf9p" mainStyle={{minHeight: "100vh", width: "auto", display: "contents"}}>
      <MotionScope>
        <Header topic={topic} onTopicChange={setTopic} />
        <Issues topic={topic} />
      </MotionScope>
      <FinalCall />
    </Page>
  )
}

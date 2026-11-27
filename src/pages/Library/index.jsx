import Page from '@/components/Page.jsx'
import Header from './Header.jsx'
import Issues from './Issues.jsx'
import FinalCall from './FinalCall.jsx'

const META = { title: "Library | The Hair Patch Studio", description: "Every Hair Patch Studio guide, newest first." }

export default function LibraryPage() {
  return (
    <Page meta={META} wrapperClass="framer-y7AGd framer-114gpqj" wrapperStyle={{minHeight: "100vh", width: "auto"}} mainClass="framer-QdPFF framer-4jFKj framer-cwMQM framer-1jozf9p" mainStyle={{minHeight: "100vh", width: "auto", display: "contents"}}>
      <Header />
      <Issues />
      <FinalCall />
    </Page>
  )
}

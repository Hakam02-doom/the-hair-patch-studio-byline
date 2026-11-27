import { useParams } from 'react-router-dom'
import Page from '@/components/Page.jsx'
import MotionScope from '@/components/pages/MotionScope.jsx'
import NotFound from '@/components/NotFound.jsx'
import { journal } from '@/data'
import PostHeader from './PostHeader.jsx'
import Cover from './Cover.jsx'
import Body from './Body.jsx'
import AfterThePost from './AfterThePost.jsx'
import KeepReading from './KeepReading.jsx'

export default function JournalItemPage() {
  const { slug } = useParams()
  const item = journal.find((e) => e.slug === slug)
  if (!item) return <NotFound />
  const meta = { title: item.title, description: item.summary }
  return (
    <Page meta={meta} wrapperClass="framer-y7AGd framer-114gpqj" wrapperStyle={{minHeight: "100vh", width: "auto"}} mainClass="framer-QdeHW framer-Xehb0 framer-7MMSK framer-4jFKj framer-cwMQM framer-ksQnk framer-Igmjy framer-gpMse framer-6sMwG framer-FWRh6 framer-UYH2P framer-Jsby8 framer-f9nzgy" mainStyle={{minHeight: "100vh", width: "auto", display: "contents"}}>
      <MotionScope>
        <PostHeader item={item} />
        <Cover item={item} />
        <Body item={item} />
        <AfterThePost />
        <KeepReading item={item} />
      </MotionScope>
    </Page>
  )
}

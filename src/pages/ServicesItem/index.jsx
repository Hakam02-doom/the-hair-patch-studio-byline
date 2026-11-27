import { useParams } from 'react-router-dom'
import Page from '@/components/Page.jsx'
import MotionScope from '@/components/pages/MotionScope.jsx'
import NotFound from '@/components/NotFound.jsx'
import { services } from '@/data'
import EpisodeHeader from './EpisodeHeader.jsx'
import Player from './Player.jsx'
import ShowNotes from './ShowNotes.jsx'
import MoreEpisodes from './MoreEpisodes.jsx'

export default function ServicesItemPage() {
  const { slug } = useParams()
  const item = services.find((e) => e.slug === slug)
  if (!item) return <NotFound />
  const meta = { title: item.title, description: item.summary }
  return (
    <Page meta={meta} wrapperClass="framer-y7AGd framer-114gpqj" wrapperStyle={{minHeight: "100vh", width: "auto"}} mainClass="framer-qkmX2 framer-Xehb0 framer-7MMSK framer-4jFKj framer-ksQnk framer-Igmjy framer-gpMse framer-6sMwG framer-f2blq framer-L1WIP framer-Jsby8 framer-i4mxxd" mainStyle={{minHeight: "100vh", width: "auto", display: "contents"}}>
      <MotionScope>
        <EpisodeHeader item={item} />
        <Player item={item} />
        <ShowNotes item={item} />
        <MoreEpisodes item={item} />
      </MotionScope>
    </Page>
  )
}

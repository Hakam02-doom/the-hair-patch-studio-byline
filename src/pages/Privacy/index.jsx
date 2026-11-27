import Page from '@/components/Page.jsx'
import LegalHero from './LegalHero.jsx'
import LegalBody from './LegalBody.jsx'

const META = { title: "Privacy policy | The Hair Patch Studio", description: "What this website collects and how to ask for it to be deleted." }

export default function PrivacyPage() {
  return (
    <Page meta={META} wrapperClass="framer-y7AGd framer-114gpqj" wrapperStyle={{minHeight: "100vh", width: "auto"}} mainClass="framer-I4UTo framer-4jFKj framer-6sMwG framer-ksQnk framer-sybev2" mainStyle={{minHeight: "100vh", width: "auto", display: "contents"}}>
      <LegalHero />
      <LegalBody />
    </Page>
  )
}

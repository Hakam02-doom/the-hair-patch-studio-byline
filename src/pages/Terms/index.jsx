import Page from '@/components/Page.jsx'
import LegalHero from './LegalHero.jsx'
import LegalBody from './LegalBody.jsx'

const META = { title: "Terms of use | The Hair Patch Studio", description: "The terms for using this website." }

export default function TermsPage() {
  return (
    <Page meta={META} wrapperClass="framer-y7AGd framer-114gpqj" wrapperStyle={{minHeight: "100vh", width: "auto"}} mainClass="framer-Ye2Nh framer-4jFKj framer-6sMwG framer-ksQnk framer-njw46f" mainStyle={{minHeight: "100vh", width: "auto", display: "contents"}}>
      <LegalHero />
      <LegalBody />
    </Page>
  )
}

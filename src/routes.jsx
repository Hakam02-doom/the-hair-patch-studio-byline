import AboutPage from './pages/About/index.jsx'
import HomePage from './pages/Home/index.jsx'
import LibraryPage from './pages/Library/index.jsx'
import JournalItemPage from './pages/JournalItem/index.jsx'
import MembershipPage from './pages/Membership/index.jsx'
import PodcastPage from './pages/Podcast/index.jsx'
import ServicesItemPage from './pages/ServicesItem/index.jsx'
import PrivacyPage from './pages/Privacy/index.jsx'
import SuccessPage from './pages/Success/index.jsx'
import TermsPage from './pages/Terms/index.jsx'

export const routes = [
  { path: "/about", element: <AboutPage /> },
  { path: "/", element: <HomePage /> },
  { path: "/journal", element: <LibraryPage /> },
  { path: "/journal/:slug", element: <JournalItemPage /> },
  { path: "/pricing", element: <MembershipPage /> },
  { path: "/services", element: <PodcastPage /> },
  { path: "/services/:slug", element: <ServicesItemPage /> },
  { path: "/privacy", element: <PrivacyPage /> },
  { path: "/success", element: <SuccessPage /> },
  { path: "/terms", element: <TermsPage /> }
]

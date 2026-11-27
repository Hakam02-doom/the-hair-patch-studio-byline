import HomePage from './pages/Home/index.jsx'

// Every page except the home page is loaded on demand, so the first visit only downloads what it shows.
const page = (load) => async () => ({ Component: (await load()).default })

export const routes = [
  { path: '/', element: <HomePage /> },
  { path: '/about', lazy: page(() => import('./pages/About/index.jsx')) },
  { path: '/journal', lazy: page(() => import('./pages/Journal/index.jsx')) },
  { path: '/journal/:slug', lazy: page(() => import('./pages/JournalItem/index.jsx')) },
  { path: '/services', lazy: page(() => import('./pages/Services/index.jsx')) },
  { path: '/services/:slug', lazy: page(() => import('./pages/ServicesItem/index.jsx')) },
  { path: '/pricing', lazy: page(() => import('./pages/Pricing/index.jsx')) },
  { path: '/privacy', lazy: page(() => import('./pages/Privacy/index.jsx')) },
  { path: '/terms', lazy: page(() => import('./pages/Terms/index.jsx')) },
  { path: '/success', lazy: page(() => import('./pages/Success/index.jsx')) },
]

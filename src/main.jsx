import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { routes } from './routes.jsx'
import NotFound from './components/NotFound.jsx'
import './styles/framer.css'
import './styles/app.css'

const router = createBrowserRouter([...routes, { path: '*', element: <NotFound /> }])

createRoot(document.getElementById('main')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)

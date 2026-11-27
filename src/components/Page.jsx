import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import SiteNav from './SiteNav.jsx'
import SiteFooter from './SiteFooter.jsx'
import SvgSprites from './SvgSprites.jsx'
import { useBookingFormSubmit } from './forms/useBookingFormSubmit.js'
import { useCopyEmailButtons } from './behaviors/useCopyEmailButtons.js'

function useMeta({ title, description }) {
  useEffect(() => {
    document.title = title
    let m = document.querySelector('meta[name="description"]')
    if (!m) { m = document.createElement('meta'); m.name = 'description'; document.head.appendChild(m) }
    m.content = description
  }, [title, description])
}

function useScrollOnNavigate() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) { el.scrollIntoView({ behavior: 'smooth' }); return }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
}

export default function Page({ meta, wrapperClass, wrapperStyle, mainClass, mainStyle, children }) {
  useMeta(meta)
  useScrollOnNavigate()
  // Booking forms and Copy email buttons appear in many page files; their behaviour
  // is delegated from here so the converted markup stays untouched.
  const onSubmit = useBookingFormSubmit()
  const onClick = useCopyEmailButtons()
  return (
    <div className={wrapperClass} style={wrapperStyle} onSubmit={onSubmit} onClick={onClick}>
      <SiteNav />
      <main className={mainClass} style={mainStyle}>
        {children}
      </main>
      <SiteFooter />
      <SvgSprites />
    </div>
  )
}

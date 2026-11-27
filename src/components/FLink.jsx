import { Link, useLocation } from 'react-router-dom'

// Framer marks the link to the current page with data-framer-page-link-current; its CSS styles that state.
export default function FLink({ to, children, ...rest }) {
  const { pathname } = useLocation()
  const path = to.split('#')[0] || '/'
  const current = !to.includes('#') && path === pathname
  return (
    <Link to={to} data-framer-page-link-current={current || undefined} {...rest}>
      {children}
    </Link>
  )
}

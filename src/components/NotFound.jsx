import Page from './Page.jsx'
import FLink from './FLink.jsx'

export default function NotFound() {
  return (
    <Page meta={{ title: 'Page not found', description: '' }} wrapperClass="framer-y7AGd" mainClass="">
      <div style={{ padding: '160px 24px', textAlign: 'center' }}>
        <h1 className="framer-text framer-styles-preset-17zdewn">Page not found</h1>
        <p className="framer-text framer-styles-preset-1xntage" style={{ marginTop: 16 }}>
          <FLink to="/">Back to the homepage</FLink>
        </p>
      </div>
    </Page>
  )
}

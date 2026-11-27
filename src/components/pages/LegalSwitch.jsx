import FLink from '@/components/FLink.jsx'

// Framer "Legal switch": two tabs linking the legal pages; the current page's
// tab is the raised white pill. Each page renders its own variant, so as on
// the live site switching is a page navigation, not an in-place animation.
const VARIANT = {
  terms: { className: 'framer-v-1p4vfrr', name: 'Terms' },
  privacy: { className: 'framer-v-yt4qal', name: 'Privacy' },
}
const RAISED = { backgroundColor: 'var(--token-W3E87PSnA)', boxShadow: '0px 2px 8px 0px rgba(18, 19, 22, 0.08)' }
const FLAT = { backgroundColor: 'rgba(0, 0, 0, 0)', boxShadow: 'none' }
const PILL = { borderBottomLeftRadius: '999px', borderBottomRightRadius: '999px', borderTopLeftRadius: '999px', borderTopRightRadius: '999px' }

function Tab({ className, name, to, labelClass, label, current }) {
  const ink = current ? 'var(--token-KYsHHQoL6)' : 'var(--token-v9fCMiKK9)'
  return (
    <FLink className={`${className} framer-wpkntw`} data-framer-name={name} to={to} style={{ ...(current ? RAISED : FLAT), ...PILL }}>
      <div className={labelClass} data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{ '--extracted-1w3ko1f': ink, '--extracted-r6o4lv': ink, transform: 'none' }}>
        <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto" style={{ '--framer-text-color': `var(--extracted-r6o4lv, ${ink})` }}>
          <span className="framer-text" style={{ '--framer-text-color': `var(--extracted-1w3ko1f, ${ink})` }}>
            {label}
          </span>
        </p>
      </div>
    </FLink>
  )
}

/** @param current 'terms' | 'privacy' */
export default function LegalSwitch({ current }) {
  const v = VARIANT[current]
  return (
    <div className={`framer-MKUx4 framer-Xehb0 framer-1p4vfrr ${v.className}`} data-framer-name={v.name} style={{ backgroundColor: 'var(--token-RQKVQIJ2l)', ...PILL }}>
      <Tab className="framer-dw2oo0" name="Terms tab" to="/terms" labelClass="framer-1tyam1z" label="Terms of use" current={current === 'terms'} />
      <Tab className="framer-kjvzek" name="Privacy tab" to="/privacy" labelClass="framer-deg0cx" label="Privacy policy" current={current === 'privacy'} />
    </div>
  )
}

import { useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useDocumentScrollLock } from '@/components/behaviors/useDocumentScrollLock.js'
import { useEscapeKey } from '@/components/behaviors/useEscapeKey.js'
import InlineBookingForm from './InlineBookingForm.jsx'

const FACES = [
  { name: 'Face 1', className: 'framer-8covy5', src: '/img/client-men2.jpg', width: 192, height: 240 },
  { name: 'Face 2', className: 'framer-pno2pm', src: '/img/client-men8.jpg', width: 192, height: 240 },
  { name: 'Face 3', className: 'framer-42ls2l', src: '/img/client-men7.jpg', width: 240, height: 240 },
  { name: 'Face 4', className: 'framer-1t69xwe', src: '/img/client-homepage.jpg', width: 192, height: 240 },
]

const faceBorder = {
  '--border-bottom-width': '2px', '--border-color': 'var(--token-W3E87PSnA)', '--border-left-width': '2px',
  '--border-right-width': '2px', '--border-style': 'solid', '--border-top-width': '2px', borderRadius: '999px',
}
const fill = { position: 'absolute', borderRadius: 'inherit', cornerShape: 'inherit', inset: 0 }
const faceImg = { display: 'block', width: '100%', height: '100%', borderRadius: 'inherit', cornerShape: 'inherit', objectPosition: 'center', objectFit: 'cover' }

/**
 * The site template's "Subscribe pop-up" overlay, opened by the nav's Book now button
 * on desktop/tablet. Like Framer's overlay it appears instantly, dims the page, locks
 * page scroll and closes on backdrop click, the close button or Escape.
 */
export default function BookingPopup({ open, onClose }) {
  useDocumentScrollLock(open)
  useEscapeKey(open, onClose)
  if (!open) return null
  return createPortal(<PopupContent onClose={onClose} />, document.body)
}

function PopupContent({ onClose }) {
  const titleId = useId()
  const ref = useRef(null)

  // Move focus into the dialog and give it back to the trigger on close.
  useEffect(() => {
    const previous = document.activeElement
    ref.current?.querySelector('input[name="email"]')?.focus()
    return () => previous?.focus?.()
  }, [])

  return (
    <>
      <div className="framer-y7AGd framer-1ocbfmy" data-framer-portal-id="vzlvG0RuE-ttsv7k" onClick={onClose} />
      <div className="framer-y7AGd framer-pigk87" data-framer-name="Centerer" data-framer-portal-id="vzlvG0RuE-ttsv7k">
        <div className="framer-lfzqw1-container">
          <div ref={ref} role="dialog" aria-modal="true" aria-labelledby={titleId} className="framer-t6onb framer-gpMse framer-6sMwG framer-1se6b8e framer-v-1se6b8e" data-framer-name="Desktop" style={{backgroundColor: "var(--token-W3E87PSnA)", borderRadius: "28px", boxShadow: "rgba(18, 19, 22, 0.25) 0px 30px 80px 0px"}}>
            <button type="button" aria-label="Close" className="framer-pfod61" data-framer-name="Close" data-highlight="true" data-reset="button" onClick={onClose} style={{backgroundColor: "var(--token-RQKVQIJ2l)", borderRadius: "999px"}}>
              <div className="framer-96y8z framer-1qfik6j" style={{"--szd5nr": "var(--token-KYsHHQoL6)"}} />
            </button>
            <div data-framer-component-type="SVG" data-framer-name="Mark" className="framer-146ttc0" aria-hidden="true" style={{flexShrink: "0"}}>
              <div className="svgContainer" style={{width: "100%", height: "100%", aspectRatio: "inherit"}}>
                <img src="/img/hps-mark.png" alt="" style={{width: "100%", height: "100%", objectFit: "contain", objectPosition: "left center"}} draggable="false" />
              </div>
            </div>
            <div className="framer-1un2wf9" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
              <h3 id={titleId} className="framer-text framer-styles-preset-15667mh" data-styles-preset="fdQg8u11h" dir="auto">
                Book your free consultation
              </h3>
            </div>
            <div className="framer-1otdoh7" data-framer-name="Text" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
              <p className="framer-text framer-styles-preset-1uujgho" data-styles-preset="zz3tC3WUn" dir="auto">
                One-to-one, no obligation, honest advice. Free.
              </p>
            </div>
            <div className="framer-13djofr-container">
              <InlineBookingForm />
            </div>
            <div className="framer-jcvbbr-container">
              <div className="framer-vPHV3 framer-ksQnk framer-4c2upr framer-v-4c2upr" data-framer-name="On light" style={{backgroundColor: "rgba(0, 0, 0, 0)"}}>
                <div className="framer-zrf1ae" data-framer-name="Faces">
                  {FACES.map((face) => (
                    <div key={face.name} className={face.className} data-border="true" data-framer-name={face.name} style={faceBorder}>
                      <div style={fill} data-framer-background-image-wrapper="true">
                        <img decoding="async" width={face.width} height={face.height} src={face.src} alt="" style={faceImg} />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="framer-1fsop4w" data-framer-name="Text" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                  <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto">
                    Rated 4.9 on Google
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

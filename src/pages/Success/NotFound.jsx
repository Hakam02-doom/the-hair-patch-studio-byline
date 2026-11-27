import SiteButton from '@/components/pages/SiteButton.jsx'

export default function NotFound() {
  return (
    <>
      <div className="framer-1vu6p8" data-framer-name="Not found">
        <div className="framer-ztix3r" data-framer-name="Container">
          <div className="framer-1ad8z6d" data-framer-name="Mark">
            <div data-framer-component-type="SVG" data-framer-name="Mark" className="framer-wwtxjm" aria-hidden="true" style={{imageRendering: "pixelated", flexShrink: "0", fill: "rgba(0,0,0,1)", color: "rgba(0,0,0,1)"}}>
              <div className="svgContainer" style={{width: "100%", height: "100%", aspectRatio: "inherit"}}>
                <img src="/img/hps-mark.png" alt="" style={{width: "100%", height: "100%"}} draggable="false" />
              </div>
            </div>
          </div>
          <div className="framer-992y0m" data-framer-name="Header">
            <div className="framer-i8dkda" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
              <h1 className="framer-text framer-styles-preset-40751y" data-styles-preset="HmGRNsOiZ" dir="auto" style={{"--framer-text-alignment": "center"}}>
                Thanks, we will be in touch
              </h1>
            </div>
            <div className="framer-59nr2x" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
              <p className="framer-text framer-styles-preset-1xntage" data-styles-preset="z9I6gmmWU" dir="auto" style={{"--framer-text-alignment": "center"}}>
                We will email you within a day to arrange your free consultation. Until then, here are three guides most clients start with.
              </p>
            </div>
          </div>
          <div className="framer-1iag37o" data-framer-name="Buttons">
            <div className="framer-evudmz-container">
              <SiteButton variant="ink" to="/journal" label="Browse the journal" />
            </div>
            <div className="framer-w672u1-container">
              <SiteButton variant="outline" to="/services" label="See our services" />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

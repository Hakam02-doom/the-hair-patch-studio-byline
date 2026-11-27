import FLink from '@/components/FLink.jsx'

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
              <FLink className="framer-N1maN framer-oqMXb framer-zozd6u framer-v-1hdjqf7 framer-t7thcq" data-framer-name="Ink" to="/journal" style={{"--border-bottom-width": "0px", "--border-color": "rgba(0, 0, 0, 0)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "0px", backgroundColor: "var(--token-KYsHHQoL6)", borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px"}}>
                <div className="framer-1qra6ud" data-framer-name="Hover fill" style={{backgroundColor: "var(--token-eU23Vf5ni)", mask: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%) add", WebkitMask: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%) add"}} />
                <div className="framer-1ckuksv" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"--extracted-1w3ko1f": "var(--token-z4ZKBbViq)", "--extracted-r6o4lv": "var(--token-z4ZKBbViq)", transform: "none"}}>
                  <p className="framer-text framer-styles-preset-1a4kbz2" data-styles-preset="pW9VJKkY0" dir="auto" style={{"--framer-text-color": "var(--extracted-r6o4lv, var(--token-z4ZKBbViq))"}}>
                    <span className="framer-text" style={{"--framer-text-color": "var(--extracted-1w3ko1f, var(--token-z4ZKBbViq))"}}>
                      Browse the journal
                    </span>
                  </p>
                </div>
              </FLink>
            </div>
            <div className="framer-w672u1-container">
              <FLink className="framer-N1maN framer-oqMXb framer-zozd6u framer-v-17zqk9 framer-t7thcq" data-framer-name="Outline" data-border="true" to="/services" style={{"--border-bottom-width": "1px", "--border-color": "var(--token-KYsHHQoL6)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", backgroundColor: "rgba(0, 0, 0, 0)", borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px"}}>
                <div className="framer-1qra6ud" data-framer-name="Hover fill" style={{backgroundColor: "var(--token-KYsHHQoL6)", mask: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%) add", WebkitMask: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%) add"}} />
                <div className="framer-1ckuksv" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"--extracted-1w3ko1f": "var(--token-KYsHHQoL6)", "--extracted-r6o4lv": "var(--token-KYsHHQoL6)", transform: "none"}}>
                  <p className="framer-text framer-styles-preset-1a4kbz2" data-styles-preset="pW9VJKkY0" dir="auto" style={{"--framer-text-color": "var(--extracted-r6o4lv, var(--token-KYsHHQoL6))"}}>
                    <span className="framer-text" style={{"--framer-text-color": "var(--extracted-1w3ko1f, var(--token-KYsHHQoL6))"}}>
                      See our services
                    </span>
                  </p>
                </div>
              </FLink>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

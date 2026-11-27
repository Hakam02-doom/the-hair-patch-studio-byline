// The "Subscribe form" (Inline variant) used outside the page markup, e.g. in the
// booking pop-up. Markup mirrors the converted Framer form so framer.css applies;
// submission is handled by useBookingFormSubmit (delegated from <Page>).
export default function InlineBookingForm() {
  return (
    <div className="framer-QZsDW framer-ksQnk framer-oqMXb framer-sepw32 framer-v-sepw32" data-framer-name="Inline" style={{width: "100%"}}>
      <form className="framer-19z9pbd framer-caxz3o" data-border="true" data-framer-name="Byline subscribe form" data-redirect="/success" method="post" data-framer-form="" style={{"--border-bottom-width": "1px", "--border-color": "rgb(226, 227, 230)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", backgroundColor: "var(--token-W3E87PSnA)", borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px"}}>
        <label className="framer-1tuvt7h" data-framer-name="Email address label">
          <div className="framer-form-text-input framer-form-input-wrapper framer-1nj1w4" data-framer-name="Email" style={{"--framer-input-background": "rgba(0, 0, 0, 0)", "--framer-input-font-color": "var(--token-KYsHHQoL6)", "--framer-input-icon-mask-image": "none", "--framer-input-placeholder-color": "var(--token-ar6P22KQw)"}}>
            <input type="email" required name="email" placeholder="you@email.com" className="framer-form-input framer-form-input-empty" defaultValue="" />
          </div>
          <div className="framer-57jp05" data-framer-name="Accessible email label" data-framer-component-type="RichTextContainer" style={{opacity: "0", transform: "none"}}>
            <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto">
              Email address
            </p>
          </div>
        </label>
        <div className="framer-1hf499k-container">
          <button type="submit" className="framer-2TkG7 framer-oqMXb framer-igcad9 framer-v-igcad9" data-framer-name="Default" data-reset="button" style={{backgroundColor: "var(--token-KGebfkxZB)", borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px", opacity: "1"}}>
            <div className="framer-p4wxyx" data-framer-name="Hover fill" style={{backgroundColor: "var(--token-Uw1kw2HWK)", mask: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%) add", WebkitMask: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%) add"}} />
            <div className="framer-mxikb5" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"--extracted-1w3ko1f": "var(--token-z4ZKBbViq)", "--extracted-r6o4lv": "var(--token-z4ZKBbViq)", transform: "none"}}>
              <p className="framer-text framer-styles-preset-1a4kbz2" data-styles-preset="pW9VJKkY0" dir="auto" style={{"--framer-text-color": "var(--extracted-r6o4lv, var(--token-z4ZKBbViq))"}}>
                <span className="framer-text" style={{"--framer-text-color": "var(--extracted-1w3ko1f, var(--token-z4ZKBbViq))"}}>
                  Book free visit
                </span>
              </p>
            </div>
          </button>
        </div>
        <input type="text" name="website" tabIndex="-1" autoComplete="one-time-code" aria-hidden="true" style={{position: "absolute", transform: "scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
        <input type="text" name="company" tabIndex="-1" autoComplete="one-time-code" aria-hidden="true" style={{position: "absolute", transform: "scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
        <input type="text" name="message" tabIndex="-1" autoComplete="one-time-code" aria-hidden="true" style={{position: "absolute", transform: "scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
        <input type="text" name="subject" tabIndex="-1" autoComplete="one-time-code" aria-hidden="true" style={{position: "absolute", transform: "scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
        <input type="text" name="title" tabIndex="-1" autoComplete="one-time-code" aria-hidden="true" style={{position: "absolute", transform: "scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
        <input type="text" name="description" tabIndex="-1" autoComplete="one-time-code" aria-hidden="true" style={{position: "absolute", transform: "scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
        <input type="text" name="feedback" tabIndex="-1" autoComplete="one-time-code" aria-hidden="true" style={{position: "absolute", transform: "scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
        <input type="text" name="notes" tabIndex="-1" autoComplete="one-time-code" aria-hidden="true" style={{position: "absolute", transform: "scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
        <input type="text" name="details" tabIndex="-1" autoComplete="one-time-code" aria-hidden="true" style={{position: "absolute", transform: "scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
        <input type="text" name="remarks" tabIndex="-1" autoComplete="one-time-code" aria-hidden="true" style={{position: "absolute", transform: "scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
        <input type="text" name="comments" tabIndex="-1" autoComplete="one-time-code" aria-hidden="true" style={{position: "absolute", transform: "scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
      </form>
      <div className="framer-1viv263" data-border="true" data-framer-name="Sent panel" style={{"--border-bottom-width": "1px", "--border-color": "var(--token-toABmSU45)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", backgroundColor: "var(--token-W3E87PSnA)", borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px", opacity: "0"}}>
        <div className="framer-qckia7" data-framer-name="Badge" style={{backgroundColor: "var(--token-HEAoiLlTm)", borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px"}}>
          <div className="framer-6FygW framer-12sxzm4" style={{"--szd5nr": "var(--token-z4ZKBbViq)"}} />
        </div>
        <div className="framer-1hhoahv" data-framer-name="Copy">
          <div className="framer-ipnte2" data-framer-name="Sent title" data-framer-component-type="RichTextContainer" style={{"--extracted-1w3ko1f": "var(--token-KYsHHQoL6)", "--extracted-r6o4lv": "var(--token-KYsHHQoL6)", transform: "none"}}>
            <p className="framer-text framer-styles-preset-1a4kbz2" data-styles-preset="pW9VJKkY0" dir="auto" style={{"--framer-text-color": "var(--extracted-r6o4lv, var(--token-KYsHHQoL6))"}}>
              <span className="framer-text" style={{"--framer-text-color": "var(--extracted-1w3ko1f, var(--token-KYsHHQoL6))"}}>
                Thank you. We'll be in touch.
              </span>
            </p>
          </div>
          <div className="framer-w2nr9j" data-framer-name="Sent text" data-framer-component-type="RichTextContainer" style={{"--extracted-1w3ko1f": "var(--token-ar6P22KQw)", "--extracted-r6o4lv": "var(--token-ar6P22KQw)", transform: "none"}}>
            <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto" style={{"--framer-text-color": "var(--extracted-r6o4lv, var(--token-ar6P22KQw))"}}>
              <span className="framer-text" style={{"--framer-text-color": "var(--extracted-1w3ko1f, var(--token-ar6P22KQw))"}}>
                We'll email you within a day to arrange your free consultation.
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

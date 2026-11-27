import RichText from '@/components/RichText.jsx'

export default function ShowNotes({ item }) {
  return (
    <>
      <div className="framer-xq7e6f" data-framer-name="Show notes">
        <div className="framer-59sdxf" data-framer-name="Container">
          <div className="framer-gqh2c2" data-framer-name="Content">
            <div className="framer-9bqeo8" data-framer-name="Notes">
              <div className="framer-1fbz8bo" data-framer-name="Show notes" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                <RichText nodes={item.notes} classes={{"h2": "framer-text framer-styles-preset-1j4lspk", "p": "framer-text framer-styles-preset-1uujgho", "strong": "framer-text"}} />
              </div>
              <div className="framer-lul3od" data-framer-name="Transcript block">
                <div className="framer-4ybodd" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                  <h2 className="framer-text framer-styles-preset-1j4lspk" data-styles-preset="E1lVQgf4H" dir="auto">
                    Common questions
                  </h2>
                </div>
                <div className="ssr-variant">
                  <div className="framer-1coliu4-container">
                    <div className="framer-6VjHq framer-4jFKj framer-Igmjy framer-gpMse framer-6sMwG framer-oqMXb framer-1n949qz framer-v-1n949qz" data-framer-name="Closed" style={{backgroundColor: "var(--token-RQKVQIJ2l)", width: "100%", borderBottomLeftRadius: "24px", borderBottomRightRadius: "24px", borderTopLeftRadius: "24px", borderTopRightRadius: "24px"}}>
                      <div className="framer-1jiwo7i" data-framer-name="Window">
                        <div className="framer-tu5k2i" data-framer-name="Transcript" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                          <RichText nodes={item.transcript} classes={{"p": "framer-text framer-styles-preset-1uujgho", "strong": "framer-text"}} />
                        </div>
                        <div className="framer-cm4kl5" data-framer-name="Fade" style={{background: "linear-gradient(0deg, rgb(247, 247, 245) 25%, rgba(247, 247, 245, 0) 100%)"}} />
                      </div>
                      <button className="framer-1emkxl1" data-framer-name="Toggle" data-highlight="true" data-reset="button" tabIndex="0" style={{backgroundColor: "var(--token-KYsHHQoL6)", borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px"}}>
                        <div className="framer-12kgj8d" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"--extracted-1w3ko1f": "var(--token-z4ZKBbViq)", "--extracted-r6o4lv": "var(--token-z4ZKBbViq)", transform: "none"}}>
                          <p className="framer-text framer-styles-preset-1a4kbz2" data-styles-preset="pW9VJKkY0" dir="auto" style={{"--framer-text-color": "var(--extracted-r6o4lv, var(--token-z4ZKBbViq))"}}>
                            <span className="framer-text" style={{"--framer-text-color": "var(--extracted-1w3ko1f, var(--token-z4ZKBbViq))"}}>
                              Show all questions
                            </span>
                          </p>
                        </div>
                        <div className="framer-xBuWg framer-1j2zf7r" style={{"--szd5nr": "var(--token-z4ZKBbViq)", transform: "none"}} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="framer-un6uxg" data-framer-name="Sidebar">
              <div className="framer-12f5u80" data-framer-name="Guest card">
                <div className="framer-oklxt1" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                  <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto">
                    The service
                  </p>
                </div>
                <div className="framer-1e1oedx" data-framer-name="Person">
                  <div className="framer-9f13ld" data-framer-name="Photo">
                    <div style={{position: "absolute", borderRadius: "inherit", cornerShape: "inherit", top: "0", right: "0", bottom: "0", left: "0"}} data-framer-background-image-wrapper="true">
                      <img decoding="async" width="1122" height="1402" sizes="(min-width: 1200px) max(44px, 64px), (min-width: 810px) and (max-width: 1199.98px) max(44px, 64px), (max-width: 809.98px) max(44px, 64px)" srcSet={item.photo.srcSet} src={item.photo.src} alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", cornerShape: "inherit", objectPosition: "center", objectFit: "cover"}} />
                    </div>
                  </div>
                  <div className="framer-1lgpd34" data-framer-name="Text">
                    <div className="framer-1bw5hzp" data-framer-name="Name" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                      <h5 className="framer-text framer-styles-preset-rjtfd2" data-styles-preset="WGW2eOZma" dir="auto">
                        {item.guest}
                      </h5>
                    </div>
                    <div className="framer-1ub4lia" data-framer-name="Role" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                      <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto">
                        {item.role}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="framer-1n8gi9q" data-framer-name="Bio" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                  <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto">
                    {item.bio}
                  </p>
                </div>
                <div className="framer-qcgbl6" data-framer-name="Links">
                  <div className="framer-1ad0j6i-container">
                    <a className="framer-ZPcv2 framer-Xehb0 framer-1dwmy7x framer-v-1dwmy7x framer-1cfd04m" data-border="true" data-framer-name="Default" href={item.linkedin} target="_blank" style={{"--border-bottom-width": "1px", "--border-color": "var(--token-toABmSU45)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", backgroundColor: "var(--token-W3E87PSnA)", borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px"}}>
                      <div className="framer-1iub55i" data-framer-name="Hover fill" style={{backgroundColor: "var(--token-RQKVQIJ2l)", mask: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%) add", WebkitMask: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%) add"}} />
                      <div className="framer-vrtskd" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"--extracted-1w3ko1f": "var(--token-KYsHHQoL6)", "--extracted-r6o4lv": "var(--token-KYsHHQoL6)", transform: "none"}}>
                        <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto" style={{"--framer-text-color": "var(--extracted-r6o4lv, var(--token-KYsHHQoL6))"}}>
                          <span className="framer-text" style={{"--framer-text-color": "var(--extracted-1w3ko1f, var(--token-KYsHHQoL6))"}}>
                            Instagram
                          </span>
                        </p>
                      </div>
                    </a>
                  </div>
                  <div className="framer-13cm8qm-container">
                    <a className="framer-ZPcv2 framer-Xehb0 framer-1dwmy7x framer-v-1dwmy7x framer-1cfd04m" data-border="true" data-framer-name="Default" style={{"--border-bottom-width": "1px", "--border-color": "var(--token-toABmSU45)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", backgroundColor: "var(--token-W3E87PSnA)", borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px"}}>
                      <div className="framer-1iub55i" data-framer-name="Hover fill" style={{backgroundColor: "var(--token-RQKVQIJ2l)", mask: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%) add", WebkitMask: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%) add"}} />
                      <div className="framer-vrtskd" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"--extracted-1w3ko1f": "var(--token-KYsHHQoL6)", "--extracted-r6o4lv": "var(--token-KYsHHQoL6)", transform: "none"}}>
                        <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto" style={{"--framer-text-color": "var(--extracted-r6o4lv, var(--token-KYsHHQoL6))"}}>
                          <span className="framer-text" style={{"--framer-text-color": "var(--extracted-1w3ko1f, var(--token-KYsHHQoL6))"}}>
                            WhatsApp
                          </span>
                        </p>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
              <div className="framer-yj60vs" data-border="true" data-framer-name="Subscribe tile">
                <div data-framer-component-type="SVG" data-framer-name="Mark" className="framer-16v2qgy" aria-hidden="true" style={{imageRendering: "pixelated", flexShrink: "0", fill: "rgba(0,0,0,1)", color: "rgba(0,0,0,1)"}}>
                  <div className="svgContainer" style={{width: "100%", height: "100%", aspectRatio: "inherit"}}>
                    <img src="/img/hps-mark.png" alt="" style={{width: "100%", height: "100%"}} draggable="false" />
                  </div>
                </div>
                <div className="framer-1221uh3" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                  <h4 className="framer-text framer-styles-preset-1dto0ow" data-styles-preset="Vxkya5lON" dir="auto">
                    Book your free consultation
                  </h4>
                </div>
                <div className="framer-qmlgl2" data-framer-name="Text" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                  <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto">
                    One-to-one, no obligation. We will match the right service to you. Free.
                  </p>
                </div>
                <div className="ssr-variant">
                  <div className="framer-yk953b-container">
                    <div className="framer-QZsDW framer-ksQnk framer-oqMXb framer-sepw32 framer-v-1cfdsw1" data-framer-name="Stacked" style={{width: "100%"}}>
                      <form className="framer-19z9pbd framer-caxz3o" data-border="true" data-framer-name="Byline subscribe form" data-redirect="/success" method="post" data-framer-form="" style={{"--border-bottom-width": "0px", "--border-color": "rgb(226, 227, 230)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "0px", backgroundColor: "rgba(0, 0, 0, 0)", borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px"}}>
                        <label className="framer-1tuvt7h" data-framer-name="Email address label">
                          <div className="framer-form-text-input framer-form-input-wrapper framer-1nj1w4" data-framer-name="Email" style={{"--framer-input-background": "var(--token-W3E87PSnA)", "--framer-input-font-color": "var(--token-KYsHHQoL6)", "--framer-input-icon-mask-image": "none", "--framer-input-placeholder-color": "var(--token-ar6P22KQw)", "--framer-input-border-bottom-width": "1px", "--framer-input-border-color": "rgb(226, 227, 230)", "--framer-input-border-left-width": "1px", "--framer-input-border-radius-bottom-left": "999px", "--framer-input-border-radius-bottom-right": "999px", "--framer-input-border-radius-top-left": "999px", "--framer-input-border-radius-top-right": "999px", "--framer-input-border-right-width": "1px", "--framer-input-border-style": "solid", "--framer-input-border-top-width": "1px"}}>
                            <input type="email" required name="email" placeholder="you@email.com" className="framer-form-input framer-form-input-empty" defaultValue="" />
                          </div>
                          <div className="framer-57jp05" data-framer-name="Accessible email label" data-framer-component-type="RichTextContainer" style={{opacity: "0", transform: "none"}}>
                            <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto">
                              Email address
                            </p>
                          </div>
                        </label>
                        <div className="framer-1hf499k-container">
                          <button type="submit" className="framer-2TkG7 framer-oqMXb framer-igcad9 framer-v-igcad9" data-framer-name="Default" data-reset="button" style={{backgroundColor: "var(--token-KGebfkxZB)", width: "100%", borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px", opacity: "1"}}>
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
                  </div>
                </div>
                <div className="framer-gwruom-container">
                  <div className="framer-vPHV3 framer-ksQnk framer-4c2upr framer-v-4c2upr" data-framer-name="On light" style={{backgroundColor: "rgba(0, 0, 0, 0)"}}>
                    <div className="framer-zrf1ae" data-framer-name="Faces">
                      <div className="framer-8covy5" data-border="true" data-framer-name="Face 1" style={{"--border-bottom-width": "2px", "--border-color": "var(--token-W3E87PSnA)", "--border-left-width": "2px", "--border-right-width": "2px", "--border-style": "solid", "--border-top-width": "2px", borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px"}}>
                        <div style={{position: "absolute", borderRadius: "inherit", cornerShape: "inherit", top: "0", right: "0", bottom: "0", left: "0"}} data-framer-background-image-wrapper="true">
                          <img decoding="async" width="192" height="240" src="/img/client-men2.jpg" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", cornerShape: "inherit", objectPosition: "center", objectFit: "cover"}} />
                        </div>
                      </div>
                      <div className="framer-pno2pm" data-border="true" data-framer-name="Face 2" style={{"--border-bottom-width": "2px", "--border-color": "var(--token-W3E87PSnA)", "--border-left-width": "2px", "--border-right-width": "2px", "--border-style": "solid", "--border-top-width": "2px", borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px"}}>
                        <div style={{position: "absolute", borderRadius: "inherit", cornerShape: "inherit", top: "0", right: "0", bottom: "0", left: "0"}} data-framer-background-image-wrapper="true">
                          <img decoding="async" width="192" height="240" src="/img/client-men8.jpg" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", cornerShape: "inherit", objectPosition: "center", objectFit: "cover"}} />
                        </div>
                      </div>
                      <div className="framer-42ls2l" data-border="true" data-framer-name="Face 3" style={{"--border-bottom-width": "2px", "--border-color": "var(--token-W3E87PSnA)", "--border-left-width": "2px", "--border-right-width": "2px", "--border-style": "solid", "--border-top-width": "2px", borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px"}}>
                        <div style={{position: "absolute", borderRadius: "inherit", cornerShape: "inherit", top: "0", right: "0", bottom: "0", left: "0"}} data-framer-background-image-wrapper="true">
                          <img decoding="async" width="240" height="240" src="/img/client-men7.jpg" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", cornerShape: "inherit", objectPosition: "center", objectFit: "cover"}} />
                        </div>
                      </div>
                      <div className="framer-1t69xwe" data-border="true" data-framer-name="Face 4" style={{"--border-bottom-width": "2px", "--border-color": "var(--token-W3E87PSnA)", "--border-left-width": "2px", "--border-right-width": "2px", "--border-style": "solid", "--border-top-width": "2px", borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px"}}>
                        <div style={{position: "absolute", borderRadius: "inherit", cornerShape: "inherit", top: "0", right: "0", bottom: "0", left: "0"}} data-framer-background-image-wrapper="true">
                          <img decoding="async" width="192" height="240" src="/img/client-homepage.jpg" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", cornerShape: "inherit", objectPosition: "center", objectFit: "cover"}} />
                        </div>
                      </div>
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
        </div>
      </div>
    </>
  )
}

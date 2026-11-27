import { Fragment } from 'react'
import { motion } from 'motion/react'
import { reveal } from '@/lib/motion.js'
import FLink from '@/components/FLink.jsx'
import { journal, formatDate, latest } from '@/data'

export default function LatestIssues() {
  return (
    <>
      <div className="framer-3p0w94" data-framer-name="Latest issues" id="latest-issues">
        <div className="framer-1xgxvvo" data-framer-name="Container">
          <motion.div className="framer-aur3kv" data-framer-name="Header" {...reveal}>
            <div className="framer-1eqmdf3" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
              <h2 className="framer-text framer-styles-preset-1ff8oje" data-styles-preset="pWgNsfC4a" dir="auto" style={{"--framer-text-alignment": "start"}}>
                From the journal
              </h2>
            </div>
            <div className="framer-18ca49g" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
              <p className="framer-text framer-styles-preset-1xntage" data-styles-preset="z9I6gmmWU" dir="auto" style={{"--framer-text-alignment": "start"}}>
                Honest guides to hair loss and hair systems.
              </p>
            </div>
          </motion.div>
          <div className="framer-1an6ptv" data-framer-name="Issues list">
            {latest(journal, 4).map((entry) => (
              <Fragment key={entry.slug}>
                <div className="ssr-variant hidden-1gwsp8u">
                  <div className="framer-kh6ax1-container">
                    <FLink ro_l3jidh="540" className="framer-vt7m7 framer-L1WIP framer-ksQnk framer-gpMse framer-Jsby8 framer-Xehb0 framer-cwMQM framer-oqMXb framer-qtbu2b framer-v-1nmo1nf framer-124awg4" data-framer-name="Row" to={entry.url} style={{backgroundColor: "rgba(0, 0, 0, 0)", width: "100%", borderBottomLeftRadius: "20px", borderBottomRightRadius: "20px", borderTopLeftRadius: "20px", borderTopRightRadius: "20px", boxShadow: "none"}}>
                      <div className="framer-ej3x24" data-framer-name="Hover fill" style={{backgroundColor: "var(--token-RQKVQIJ2l)", mask: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%) add", WebkitMask: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%) add"}} />
                      <div className="framer-1yf2gnh" data-framer-name="Date" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                        <h4 className="framer-text framer-styles-preset-1dto0ow" data-styles-preset="Vxkya5lON" dir="auto">
                          {formatDate(entry.date, "short")}
                        </h4>
                      </div>
                      <div className="framer-1et1sai" data-framer-name="Image" style={{borderBottomLeftRadius: "16px", borderBottomRightRadius: "16px", borderTopLeftRadius: "16px", borderTopRightRadius: "16px"}}>
                        <div className="framer-oj4wdf" data-framer-name="Photo" style={{transform: "none"}}>
                          <div style={{position: "absolute", borderRadius: "inherit", cornerShape: "inherit", top: "0", right: "0", bottom: "0", left: "0"}} data-framer-background-image-wrapper="true">
                            <img decoding="async" width="3200" height="1800" sizes="(min-width: 1200px) 220px, (max-width: 809.98px) min(100vw - 40px, 1248px), (min-width: 810px) and (max-width: 1199.98px) 220px" srcSet={entry.cover.srcSet} src={entry.cover.src} alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", cornerShape: "inherit", objectPosition: "center", objectFit: "cover"}} />
                          </div>
                        </div>
                      </div>
                      <div className="framer-1ccr23i" data-framer-name="Text">
                        <div className="framer-7kntjx" data-framer-name="Meta">
                          <div className="framer-139znp5" data-framer-name="Category" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                            <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto">
                              {entry.category}
                            </p>
                          </div>
                          <div className="framer-1mpv059" data-framer-name="Dot" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                            <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto">
                              ·
                            </p>
                          </div>
                          <div className="framer-yl9wxk-container">
                            <div style={{fontFamily: "\"Hedvig Letters Sans\", \"Hedvig Letters Sans Placeholder\", sans-serif", fontSize: "14px", fontStyle: "normal", fontWeight: "400", letterSpacing: "-0.02em", lineHeight: "1.45em", color: "var(--token-ar6P22KQw)", display: "inline-block", whiteSpace: "nowrap", margin: "0"}}>
                              {entry.readTime}
                            </div>
                          </div>
                        </div>
                        <div className="framer-krzzlq" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                          <h4 className="framer-text framer-styles-preset-1dto0ow" data-styles-preset="Vxkya5lON" dir="auto">
                            {entry.title}
                          </h4>
                        </div>
                        <div className="framer-1k7c8d1" data-framer-name="Excerpt" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                          <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto">
                            {entry.summary}
                          </p>
                        </div>
                      </div>
                      <div className="framer-nioepq" data-framer-name="Arrow" data-border="true" style={{"--border-bottom-width": "1px", "--border-color": "var(--token-toABmSU45)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", backgroundColor: "var(--token-W3E87PSnA)", borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px"}}>
                        <div className="framer-vn1v7 framer-1thm3yc" style={{"--szd5nr": "var(--token-KYsHHQoL6)"}} />
                      </div>
                    </FLink>
                  </div>
                </div>
                <div className="ssr-variant hidden-b4t1dv hidden-72rtr7">
                  <div className="framer-kh6ax1-container">
                    <FLink ro_l3jidh="540" className="framer-vt7m7 framer-L1WIP framer-ksQnk framer-gpMse framer-Jsby8 framer-Xehb0 framer-cwMQM framer-oqMXb framer-qtbu2b framer-v-qtbu2b framer-124awg4" data-framer-name="Card" to={entry.url} style={{backgroundColor: "rgba(0, 0, 0, 0)", width: "100%", borderBottomLeftRadius: "0px", borderBottomRightRadius: "0px", borderTopLeftRadius: "0px", borderTopRightRadius: "0px", boxShadow: "none"}}>
                      <div className="framer-1et1sai" data-framer-name="Image" style={{borderBottomLeftRadius: "16px", borderBottomRightRadius: "16px", borderTopLeftRadius: "16px", borderTopRightRadius: "16px"}}>
                        <div className="framer-oj4wdf" data-framer-name="Photo" style={{transform: "none"}}>
                          <div style={{position: "absolute", borderRadius: "inherit", cornerShape: "inherit", top: "0", right: "0", bottom: "0", left: "0"}} data-framer-background-image-wrapper="true">
                            <img decoding="async" width="3200" height="1800" sizes="(min-width: 1200px) 220px, (max-width: 809.98px) min(100vw - 40px, 1248px), (min-width: 810px) and (max-width: 1199.98px) 220px" srcSet={entry.cover.srcSet} src={entry.cover.src} alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", cornerShape: "inherit", objectPosition: "center", objectFit: "cover"}} />
                          </div>
                        </div>
                      </div>
                      <div className="framer-1ccr23i" data-framer-name="Text">
                        <div className="framer-7kntjx" data-framer-name="Meta">
                          <div className="framer-139znp5" data-framer-name="Category" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                            <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto">
                              {entry.category}
                            </p>
                          </div>
                          <div className="framer-1mpv059" data-framer-name="Dot" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                            <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto">
                              ·
                            </p>
                          </div>
                          <div className="framer-yl9wxk-container">
                            <div style={{fontFamily: "\"Hedvig Letters Sans\", \"Hedvig Letters Sans Placeholder\", sans-serif", fontSize: "14px", fontStyle: "normal", fontWeight: "400", letterSpacing: "-0.02em", lineHeight: "1.45em", color: "var(--token-ar6P22KQw)", display: "inline-block", whiteSpace: "nowrap", margin: "0"}}>
                              {entry.readTime}
                            </div>
                          </div>
                        </div>
                        <div className="framer-krzzlq" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                          <h4 className="framer-text framer-styles-preset-1dto0ow" data-styles-preset="Vxkya5lON" dir="auto">
                            {entry.title}
                          </h4>
                        </div>
                        <div className="framer-1k7c8d1" data-framer-name="Excerpt" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                          <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto">
                            {entry.summary}
                          </p>
                        </div>
                      </div>
                    </FLink>
                  </div>
                </div>
              </Fragment>
            ))}
          </div>
          <div className="framer-16ouaq2" data-framer-name="Buttons">
            <div className="framer-vaik7u-container">
              <FLink className="framer-N1maN framer-oqMXb framer-zozd6u framer-v-17zqk9 framer-t7thcq" data-framer-name="Outline" data-border="true" to="/journal" style={{"--border-bottom-width": "1px", "--border-color": "var(--token-KYsHHQoL6)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", backgroundColor: "rgba(0, 0, 0, 0)", borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px"}}>
                <div className="framer-1qra6ud" data-framer-name="Hover fill" style={{backgroundColor: "var(--token-KYsHHQoL6)", mask: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%) add", WebkitMask: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%) add"}} />
                <div className="framer-1ckuksv" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"--extracted-1w3ko1f": "var(--token-KYsHHQoL6)", "--extracted-r6o4lv": "var(--token-KYsHHQoL6)", transform: "none"}}>
                  <p className="framer-text framer-styles-preset-1a4kbz2" data-styles-preset="pW9VJKkY0" dir="auto" style={{"--framer-text-color": "var(--extracted-r6o4lv, var(--token-KYsHHQoL6))"}}>
                    <span className="framer-text" style={{"--framer-text-color": "var(--extracted-1w3ko1f, var(--token-KYsHHQoL6))"}}>
                      Open the journal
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

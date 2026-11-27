import { Fragment } from 'react'
import FLink from '@/components/FLink.jsx'
import { journal, formatDate, latest } from '@/data'

export default function Issues() {
  return (
    <>
      <div className="framer-2fr9hc" data-framer-name="Issues">
        <div className="framer-hmbpje" data-framer-name="Container">
          <div className="framer-dgu75" data-framer-name="All issues list">
            {latest(journal, 10).map((entry) => (
              <Fragment key={entry.slug}>
                <div className="ssr-variant hidden-15ed6oo">
                  <div className="framer-mqxc6j-container">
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
                            <img decoding="async" width="3200" height="1800" sizes="(min-width: 1200px) 220px, (min-width: 810px) and (max-width: 1199.98px) 220px, (max-width: 809.98px) min(100vw - 40px, 1248px)" srcSet={entry.cover.srcSet} src={entry.cover.src} alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", cornerShape: "inherit", objectPosition: "center", objectFit: "cover"}} />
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
                            {entry.excerpt}
                          </p>
                        </div>
                      </div>
                      <div className="framer-nioepq" data-framer-name="Arrow" data-border="true" style={{"--border-bottom-width": "1px", "--border-color": "var(--token-toABmSU45)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", backgroundColor: "var(--token-W3E87PSnA)", borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px"}}>
                        <div className="framer-vn1v7 framer-1thm3yc" style={{"--szd5nr": "var(--token-KYsHHQoL6)"}} />
                      </div>
                    </FLink>
                  </div>
                </div>
                <div className="ssr-variant hidden-1jozf9p hidden-1r33j7e">
                  <div className="framer-mqxc6j-container">
                    <FLink ro_l3jidh="540" className="framer-vt7m7 framer-L1WIP framer-ksQnk framer-gpMse framer-Jsby8 framer-Xehb0 framer-cwMQM framer-oqMXb framer-qtbu2b framer-v-qtbu2b framer-124awg4" data-framer-name="Card" to={entry.url} style={{backgroundColor: "rgba(0, 0, 0, 0)", width: "100%", borderBottomLeftRadius: "0px", borderBottomRightRadius: "0px", borderTopLeftRadius: "0px", borderTopRightRadius: "0px", boxShadow: "none"}}>
                      <div className="framer-1et1sai" data-framer-name="Image" style={{borderBottomLeftRadius: "16px", borderBottomRightRadius: "16px", borderTopLeftRadius: "16px", borderTopRightRadius: "16px"}}>
                        <div className="framer-oj4wdf" data-framer-name="Photo" style={{transform: "none"}}>
                          <div style={{position: "absolute", borderRadius: "inherit", cornerShape: "inherit", top: "0", right: "0", bottom: "0", left: "0"}} data-framer-background-image-wrapper="true">
                            <img decoding="async" width="3200" height="1800" sizes="(min-width: 1200px) 220px, (min-width: 810px) and (max-width: 1199.98px) 220px, (max-width: 809.98px) min(100vw - 40px, 1248px)" srcSet={entry.cover.srcSet} src={entry.cover.src} alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", cornerShape: "inherit", objectPosition: "center", objectFit: "cover"}} />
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
                            {entry.excerpt}
                          </p>
                        </div>
                      </div>
                    </FLink>
                  </div>
                </div>
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

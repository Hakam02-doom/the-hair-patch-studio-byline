import { Fragment } from 'react'
import FLink from '@/components/FLink.jsx'
import { journal, latest } from '@/data'

export default function KeepReading({ item }) {
  return (
    <>
      <div className="framer-idqukt" data-framer-name="Keep reading">
        <div className="framer-14q4r4k" data-framer-name="Container">
          <div className="framer-ne0872" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
            <h2 className="framer-text framer-styles-preset-1ff8oje" data-styles-preset="pWgNsfC4a" dir="auto">
              Keep reading
            </h2>
          </div>
          <div className="framer-1hrosvd" data-framer-name="Posts">
            {latest(journal, 3, item).map((entry1) => (
              <Fragment key={entry1.slug}>
                <div className="ssr-variant">
                  <div className="framer-2q37ge-container">
                    <FLink ro_l3jidh="540" className="framer-vt7m7 framer-L1WIP framer-ksQnk framer-gpMse framer-Jsby8 framer-Xehb0 framer-cwMQM framer-oqMXb framer-qtbu2b framer-v-qtbu2b framer-124awg4" data-framer-name="Card" to={entry1.url} style={{backgroundColor: "rgba(0, 0, 0, 0)", width: "100%", borderBottomLeftRadius: "0px", borderBottomRightRadius: "0px", borderTopLeftRadius: "0px", borderTopRightRadius: "0px", boxShadow: "none"}}>
                      <div className="framer-1et1sai" data-framer-name="Image" style={{borderBottomLeftRadius: "16px", borderBottomRightRadius: "16px", borderTopLeftRadius: "16px", borderTopRightRadius: "16px"}}>
                        <div className="framer-oj4wdf" data-framer-name="Photo" style={{transform: "none"}}>
                          <div style={{position: "absolute", borderRadius: "inherit", cornerShape: "inherit", top: "0", right: "0", bottom: "0", left: "0"}} data-framer-background-image-wrapper="true">
                            <img decoding="async" width="3200" height="1800" sizes="(min-width: 1200px) max((min(100vw - 80px, 1248px) - 48px) / 3, 50px), (max-width: 809.98px) max(min(100vw - 40px, 1248px), 50px), (min-width: 810px) and (max-width: 1199.98px) max((min(100vw - 64px, 1248px) - 24px) / 2, 50px)" srcSet={entry1.cover.srcSet} src={entry1.cover.src} alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", cornerShape: "inherit", objectPosition: "center", objectFit: "cover"}} />
                          </div>
                        </div>
                      </div>
                      <div className="framer-1ccr23i" data-framer-name="Text">
                        <div className="framer-7kntjx" data-framer-name="Meta">
                          <div className="framer-139znp5" data-framer-name="Category" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                            <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto">
                              {entry1.category}
                            </p>
                          </div>
                          <div className="framer-1mpv059" data-framer-name="Dot" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                            <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto">
                              ·
                            </p>
                          </div>
                          <div className="framer-yl9wxk-container">
                            <div style={{fontFamily: "\"Hedvig Letters Sans\", \"Hedvig Letters Sans Placeholder\", sans-serif", fontSize: "14px", fontStyle: "normal", fontWeight: "400", letterSpacing: "-0.02em", lineHeight: "1.45em", color: "var(--token-ar6P22KQw)", display: "inline-block", whiteSpace: "nowrap", margin: "0"}}>
                              {entry1.readTime}
                            </div>
                          </div>
                        </div>
                        <div className="framer-krzzlq" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                          <h4 className="framer-text framer-styles-preset-1dto0ow" data-styles-preset="Vxkya5lON" dir="auto">
                            {entry1.title}
                          </h4>
                        </div>
                        <div className="framer-1k7c8d1" data-framer-name="Excerpt" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                          <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto">
                            {entry1.excerpt}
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

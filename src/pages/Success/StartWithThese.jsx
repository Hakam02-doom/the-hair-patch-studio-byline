import { Fragment } from 'react'
import FLink from '@/components/FLink.jsx'
import { journal, latest } from '@/data'

export default function StartWithThese() {
  return (
    <>
      <div className="framer-xzhmpr" data-framer-name="Start with these">
        <div className="framer-1397itr" data-framer-name="Container">
          <div className="framer-apmu7b" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
            <h3 className="framer-text framer-styles-preset-15667mh" data-styles-preset="fdQg8u11h" dir="auto">
              Start with these
            </h3>
          </div>
          <div className="framer-1wuj165" data-framer-name="Issues list">
            {latest(journal, 3).map((entry) => (
              <Fragment key={entry.slug}>
                <div className="framer-1g8hcsz-container">
                  <FLink ro_l3jidh="540" className="framer-vt7m7 framer-L1WIP framer-ksQnk framer-gpMse framer-Jsby8 framer-Xehb0 framer-cwMQM framer-oqMXb framer-qtbu2b framer-v-qtbu2b framer-124awg4" data-framer-name="Card" to={entry.url} style={{backgroundColor: "rgba(0, 0, 0, 0)", width: "100%", borderBottomLeftRadius: "0px", borderBottomRightRadius: "0px", borderTopLeftRadius: "0px", borderTopRightRadius: "0px", boxShadow: "none"}}>
                    <div className="framer-1et1sai" data-framer-name="Image" style={{borderBottomLeftRadius: "16px", borderBottomRightRadius: "16px", borderTopLeftRadius: "16px", borderTopRightRadius: "16px"}}>
                      <div className="framer-oj4wdf" data-framer-name="Photo" style={{transform: "none"}}>
                        <div style={{position: "absolute", borderRadius: "inherit", cornerShape: "inherit", top: "0", right: "0", bottom: "0", left: "0"}} data-framer-background-image-wrapper="true">
                          <img decoding="async" width="3200" height="1800" sizes="(min-width: 1200px) 100vw, (min-width: 810px) and (max-width: 1199.98px) 100vw, (max-width: 809.98px) 100vw" srcSet={entry.cover.srcSet} src={entry.cover.src} alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", cornerShape: "inherit", objectPosition: "center", objectFit: "cover"}} />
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
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

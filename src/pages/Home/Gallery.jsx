import { Fragment } from 'react'
import FLink from '@/components/FLink.jsx'
import { journal, latest } from '@/data'

export default function Gallery() {
  return (
    <>
      <div className="framer-1jd8dmk" data-framer-name="Gallery">
        <div className="framer-oowqi0-container">
          <div className="ssr-variant hidden-1gwsp8u">
            <div style={{maxWidth: "100%", width: "100%", position: "relative", overflow: "hidden", height: "480px"}}>
              <div aria-hidden="true" inert="" style={{position: "absolute", left: "0", top: "0", width: "317px", opacity: "0", pointerEvents: "none", visibility: "hidden"}}>
                <div className="framer-1hi47ji" data-framer-name="Hero posts (feeds the Cover carousel)">
                  <div className="framer-14pjd5f" data-framer-name="Featured posts">
                    {latest(journal, 7).map((entry) => (
                      <Fragment key={entry.slug}>
                        <div className="framer-1n9ymrr-container">
                          <FLink className="framer-PWQny framer-f2blq framer-wo49b9 framer-v-wo49b9 framer-16r9edg" data-framer-name="Default" to={entry.url} style={{width: "100%"}}>
                            <div className="framer-6ql4nr" data-framer-name="Image" style={{borderBottomLeftRadius: "18px", borderBottomRightRadius: "18px", borderTopLeftRadius: "18px", borderTopRightRadius: "18px", boxShadow: "0px 18px 40px 0px rgba(18, 19, 22, 0.1)"}}>
                              <div style={{position: "absolute", borderRadius: "inherit", cornerShape: "inherit", top: "0", right: "0", bottom: "0", left: "0"}} data-framer-background-image-wrapper="true">
                                <img decoding="async" width="1800" height="2400" sizes="(min-width: 1200px) max(317px, 230px), (min-width: 810px) and (max-width: 1199.98px) max(317px, 146px), (max-width: 809.98px) max(317px, 142px)" srcSet={entry.portrait.srcSet} src={entry.portrait.src} alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", cornerShape: "inherit", objectPosition: "center", objectFit: "cover"}} />
                              </div>
                            </div>
                            <div className="framer-8bdc97" data-framer-name="Text">
                              <div className="framer-17afd6p" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                                <h5 className="framer-text framer-styles-preset-rjtfd2" data-styles-preset="WGW2eOZma" dir="auto">
                                  {entry.title}
                                </h5>
                              </div>
                            </div>
                          </FLink>
                        </div>
                      </Fragment>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="ssr-variant hidden-b4t1dv hidden-72rtr7">
            <div style={{width: "100%", position: "relative", overflow: "hidden", height: "480px"}}>
              <div aria-hidden="true" inert="" style={{position: "absolute", left: "0", top: "0", width: "317px", opacity: "0", pointerEvents: "none", visibility: "hidden"}}>
                <div className="framer-1hi47ji" data-framer-name="Hero posts (feeds the Cover carousel)">
                  <div className="framer-14pjd5f" data-framer-name="Featured posts">
                    {latest(journal, 7).map((entry) => (
                      <Fragment key={entry.slug}>
                        <div className="framer-1n9ymrr-container">
                          <FLink className="framer-PWQny framer-f2blq framer-wo49b9 framer-v-wo49b9 framer-16r9edg" data-framer-name="Default" to={entry.url} style={{width: "100%"}}>
                            <div className="framer-6ql4nr" data-framer-name="Image" style={{borderBottomLeftRadius: "18px", borderBottomRightRadius: "18px", borderTopLeftRadius: "18px", borderTopRightRadius: "18px", boxShadow: "0px 18px 40px 0px rgba(18, 19, 22, 0.1)"}}>
                              <div style={{position: "absolute", borderRadius: "inherit", cornerShape: "inherit", top: "0", right: "0", bottom: "0", left: "0"}} data-framer-background-image-wrapper="true">
                                <img decoding="async" width="1800" height="2400" sizes="(min-width: 1200px) max(317px, 230px), (min-width: 810px) and (max-width: 1199.98px) max(317px, 146px), (max-width: 809.98px) max(317px, 142px)" srcSet={entry.portrait.srcSet} src={entry.portrait.src} alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", cornerShape: "inherit", objectPosition: "center", objectFit: "cover"}} />
                              </div>
                            </div>
                            <div className="framer-8bdc97" data-framer-name="Text">
                              <div className="framer-17afd6p" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                                <h5 className="framer-text framer-styles-preset-rjtfd2" data-styles-preset="WGW2eOZma" dir="auto">
                                  {entry.title}
                                </h5>
                              </div>
                            </div>
                          </FLink>
                        </div>
                      </Fragment>
                    ))}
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

import { Fragment } from 'react'
import { motion } from 'motion/react'
import { reveal } from '@/lib/motion.js'
import FLink from '@/components/FLink.jsx'
import { services, formatDate, latest } from '@/data'

export default function AllEpisodes() {
  return (
    <>
      <div className="framer-1hrr6wi" data-framer-name="All episodes">
        <div className="framer-2w8apg" data-framer-name="Container">
          <motion.div className="framer-19esmgw" data-framer-name="Header" {...reveal}>
            <div className="framer-1jrdzkp" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
              <h2 className="framer-text framer-styles-preset-1ff8oje" data-styles-preset="pWgNsfC4a" dir="auto">
                All services
              </h2>
            </div>
            <div className="framer-9g4jir" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
              <p className="framer-text framer-styles-preset-1xntage" data-styles-preset="z9I6gmmWU" dir="auto">
                Each service has its own page with the details, the steps and common questions.
              </p>
            </div>
          </motion.div>
          <div className="framer-1x9qrxr" data-framer-name="Episodes">
            {latest(services, 7).slice(1).map((entry) => (
              <Fragment key={entry.slug}>
                <div className="ssr-variant">
                  <div className="framer-d6ul9z-container">
                    <FLink className="framer-xKlGv framer-ksQnk framer-L1WIP framer-gpMse framer-f2blq framer-Xehb0 framer-1jfvk4t framer-v-1jfvk4t framer-3r1ufd" data-framer-name="Card" to={entry.url} style={{backgroundColor: "rgba(0, 0, 0, 0)", width: "100%"}}>
                      <div className="framer-jw9ss6" data-framer-name="Thumbnail" style={{borderBottomLeftRadius: "18px", borderBottomRightRadius: "18px", borderTopLeftRadius: "18px", borderTopRightRadius: "18px"}}>
                        <div className="framer-157f9fh" data-framer-name="Photo" style={{transform: "none"}}>
                          <div style={{position: "absolute", borderRadius: "inherit", cornerShape: "inherit", top: "0", right: "0", bottom: "0", left: "0"}} data-framer-background-image-wrapper="true">
                            <img decoding="async" width="2560" height="1440" sizes="(min-width: 1200px) max((min(100vw - 80px, 1248px) - 48px) / 3, 50px), (min-width: 810px) and (max-width: 1199.98px) max((min(100vw - 64px, 1248px) - 24px) / 2, 50px), (max-width: 809.98px) max(min(100vw - 40px, 1248px), 50px)" srcSet={entry.cover.srcSet} src={entry.cover.src} alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", cornerShape: "inherit", objectPosition: "center", objectFit: "cover"}} />
                          </div>
                        </div>
                        <div className="framer-gmql1p" data-framer-name="Duration pill" style={{backgroundColor: "rgba(18, 19, 22, 0.72)", borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px"}}>
                          <div className="framer-18141cb" data-framer-name="Duration" data-framer-component-type="RichTextContainer" style={{"--extracted-1w3ko1f": "var(--token-E6DyLblJ4)", "--extracted-r6o4lv": "var(--token-E6DyLblJ4)", transform: "none"}}>
                            <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto" style={{"--framer-text-color": "var(--extracted-r6o4lv, var(--token-E6DyLblJ4))"}}>
                              <span className="framer-text" style={{"--framer-text-color": "var(--extracted-1w3ko1f, var(--token-E6DyLblJ4))"}}>
                                {entry.duration}
                              </span>
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="framer-vso8x2" data-framer-name="Text">
                        <div className="framer-1ymaukb" data-framer-name="Meta">
                          <div className="framer-1oa2tmt" data-framer-name="Episode label" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                            <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto">
                              Service
                            </p>
                          </div>
                          <div className="framer-xjnwss" data-framer-name="Episode" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                            <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto">
                              {entry.number}
                            </p>
                          </div>
                          <div className="framer-1s9e80f" data-framer-name="Dot" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                            <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto">
                              ·
                            </p>
                          </div>
                          <div className="framer-1ifzbzp" data-framer-name="Date" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                            <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto">
                              {formatDate(entry.date, "long")}
                            </p>
                          </div>
                        </div>
                        <div className="framer-lnnvjm" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                          <h4 className="framer-text framer-styles-preset-1dto0ow" data-styles-preset="Vxkya5lON" dir="auto">
                            {entry.title}
                          </h4>
                        </div>
                        <div className="framer-9ourrc" data-framer-name="Guest" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                          <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto">
                            {entry.guest}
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

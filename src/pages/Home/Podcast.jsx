import { Fragment } from 'react'
import { motion } from 'motion/react'
import { reveal } from '@/lib/motion.js'
import FLink from '@/components/FLink.jsx'
import { services, formatDate, latest } from '@/data'

export default function Podcast() {
  return (
    <>
      <div className="framer-qbdxkl" data-framer-name="Podcast">
        <div className="framer-1by8c9h" data-framer-name="Container">
          <div className="framer-2pynlm" data-framer-name="Header group">
            <motion.div className="framer-1o1qahi" data-framer-name="Header" {...reveal}>
              <div className="framer-nzjxw3" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                <h2 className="framer-text framer-styles-preset-1ff8oje" data-styles-preset="pWgNsfC4a" dir="auto" style={{"--framer-text-alignment": "start", "--framer-text-color": "var(--token-E6DyLblJ4)"}}>
                  <span style={{"--framer-text-color": "var(--token-E6DyLblJ4)"}} className="framer-text">
                    Hair systems, fitted by specialists
                  </span>
                </h2>
              </div>
              <div className="framer-1ooepql" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                <p className="framer-text framer-styles-preset-1xntage" data-styles-preset="z9I6gmmWU" dir="auto" style={{"--framer-text-alignment": "start", "--framer-text-color": "var(--token-rsWJGGh8G)"}}>
                  <span style={{"--framer-text-color": "var(--token-rsWJGGh8G)"}} className="framer-text">
                    Seven non-surgical services, from your first fitting to regular upkeep. Pick the one that suits your life.
                  </span>
                </p>
              </div>
            </motion.div>
            <motion.div className="framer-1wzib7y-container" {...reveal}>
              <FLink className="framer-N1maN framer-oqMXb framer-zozd6u framer-v-176wp6r framer-t7thcq" data-framer-name="Outline on dark" data-border="true" to="/services" style={{"--border-bottom-width": "1px", "--border-color": "var(--token-r1PAnIpER)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", backgroundColor: "var(--token-YSt5HPPuP)", borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px"}}>
                <div className="framer-1qra6ud" data-framer-name="Hover fill" style={{backgroundColor: "rgba(255, 255, 255, 0.12)", mask: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%) add", WebkitMask: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%) add"}} />
                <div className="framer-1ckuksv" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"--extracted-1w3ko1f": "var(--token-E6DyLblJ4)", "--extracted-r6o4lv": "var(--token-E6DyLblJ4)", transform: "none"}}>
                  <p className="framer-text framer-styles-preset-1a4kbz2" data-styles-preset="pW9VJKkY0" dir="auto" style={{"--framer-text-color": "var(--extracted-r6o4lv, var(--token-E6DyLblJ4))"}}>
                    <span className="framer-text" style={{"--framer-text-color": "var(--extracted-1w3ko1f, var(--token-E6DyLblJ4))"}}>
                      All services
                    </span>
                  </p>
                </div>
              </FLink>
            </motion.div>
          </div>
          <div className="framer-7znfeu" data-framer-name="Episodes">
            <div className="framer-1n5zr0l" data-framer-name="Newest episode">
              {latest(services, 3).map((entry) => (
                <Fragment key={entry.slug}>
                  <div className="ssr-variant">
                    <div className="framer-1xltka8-container">
                      <FLink className="framer-xKlGv framer-ksQnk framer-L1WIP framer-gpMse framer-f2blq framer-Xehb0 framer-1jfvk4t framer-v-18d7k6k framer-3r1ufd" data-framer-name="Feature on dark" to={entry.url} style={{backgroundColor: "var(--token-YSt5HPPuP)", height: "100%", width: "100%"}}>
                        <div className="framer-jw9ss6" data-framer-name="Thumbnail" style={{borderBottomLeftRadius: "18px", borderBottomRightRadius: "18px", borderTopLeftRadius: "18px", borderTopRightRadius: "18px"}}>
                          <div className="framer-157f9fh" data-framer-name="Photo" style={{transform: "none"}}>
                            <div style={{position: "absolute", borderRadius: "inherit", cornerShape: "inherit", top: "0", right: "0", bottom: "0", left: "0"}} data-framer-background-image-wrapper="true">
                              <img decoding="async" width="2560" height="1440" sizes="(min-width: 1200px) max((max(min(100vw - 80px, 1248px), 1px) - 48px) / 3, 50px), (max-width: 809.98px) max(min(100vw - 40px, 1248px), 50px), (min-width: 810px) and (max-width: 1199.98px) max((max(min(100vw - 64px, 1248px), 1px) - 24px) / 2, 50px)" srcSet={entry.cover.srcSet} src={entry.cover.src} alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", cornerShape: "inherit", objectPosition: "center", objectFit: "cover"}} />
                            </div>
                          </div>
                        </div>
                        <div className="framer-vso8x2" data-framer-name="Text">
                          <div className="framer-1ymaukb" data-framer-name="Meta">
                            <div className="framer-1oa2tmt" data-framer-name="Episode label" data-framer-component-type="RichTextContainer" style={{"--extracted-1w3ko1f": "var(--token-cMLWEuXLT)", "--extracted-r6o4lv": "var(--token-cMLWEuXLT)", transform: "none"}}>
                              <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto" style={{"--framer-text-color": "var(--extracted-r6o4lv, var(--token-cMLWEuXLT))"}}>
                                <span className="framer-text" style={{"--framer-text-color": "var(--extracted-1w3ko1f, var(--token-cMLWEuXLT))"}}>
                                  Service
                                </span>
                              </p>
                            </div>
                            <div className="framer-xjnwss" data-framer-name="Episode" data-framer-component-type="RichTextContainer" style={{"--extracted-1w3ko1f": "var(--token-cMLWEuXLT)", "--extracted-r6o4lv": "var(--token-cMLWEuXLT)", transform: "none"}}>
                              <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto" style={{"--framer-text-color": "var(--extracted-r6o4lv, var(--token-cMLWEuXLT))"}}>
                                <span className="framer-text" style={{"--framer-text-color": "var(--extracted-1w3ko1f, var(--token-cMLWEuXLT))"}}>
                                  {entry.number}
                                </span>
                              </p>
                            </div>
                            <div className="framer-1s9e80f" data-framer-name="Dot" data-framer-component-type="RichTextContainer" style={{"--extracted-1w3ko1f": "var(--token-cMLWEuXLT)", "--extracted-r6o4lv": "var(--token-cMLWEuXLT)", transform: "none"}}>
                              <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto" style={{"--framer-text-color": "var(--extracted-r6o4lv, var(--token-cMLWEuXLT))"}}>
                                <span className="framer-text" style={{"--framer-text-color": "var(--extracted-1w3ko1f, var(--token-cMLWEuXLT))"}}>
                                  ·
                                </span>
                              </p>
                            </div>
                            <div className="framer-1ifzbzp" data-framer-name="Date" data-framer-component-type="RichTextContainer" style={{"--extracted-1w3ko1f": "var(--token-cMLWEuXLT)", "--extracted-r6o4lv": "var(--token-cMLWEuXLT)", transform: "none"}}>
                              <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto" style={{"--framer-text-color": "var(--extracted-r6o4lv, var(--token-cMLWEuXLT))"}}>
                                <span className="framer-text" style={{"--framer-text-color": "var(--extracted-1w3ko1f, var(--token-cMLWEuXLT))"}}>
                                  {formatDate(entry.date, "long")}
                                </span>
                              </p>
                            </div>
                          </div>
                          <div className="framer-lnnvjm" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{"--extracted-1k2zljd": "var(--token-E6DyLblJ4)", "--extracted-a0htzi": "var(--token-E6DyLblJ4)", transform: "none"}}>
                            <h3 className="framer-text framer-styles-preset-15667mh" data-styles-preset="fdQg8u11h" dir="auto" style={{"--framer-text-color": "var(--extracted-a0htzi, var(--token-E6DyLblJ4))"}}>
                              <span className="framer-text" style={{"--framer-text-color": "var(--extracted-1k2zljd, var(--token-E6DyLblJ4))"}}>
                                {entry.title}
                              </span>
                            </h3>
                          </div>
                          <div className="framer-9ourrc" data-framer-name="Guest" data-framer-component-type="RichTextContainer" style={{"--extracted-1w3ko1f": "var(--token-rsWJGGh8G)", "--extracted-r6o4lv": "var(--token-rsWJGGh8G)", transform: "none"}}>
                            <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto" style={{"--framer-text-color": "var(--extracted-r6o4lv, var(--token-rsWJGGh8G))"}}>
                              <span className="framer-text" style={{"--framer-text-color": "var(--extracted-1w3ko1f, var(--token-rsWJGGh8G))"}}>
                                {entry.guest}
                              </span>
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
      </div>
    </>
  )
}

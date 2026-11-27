import { useCallback, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { MotionConfig, motion } from 'motion/react'
import FLink from '@/components/FLink.jsx'
import BookingPopup from '@/components/forms/BookingPopup.jsx'
import { useEscapeKey } from '@/components/behaviors/useEscapeKey.js'
import { navTransition } from '@/lib/motion.js'

// Framer taps also fire on Enter/Space for focusable elements.
const onActivateKey = (action) => (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    action()
  }
}

/** Open state that resets itself when the route changes. */
function useRouteScopedToggle() {
  const { pathname } = useLocation()
  const [openOn, setOpenOn] = useState(null)
  const open = openOn === pathname
  const show = useCallback(() => setOpenOn(pathname), [pathname])
  const hide = useCallback(() => setOpenOn(null), [])
  return [open, show, hide]
}

export default function SiteNav() {
  // Phone: the menu button swaps the nav between its "Phone" and "Phone open" variants.
  const [menuOpen, openMenu, closeMenu] = useRouteScopedToggle()
  // Desktop/tablet: "Book now" opens the site template's booking pop-up overlay.
  const [popupOpen, openPopup, closePopup] = useRouteScopedToggle()
  useEscapeKey(menuOpen, closeMenu)

  // Tapping a drawer link closes the menu (also when it points at the current page).
  const closeMenuOnLink = (event) => {
    if (event.target.closest('a')) closeMenu()
  }

  return (
    <>
      <div className="ssr-variant hidden-1sk3s4o">
        <div className="framer-ttsv7k-container" id="vzlvG0RuE-ttsv7k">
          <div className="ssr-variant hidden-1883g0s">
            <nav aria-label="Main navigation" className="framer-p5RAs framer-Xehb0 framer-7MMSK framer-d4PNg framer-h8Rrp framer-ksQnk framer-190smoq framer-v-190smoq" data-framer-name="Desktop" style={{backgroundColor: "var(--token-W3E87PSnA)", width: "100%"}}>
              <div className="framer-1gdot0l" data-framer-name="Bar">
                <div className="framer-pxeaqp-container">
                  <FLink className="framer-fSSzF framer-OSjeb framer-1kp01np framer-v-1kp01np framer-bqqwnx" data-framer-name="On light" to="/" style={{backgroundColor: "rgb(255, 255, 255)"}}>
                    <div data-framer-component-type="SVG" data-framer-name="Mark" className="framer-6nrd0p" aria-hidden="true" style={{imageRendering: "pixelated", flexShrink: "0", fill: "rgba(0,0,0,1)", color: "rgba(0,0,0,1)"}}>
                      <div className="svgContainer" style={{width: "100%", height: "100%", aspectRatio: "inherit"}}>
                        <img src="/img/hps-mark.png" alt="" style={{width: "100%", height: "100%"}} draggable="false" />
                      </div>
                    </div>
                    <div className="framer-1m6wr4s" data-framer-name="Name" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                      <p className="framer-text framer-styles-preset-9b4sg5" data-styles-preset="YOibBZQgP" dir="auto">
                        The Hair Patch Studio
                      </p>
                    </div>
                  </FLink>
                </div>
                <div className="framer-1ttwvl9" data-framer-name="Links">
                  <div className="framer-lf82x5" data-framer-name="Library" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                    <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto">
                      <FLink className="framer-text framer-styles-preset-j062qm" data-styles-preset="BSF0AWchf" to="/journal">
                        Journal
                      </FLink>
                    </p>
                  </div>
                  <div className="framer-5a3nio" data-framer-name="Podcast" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                    <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto">
                      <FLink className="framer-text framer-styles-preset-j062qm" data-styles-preset="BSF0AWchf" to="/services">
                        Services
                      </FLink>
                    </p>
                  </div>
                  <div className="framer-1u7d2nb" data-framer-name="About" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                    <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto">
                      <FLink className="framer-text framer-styles-preset-j062qm" data-styles-preset="BSF0AWchf" to="/about">
                        About
                      </FLink>
                    </p>
                  </div>
                  <div className="framer-hk5qoa" data-framer-name="Membership" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                    <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto">
                      <FLink className="framer-text framer-styles-preset-j062qm" data-styles-preset="BSF0AWchf" to="/pricing">
                        Pricing
                      </FLink>
                    </p>
                  </div>
                </div>
                <div className="framer-187sobz" data-framer-name="Actions">
                  <div className="framer-1m9617o" data-framer-name="Subscribe trigger" data-highlight="true" tabIndex="0" role="button" aria-haspopup="dialog" onClick={openPopup} onKeyDown={onActivateKey(openPopup)}>
                    <div className="framer-81ll3h-container">
                      <a className="framer-N1maN framer-oqMXb framer-zozd6u framer-v-1hdjqf7 framer-t7thcq" data-framer-name="Ink" style={{"--border-bottom-width": "0px", "--border-color": "rgba(0, 0, 0, 0)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "0px", backgroundColor: "var(--token-KYsHHQoL6)", borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px"}}>
                        <div className="framer-1qra6ud" data-framer-name="Hover fill" style={{backgroundColor: "var(--token-eU23Vf5ni)", mask: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%) add", WebkitMask: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%) add"}} />
                        <div className="framer-1ckuksv" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"--extracted-1w3ko1f": "var(--token-z4ZKBbViq)", "--extracted-r6o4lv": "var(--token-z4ZKBbViq)", transform: "none"}}>
                          <p className="framer-text framer-styles-preset-1a4kbz2" data-styles-preset="pW9VJKkY0" dir="auto" style={{"--framer-text-color": "var(--extracted-r6o4lv, var(--token-z4ZKBbViq))"}}>
                            <span className="framer-text" style={{"--framer-text-color": "var(--extracted-1w3ko1f, var(--token-z4ZKBbViq))"}}>
                              Book now
                            </span>
                          </p>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </nav>
          </div>
          <div className="ssr-variant hidden-114gpqj">
            <nav aria-label="Main navigation" className="framer-p5RAs framer-Xehb0 framer-7MMSK framer-d4PNg framer-h8Rrp framer-ksQnk framer-190smoq framer-v-3efpdc" data-framer-name="Tablet" style={{backgroundColor: "var(--token-W3E87PSnA)", width: "100%"}}>
              <div className="framer-1gdot0l" data-framer-name="Bar">
                <div className="framer-pxeaqp-container">
                  <FLink className="framer-fSSzF framer-OSjeb framer-1kp01np framer-v-1kp01np framer-bqqwnx" data-framer-name="On light" to="/" style={{backgroundColor: "rgb(255, 255, 255)"}}>
                    <div data-framer-component-type="SVG" data-framer-name="Mark" className="framer-6nrd0p" aria-hidden="true" style={{imageRendering: "pixelated", flexShrink: "0", fill: "rgba(0,0,0,1)", color: "rgba(0,0,0,1)"}}>
                      <div className="svgContainer" style={{width: "100%", height: "100%", aspectRatio: "inherit"}}>
                        <img src="/img/hps-mark.png" alt="" style={{width: "100%", height: "100%"}} draggable="false" />
                      </div>
                    </div>
                    <div className="framer-1m6wr4s" data-framer-name="Name" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                      <p className="framer-text framer-styles-preset-9b4sg5" data-styles-preset="YOibBZQgP" dir="auto">
                        The Hair Patch Studio
                      </p>
                    </div>
                  </FLink>
                </div>
                <div className="framer-1ttwvl9" data-framer-name="Links">
                  <div className="framer-lf82x5" data-framer-name="Library" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                    <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto">
                      <FLink className="framer-text framer-styles-preset-j062qm" data-styles-preset="BSF0AWchf" to="/journal">
                        Journal
                      </FLink>
                    </p>
                  </div>
                  <div className="framer-5a3nio" data-framer-name="Podcast" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                    <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto">
                      <FLink className="framer-text framer-styles-preset-j062qm" data-styles-preset="BSF0AWchf" to="/services">
                        Services
                      </FLink>
                    </p>
                  </div>
                  <div className="framer-1u7d2nb" data-framer-name="About" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                    <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto">
                      <FLink className="framer-text framer-styles-preset-j062qm" data-styles-preset="BSF0AWchf" to="/about">
                        About
                      </FLink>
                    </p>
                  </div>
                  <div className="framer-hk5qoa" data-framer-name="Membership" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                    <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto">
                      <FLink className="framer-text framer-styles-preset-j062qm" data-styles-preset="BSF0AWchf" to="/pricing">
                        Pricing
                      </FLink>
                    </p>
                  </div>
                </div>
                <div className="framer-187sobz" data-framer-name="Actions">
                  <div className="framer-1m9617o" data-framer-name="Subscribe trigger" data-highlight="true" tabIndex="0" role="button" aria-haspopup="dialog" onClick={openPopup} onKeyDown={onActivateKey(openPopup)}>
                    <div className="framer-81ll3h-container">
                      <a className="framer-N1maN framer-oqMXb framer-zozd6u framer-v-1hdjqf7 framer-t7thcq" data-framer-name="Ink" style={{"--border-bottom-width": "0px", "--border-color": "rgba(0, 0, 0, 0)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "0px", backgroundColor: "var(--token-KYsHHQoL6)", borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px"}}>
                        <div className="framer-1qra6ud" data-framer-name="Hover fill" style={{backgroundColor: "var(--token-eU23Vf5ni)", mask: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%) add", WebkitMask: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%) add"}} />
                        <div className="framer-1ckuksv" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"--extracted-1w3ko1f": "var(--token-z4ZKBbViq)", "--extracted-r6o4lv": "var(--token-z4ZKBbViq)", transform: "none"}}>
                          <p className="framer-text framer-styles-preset-1a4kbz2" data-styles-preset="pW9VJKkY0" dir="auto" style={{"--framer-text-color": "var(--extracted-r6o4lv, var(--token-z4ZKBbViq))"}}>
                            <span className="framer-text" style={{"--framer-text-color": "var(--extracted-1w3ko1f, var(--token-z4ZKBbViq))"}}>
                              Book now
                            </span>
                          </p>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </nav>
          </div>
        </div>
      </div>
      <div className="ssr-variant hidden-114gpqj hidden-1883g0s">
        <MotionConfig transition={navTransition}>
        <motion.div className="framer-ttsv7k-container" id="vzlvG0RuE-ttsv7k" layoutRoot>
          <motion.nav layout aria-label="Main navigation" className={`framer-p5RAs framer-Xehb0 framer-7MMSK framer-d4PNg framer-h8Rrp framer-ksQnk framer-190smoq ${menuOpen ? "framer-v-19jopid" : "framer-v-1atdml6"}`} data-framer-name={menuOpen ? "Phone open" : "Phone"} style={{backgroundColor: "var(--token-W3E87PSnA)", width: "100%"}}>
            <motion.div layout className="framer-1gdot0l" data-framer-name="Bar">
              <div className="framer-pxeaqp-container">
                <FLink className="framer-fSSzF framer-OSjeb framer-1kp01np framer-v-1kp01np framer-bqqwnx" data-framer-name="On light" to="/" style={{backgroundColor: "rgb(255, 255, 255)"}}>
                  <div data-framer-component-type="SVG" data-framer-name="Mark" className="framer-6nrd0p" aria-hidden="true" style={{imageRendering: "pixelated", flexShrink: "0", fill: "rgba(0,0,0,1)", color: "rgba(0,0,0,1)"}}>
                    <div className="svgContainer" style={{width: "100%", height: "100%", aspectRatio: "inherit"}}>
                      <img src="/img/hps-mark.png" alt="" style={{width: "100%", height: "100%"}} draggable="false" />
                    </div>
                  </div>
                  <div className="framer-1m6wr4s" data-framer-name="Name" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                    <p className="framer-text framer-styles-preset-9b4sg5" data-styles-preset="YOibBZQgP" dir="auto">
                      The Hair Patch Studio
                    </p>
                  </div>
                </FLink>
              </div>
              <div className="framer-187sobz" data-framer-name="Actions">
                <button type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} className="framer-1gmmefe" data-framer-name="Menu button" data-reset="button" data-highlight="true" tabIndex="0" onClick={menuOpen ? closeMenu : openMenu} style={{backgroundColor: "var(--token-RQKVQIJ2l)", borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px"}}>
                  {menuOpen
                    ? <motion.div layout className="framer-96y8z framer-1yt7lde" style={{"--szd5nr": "var(--token-KYsHHQoL6)"}} />
                    : <motion.div layout className="framer-4EHFl framer-4x7oam" style={{"--szd5nr": "var(--token-KYsHHQoL6)"}} />}
                </button>
              </div>
            </motion.div>
            <motion.div layout className="framer-1hmu67t" data-framer-name="Drawer" aria-hidden={!menuOpen}>
              <motion.div layout className="framer-19r428v" data-framer-name="Menu links" onClick={closeMenuOnLink}>
                <div className="framer-1qn02vk" data-framer-name="Home" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                  <p className="framer-text framer-styles-preset-1tjeznk" data-styles-preset="UqUpLbIlG" dir="auto">
                    <FLink className="framer-text framer-styles-preset-10zv8r4" data-styles-preset="akDylv59O" to="/">
                      Home
                    </FLink>
                  </p>
                </div>
                <div className="framer-o66uj2" data-framer-name="Library" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                  <p className="framer-text framer-styles-preset-1tjeznk" data-styles-preset="UqUpLbIlG" dir="auto">
                    <FLink className="framer-text framer-styles-preset-10zv8r4" data-styles-preset="akDylv59O" to="/journal">
                      Journal
                    </FLink>
                  </p>
                </div>
                <div className="framer-bdocnj" data-framer-name="Podcast row">
                  <div className="framer-hwcgs2" data-framer-name="Podcast" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                    <p className="framer-text framer-styles-preset-1tjeznk" data-styles-preset="UqUpLbIlG" dir="auto">
                      <FLink className="framer-text framer-styles-preset-10zv8r4" data-styles-preset="akDylv59O" to="/services">
                        Services
                      </FLink>
                    </p>
                  </div>
                  <div className="framer-coq6a5" data-framer-name="New chip" style={{backgroundColor: "var(--token-zER_T7m2v)", borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px"}}>
                    <div className="framer-g4x2cn" data-framer-name="Chip label" data-framer-component-type="RichTextContainer" style={{"--extracted-1w3ko1f": "var(--token-Uw1kw2HWK)", "--extracted-r6o4lv": "var(--token-Uw1kw2HWK)", transform: "none"}}>
                      <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto" style={{"--framer-text-color": "var(--extracted-r6o4lv, var(--token-Uw1kw2HWK))"}}>
                        <span className="framer-text" style={{"--framer-text-color": "var(--extracted-1w3ko1f, var(--token-Uw1kw2HWK))"}}>
                          Free consultation
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
                <div className="framer-6nhoga" data-framer-name="About" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                  <p className="framer-text framer-styles-preset-1tjeznk" data-styles-preset="UqUpLbIlG" dir="auto">
                    <FLink className="framer-text framer-styles-preset-10zv8r4" data-styles-preset="akDylv59O" to="/about">
                      About
                    </FLink>
                  </p>
                </div>
                <div className="framer-16th9f7" data-framer-name="Membership" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                  <p className="framer-text framer-styles-preset-1tjeznk" data-styles-preset="UqUpLbIlG" dir="auto">
                    <FLink className="framer-text framer-styles-preset-10zv8r4" data-styles-preset="akDylv59O" to="/pricing">
                      Pricing
                    </FLink>
                  </p>
                </div>
              </motion.div>
              <motion.div layout className="framer-id4gyw" data-framer-name="Subscribe card" style={{backgroundColor: "var(--token-RQKVQIJ2l)", borderBottomLeftRadius: "22px", borderBottomRightRadius: "22px", borderTopLeftRadius: "22px", borderTopRightRadius: "22px"}}>
                <div className="framer-5yln05" data-framer-name="Card text" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                  <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto">
                    Book your free consultation today.
                  </p>
                </div>
                <div className="framer-1q7zc3w-container" data-framer-name="Subscribe form" name="Subscribe form">
                  <div name="Subscribe form" className="framer-QZsDW framer-ksQnk framer-oqMXb framer-sepw32 framer-v-1cfdsw1" data-framer-name="Stacked" style={{width: "100%"}}>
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
              </motion.div>
            </motion.div>
          </motion.nav>
        </motion.div>
        </MotionConfig>
      </div>
      <BookingPopup open={popupOpen} onClose={closePopup} />
    </>
  )
}

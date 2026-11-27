
export default function Player({ item }) {
  return (
    <>
      <div className="framer-2fdkm9" data-framer-name="Player">
        <div className="framer-1czqlf5" data-framer-name="Container">
          <div className="ssr-variant">
            <div className="framer-1192xo1-container">
              <div className="framer-64xur framer-1tlmzrn framer-v-1tlmzrn" data-framer-name="Cover" data-highlight="true" tabIndex="0" style={{backgroundColor: "rgba(0, 0, 0, 0)", height: "100%", width: "100%", borderBottomLeftRadius: "28px", borderBottomRightRadius: "28px", borderTopLeftRadius: "28px", borderTopRightRadius: "28px"}}>
                <div style={{position: "absolute", borderRadius: "inherit", cornerShape: "inherit", top: "0", right: "0", bottom: "0", left: "0"}} data-framer-background-image-wrapper="true">
                  <img decoding="async" width="2560" height="1440" sizes="(min-width: 1200px) min(100vw - 80px, 1248px), (min-width: 810px) and (max-width: 1199.98px) min(100vw - 64px, 1248px), (max-width: 809.98px) min(100vw - 40px, 1248px)" srcSet={item.cover.srcSet} src={item.cover.src} alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", cornerShape: "inherit", objectPosition: "center", objectFit: "cover"}} />
                </div>
                <div className="framer-kjowfw" data-framer-name="Play button" style={{backgroundColor: "var(--token-W3E87PSnA)", borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px", boxShadow: "0px 12px 32px 0px rgba(18, 19, 22, 0.18)"}}>
                  <div className="framer-OhGOz framer-1fqhtso" style={{"--szd5nr": "var(--token-KYsHHQoL6)"}} />
                </div>
              </div>
            </div>
          </div>
          <div className="framer-105rqz0" data-framer-name="Listen">
            <div className="framer-60t6q9" data-framer-name="Text" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
              <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto">
                Prefer to talk? Call, WhatsApp or visit the studio.
              </p>
            </div>
            <div className="framer-10v4mlj" data-framer-name="Platforms">
              <div className="framer-6lr4v-container">
                <a className="framer-aNkqk framer-Xehb0 framer-1epunmg framer-v-1epunmg framer-2scorn" data-border="true" data-framer-name="Default" href={item.spotify} target="_blank" style={{"--border-bottom-width": "1px", "--border-color": "var(--token-toABmSU45)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", backgroundColor: "var(--token-W3E87PSnA)", borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px"}}>
                  <div className="framer-DzuGK framer-1wdag8l" style={{"--t829wi": "rgb(0, 0, 0)"}} />
                  <div className="framer-16yfa8w" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"--extracted-1w3ko1f": "var(--token-KYsHHQoL6)", "--extracted-r6o4lv": "var(--token-KYsHHQoL6)", transform: "none"}}>
                    <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto" style={{"--framer-text-color": "var(--extracted-r6o4lv, var(--token-KYsHHQoL6))"}}>
                      <span className="framer-text" style={{"--framer-text-color": "var(--extracted-1w3ko1f, var(--token-KYsHHQoL6))"}}>
                        WhatsApp
                      </span>
                    </p>
                  </div>
                </a>
              </div>
              <div className="framer-1szpqd3-container">
                <a className="framer-aNkqk framer-Xehb0 framer-1epunmg framer-v-1epunmg framer-2scorn" data-border="true" data-framer-name="Default" href={item.apple} target="_blank" style={{"--border-bottom-width": "1px", "--border-color": "var(--token-toABmSU45)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", backgroundColor: "var(--token-W3E87PSnA)", borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px"}}>
                  <div className="framer-DzSTT framer-1wdag8l" style={{"--t829wi": "rgb(0, 0, 0)"}} />
                  <div className="framer-16yfa8w" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"--extracted-1w3ko1f": "var(--token-KYsHHQoL6)", "--extracted-r6o4lv": "var(--token-KYsHHQoL6)", transform: "none"}}>
                    <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto" style={{"--framer-text-color": "var(--extracted-r6o4lv, var(--token-KYsHHQoL6))"}}>
                      <span className="framer-text" style={{"--framer-text-color": "var(--extracted-1w3ko1f, var(--token-KYsHHQoL6))"}}>
                        Google Maps
                      </span>
                    </p>
                  </div>
                </a>
              </div>
              <div className="framer-12tg79-container">
                <a className="framer-aNkqk framer-Xehb0 framer-1epunmg framer-v-1epunmg framer-2scorn" data-border="true" data-framer-name="Default" href={item.youtube} target="_blank" style={{"--border-bottom-width": "1px", "--border-color": "var(--token-toABmSU45)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", backgroundColor: "var(--token-W3E87PSnA)", borderBottomLeftRadius: "999px", borderBottomRightRadius: "999px", borderTopLeftRadius: "999px", borderTopRightRadius: "999px"}}>
                  <div className="framer-ZZge8 framer-1wdag8l" style={{"--t829wi": "rgb(0, 0, 0)"}} />
                  <div className="framer-16yfa8w" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"--extracted-1w3ko1f": "var(--token-KYsHHQoL6)", "--extracted-r6o4lv": "var(--token-KYsHHQoL6)", transform: "none"}}>
                    <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto" style={{"--framer-text-color": "var(--extracted-r6o4lv, var(--token-KYsHHQoL6))"}}>
                      <span className="framer-text" style={{"--framer-text-color": "var(--extracted-1w3ko1f, var(--token-KYsHHQoL6))"}}>
                        Instagram
                      </span>
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

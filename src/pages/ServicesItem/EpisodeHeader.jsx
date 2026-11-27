import FLink from '@/components/FLink.jsx'
import { formatDate } from '@/data'

export default function EpisodeHeader({ item }) {
  return (
    <>
      <div className="framer-1n8ff5l" data-framer-name="Episode header">
        <div className="framer-1us58bu" data-framer-name="Container">
          <div className="framer-m9zya4" data-framer-name="Header">
            <div className="framer-1va3o9v" data-framer-name="Breadcrumb">
              <div className="framer-ip5ix0" data-framer-name="Podcast" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto">
                  <FLink className="framer-text framer-styles-preset-j062qm" data-styles-preset="BSF0AWchf" to="/services">
                    Services
                  </FLink>
                </p>
              </div>
              <div className="framer-z9vsby" data-framer-name="Slash" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto" style={{"--framer-text-color": "var(--token-ar6P22KQw)"}}>
                  <span style={{"--framer-text-color": "var(--token-ar6P22KQw)"}} className="framer-text">
                    / Service
                  </span>
                </p>
              </div>
              <div className="framer-egr4ms" data-framer-name="Number" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto" style={{"--framer-text-color": "var(--token-ar6P22KQw)"}}>
                  <span style={{"--framer-text-color": "var(--token-ar6P22KQw)"}} className="framer-text">
                    {item.number}
                  </span>
                </p>
              </div>
            </div>
            <div className="framer-1i4fs04" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
              <h1 className="framer-text framer-styles-preset-17zdewn" data-styles-preset="b5Ax77izR" dir="auto">
                {item.title}
              </h1>
            </div>
            <div className="framer-ctd2jg" data-framer-name="Guest line">
              <div className="framer-wo3kd0" data-framer-name="Photo">
                <div style={{position: "absolute", borderRadius: "inherit", cornerShape: "inherit", top: "0", right: "0", bottom: "0", left: "0"}} data-framer-background-image-wrapper="true">
                  <img decoding="async" width="1122" height="1402" sizes="(min-width: 1200px) max(44px, 64px), (min-width: 810px) and (max-width: 1199.98px) max(44px, 64px), (max-width: 809.98px) max(44px, 64px)" srcSet={item.photo.srcSet} src={item.photo.src} alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", cornerShape: "inherit", objectPosition: "center", objectFit: "cover"}} />
                </div>
              </div>
              <div className="framer-qahexx" data-framer-name="Text">
                <div className="framer-1ftvrbd" data-framer-name="Guest" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                  <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto" style={{"--framer-text-color": "var(--token-KYsHHQoL6)"}}>
                    <span style={{"--framer-text-color": "var(--token-KYsHHQoL6)"}} className="framer-text">
                      {item.guest}
                    </span>
                  </p>
                </div>
                <div className="framer-ev00xf" data-framer-name="Meta">
                  <div className="framer-73czoz" data-framer-name="Date" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                    <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto">
                      <time dateTime={item.date}>
                        {formatDate(item.date, "medium")}
                      </time>
                    </p>
                  </div>
                  <div className="framer-zov9v9" data-framer-name="Dot" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                    <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto">
                      ·
                    </p>
                  </div>
                  <div className="framer-18cnqke" data-framer-name="Duration" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                    <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto">
                      {item.duration}
                    </p>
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

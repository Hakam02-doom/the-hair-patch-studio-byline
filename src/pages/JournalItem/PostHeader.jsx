import FLink from '@/components/FLink.jsx'
import { formatDate } from '@/data'

export default function PostHeader({ item }) {
  return (
    <>
      <div className="framer-3ty6wa" data-framer-name="Post header">
        <div className="framer-t9zr9o" data-framer-name="Container">
          <div className="framer-10j6z0w" data-framer-name="Header">
            <div className="framer-4bw2k4" data-framer-name="Breadcrumb">
              <div className="framer-s0cirp" data-framer-name="Library" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto">
                  <FLink className="framer-text framer-styles-preset-j062qm" data-styles-preset="BSF0AWchf" to="/journal">
                    Journal
                  </FLink>
                </p>
              </div>
              <div className="framer-l3y1xn" data-framer-name="Slash" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto" style={{"--framer-text-color": "var(--token-ar6P22KQw)"}}>
                  <span style={{"--framer-text-color": "var(--token-ar6P22KQw)"}} className="framer-text">
                    /
                  </span>
                </p>
              </div>
              <div className="framer-1769ces" data-framer-name="Category" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto" style={{"--framer-text-color": "var(--token-ar6P22KQw)"}}>
                  <span style={{"--framer-text-color": "var(--token-ar6P22KQw)"}} className="framer-text">
                    {item.category}
                  </span>
                </p>
              </div>
            </div>
            <div className="framer-ux67dm" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
              <h1 className="framer-text framer-styles-preset-17zdewn" data-styles-preset="b5Ax77izR" dir="auto">
                {item.title}
              </h1>
            </div>
            <div className="framer-i9hec3" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
              <p className="framer-text framer-styles-preset-1xntage" data-styles-preset="z9I6gmmWU" dir="auto">
                {item.summary}
              </p>
            </div>
            <div className="framer-1v03vzk" data-framer-name="Byline">
              <div className="framer-1sl0b47" data-framer-name="Avatar">
                <div style={{position: "absolute", borderRadius: "inherit", cornerShape: "inherit", top: "0", right: "0", bottom: "0", left: "0"}} data-framer-background-image-wrapper="true">
                  <img decoding="async" width="1122" height="1402" sizes="(min-width: 1200px) 44px, (min-width: 810px) and (max-width: 1199.98px) 44px, (max-width: 809.98px) 44px" srcSet="/img/studio-portrait-1024.jpg 819w,/img/studio-portrait.jpg 1122w" src="/img/studio-portrait.jpg" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", cornerShape: "inherit", objectPosition: "center", objectFit: "cover"}} />
                </div>
              </div>
              <div className="framer-1r6eruj" data-framer-name="Text">
                <div className="framer-11t9t66" data-framer-name="Author" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                  <p className="framer-text framer-styles-preset-ot7c88" data-styles-preset="qDolFab3N" dir="auto" style={{"--framer-text-color": "var(--token-KYsHHQoL6)"}}>
                    <span style={{"--framer-text-color": "var(--token-KYsHHQoL6)"}} className="framer-text">
                      {item.author}
                    </span>
                  </p>
                </div>
                <div className="framer-1gtv1vc" data-framer-name="Meta">
                  <div className="framer-1mcnfx8" data-framer-name="Date" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                    <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto">
                      <time dateTime={item.date}>
                        {formatDate(item.date, "medium")}
                      </time>
                    </p>
                  </div>
                  <div className="framer-d8e4q8" data-framer-name="Dot" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
                    <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto">
                      ·
                    </p>
                  </div>
                  <div className="framer-1g98mb9-container">
                    <div style={{fontFamily: "\"Hedvig Letters Sans\", \"Hedvig Letters Sans Placeholder\", sans-serif", fontSize: "14px", fontStyle: "normal", fontWeight: "400", letterSpacing: "-0.02em", lineHeight: "1.45em", color: "var(--token-ar6P22KQw)", display: "inline-block", whiteSpace: "nowrap", margin: "0"}}>
                      {item.readTime}
                    </div>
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


export default function Cover({ item }) {
  return (
    <>
      <div className="framer-spyosb" data-framer-name="Cover">
        <div className="framer-17b7uuf" data-framer-name="Container">
          <div className="ssr-variant">
            <div className="framer-tp4rq9" data-framer-name="Cover">
              <div style={{position: "absolute", borderRadius: "inherit", cornerShape: "inherit", top: "0", right: "0", bottom: "0", left: "0"}} data-framer-background-image-wrapper="true">
                <img decoding="async" width="3200" height="1800" sizes="(min-width: 1200px) min(100vw - 80px, 1248px), (max-width: 809.98px) min(100vw - 40px, 1248px), (min-width: 810px) and (max-width: 1199.98px) min(100vw - 64px, 1248px)" srcSet={item.cover.srcSet} src={item.cover.src} alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", cornerShape: "inherit", objectPosition: "center", objectFit: "cover"}} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

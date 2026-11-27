import EpisodePlayer from '@/components/pages/EpisodePlayer.jsx'
import PlatformButton from '@/components/pages/PlatformButton.jsx'

export default function Player({ item }) {
  return (
    <>
      <div className="framer-2fdkm9" data-framer-name="Player">
        <div className="framer-1czqlf5" data-framer-name="Container">
          <div className="ssr-variant">
            <div className="framer-1192xo1-container">
              <EpisodePlayer cover={item.cover} href={item.youtube} label="Watch our work on Instagram" sizes="(min-width: 1200px) min(100vw - 80px, 1248px), (min-width: 810px) and (max-width: 1199.98px) min(100vw - 64px, 1248px), (max-width: 809.98px) min(100vw - 40px, 1248px)" />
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
                <PlatformButton href={item.spotify} icon="hps-icon hps-icon-whatsapp" label="WhatsApp" />
              </div>
              <div className="framer-1szpqd3-container">
                <PlatformButton href={item.apple} icon="hps-icon hps-icon-maps" label="Google Maps" />
              </div>
              <div className="framer-12tg79-container">
                <PlatformButton href={item.youtube} icon="hps-icon hps-icon-instagram" label="Instagram" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

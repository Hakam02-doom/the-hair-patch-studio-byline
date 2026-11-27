import Counter from './Counter.jsx'
import FeatureVisual from './FeatureVisual.jsx'

const VARIANTS = {
  Default: {
    className: 'framer-v-1fy3b1g',
    style: { backgroundColor: 'var(--token-W3E87PSnA)', height: '100%', width: '100%', borderBottomLeftRadius: '24px', borderBottomRightRadius: '24px', borderTopLeftRadius: '24px', borderTopRightRadius: '24px' },
  },
  Compact: {
    className: 'framer-v-1p1bvw8',
    style: { backgroundColor: 'var(--token-W3E87PSnA)', width: '100%', borderBottomLeftRadius: '22px', borderBottomRightRadius: '22px', borderTopLeftRadius: '22px', borderTopRightRadius: '22px' },
  },
}

/**
 * Byline "Feature tile": label + title, an optional counted-up value with
 * caption, and a FeatureVisual underneath. Markup and classNames match the
 * Framer component so framer.css styles it.
 *
 * @param {'Default'|'Compact'} variant
 * @param visual props forwarded to FeatureVisual ({ visual, data, labels, values, ariaLabel })
 */
export default function FeatureTile({ variant = 'Default', label, title, value, caption, visual }) {
  const v = VARIANTS[variant] ?? VARIANTS.Default
  return (
    <div className={`framer-YBDai framer-ksQnk framer-L1WIP framer-byerL framer-1fy3b1g ${v.className}`} data-framer-name={variant} style={v.style}>
      <div className="framer-hjlt5k" data-framer-name="Top">
        <div className="framer-1ogbcgt" data-framer-name="Copy">
          <div className="framer-pxkr87" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{ transform: 'none' }}>
            <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto">
              {label}
            </p>
          </div>
          <div className="framer-1s6taxm" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{ transform: 'none' }}>
            <h4 className="framer-text framer-styles-preset-1dto0ow" data-styles-preset="Vxkya5lON" dir="auto">
              {title}
            </h4>
          </div>
        </div>
        {value != null && (
          <div className="framer-ksgus5" data-framer-name="Value">
            <div className="framer-cw162s" data-framer-name="Number" data-framer-component-type="RichTextContainer" style={{ fontVariantNumeric: 'tabular-nums', transform: 'none' }}>
              <Counter as="p" className="framer-text framer-styles-preset-13o7z8n" data-styles-preset="ztOwUqzTV" dir="auto" value={value} />
            </div>
            <div className="framer-rn6opk" data-framer-name="Caption" data-framer-component-type="RichTextContainer" style={{ transform: 'none' }}>
              <p className="framer-text framer-styles-preset-111ag2o" data-styles-preset="l_UjmSUmf" dir="auto">
                {caption}
              </p>
            </div>
          </div>
        )}
      </div>
      <div className="framer-1xfscvh" data-framer-name="Visual">
        <div className="framer-uxanmd-container">
          <FeatureVisual {...visual} />
        </div>
      </div>
    </div>
  )
}

/**
 * The Hair Patch Studio wordmark ("TheHairPatchStudio" with the orange swoosh), cut from the studio's logo.
 * `light` is the version for dark backgrounds. Sized by CSS (see .hps-wordmark in app.css).
 */
export default function BrandWordmark({ light = false, className = '' }) {
  return (
    <img
      src={light ? '/img/hps-wordmark-light.png' : '/img/hps-wordmark.png'}
      alt="The Hair Patch Studio"
      width="1202"
      height="210"
      draggable="false"
      className={`hps-wordmark ${className}`.trim()}
    />
  )
}

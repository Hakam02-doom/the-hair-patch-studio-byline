// SVG symbols referenced with <use href="#..."> across the pages (from Framer's svg-templates)
const SPRITES = "<svg id=\"svg-1847541642_410\" viewBox=\"6 6 41 37\"><path d=\"m37.89 6.77c-11.28 0.16-31.13 14.71-31.13 27.64 0 5.39 4.32 7.68 8.67 7.68 14.05 0 30.99-16.38 30.99-27.35 0-4.86-3.46-8.04-8.53-7.97zm-20.69 31.71c-3.63 0-6.44-2.09-6.44-5.67 0-9.75 16.03-22.34 25.54-22.34 3.83 0 6.03 2.18 6.03 5.59 0 9.3-14.54 22.42-25.13 22.42z\" fill=\"#FF5A1F\"></path><circle cx=\"26.47\" cy=\"25\" fill=\"#FF5A1F\" r=\"5.803\"></circle></svg><svg id=\"svg-1314575560_377\" viewBox=\"6 6 41 37\"><path d=\"m37.89 6.77c-11.28 0.16-31.13 14.71-31.13 27.64 0 5.39 4.32 7.68 8.67 7.68 14.05 0 30.99-16.38 30.99-27.35 0-4.86-3.46-8.04-8.53-7.97zm-20.69 31.71c-3.63 0-6.44-2.09-6.44-5.67 0-9.75 16.03-22.34 25.54-22.34 3.83 0 6.03 2.18 6.03 5.59 0 9.3-14.54 22.42-25.13 22.42z\" fill=\"#FF5A1F\" fill-opacity=\"0.12\"></path></svg><svg id=\"svg-1247164650_410\" viewBox=\"6 6 41 37\"><path d=\"m37.89 6.77c-11.28 0.16-31.13 14.71-31.13 27.64 0 5.39 4.32 7.68 8.67 7.68 14.05 0 30.99-16.38 30.99-27.35 0-4.86-3.46-8.04-8.53-7.97zm-20.69 31.71c-3.63 0-6.44-2.09-6.44-5.67 0-9.75 16.03-22.34 25.54-22.34 3.83 0 6.03 2.18 6.03 5.59 0 9.3-14.54 22.42-25.13 22.42z\" fill=\"#FFFFFF\"></path><circle cx=\"26.47\" cy=\"25\" fill=\"#FFFFFF\" r=\"5.803\"></circle></svg>"

export default function SvgSprites() {
  return (
    <div id="svg-templates" aria-hidden="true"
      style={{ position: 'absolute', overflow: 'hidden', bottom: 0, left: 0, width: 0, height: 0, zIndex: 0, contain: 'strict' }}
      dangerouslySetInnerHTML={{ __html: SPRITES }} />
  )
}

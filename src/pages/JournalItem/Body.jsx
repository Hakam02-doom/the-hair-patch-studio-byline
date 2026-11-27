import RichText from '@/components/RichText.jsx'

export default function Body({ item }) {
  return (
    <>
      <div className="framer-1k89a8q" data-framer-name="Body">
        <div className="framer-tcsarv" data-framer-name="Container">
          <div className="framer-1voo2za" data-framer-name="Body" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
            <RichText nodes={item.body} classes={{"p": "framer-text framer-styles-preset-1uujgho", "h2": "framer-text framer-styles-preset-1j4lspk", "blockquote": "framer-text framer-styles-preset-hn5t2r", "strong": "framer-text"}} />
          </div>
        </div>
      </div>
    </>
  )
}

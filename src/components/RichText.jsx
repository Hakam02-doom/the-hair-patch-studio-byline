import FLink from './FLink.jsx'

/*
  Renders CMS rich text stored as a node tree:
    [5, "text"]                      text
    [4, tag, attrs, ...children]     element
  Every element gets Framer's "framer-text" class plus the preset class for its tag, so it picks up
  the same typography as the original layout.
*/
function render(node, classes, key) {
  if (!Array.isArray(node)) return null
  if (node[0] === 5) return node[1]
  if (node[0] !== 4) return null
  const [, tag, attrs, ...kids] = node
  const children = kids.map((k, i) => render(k, classes, i))
  const className = classes[tag] || 'framer-text'
  const props = { className }
  if (tag === 'a' && attrs?.href) {
    const href = attrs.href
    if (href.startsWith('/')) return <FLink key={key} to={href} {...props}>{children}</FLink>
    return <a key={key} href={href} target="_blank" rel="noopener" {...props}>{children}</a>
  }
  const Tag = tag
  return <Tag key={key} {...props}>{children}</Tag>
}

export default function RichText({ nodes, classes = {} }) {
  return <>{nodes.map((n, i) => render(n, classes, i))}</>
}

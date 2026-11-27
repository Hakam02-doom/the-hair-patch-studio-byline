import { useCallback, useEffect, useRef } from 'react'

// Behaviour of Framer's "Copy email" code component, whose static markup
// (`<button aria-label="Copy …"><span>email</span><span aria-live>icon Copy</span></button>`)
// appears in several page files. Hover/focus/copied colours are in app.css;
// this handles the click: copy, then show "Copied" + a check icon for 2s.
const COPIED_MS = 2000
const CHECK_PATH = 'M20 6 9 17l-5-5'

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    const field = document.createElement('textarea')
    field.value = text
    document.body.appendChild(field)
    field.select()
    document.execCommand('copy')
    field.remove()
  }
}

// Swaps the button into its copied state and returns a function that restores it.
// Only attributes and text the component renders statically are touched, so React's
// own nodes are left in place.
function showCopied(button, email) {
  const status = button.querySelector(':scope > span[aria-live]')
  const rect = status?.querySelector('svg rect')
  const path = status?.querySelector('svg path')
  const labelNode = [...(status?.childNodes ?? [])].find((n) => n.nodeType === Node.TEXT_NODE)
  const original = {
    ariaLabel: button.getAttribute('aria-label'),
    d: path?.getAttribute('d'),
    label: labelNode?.nodeValue,
  }
  // The "On dark" look renders no label until copied.
  const addedLabel = labelNode ? null : document.createTextNode('Copied')

  button.dataset.copied = ''
  button.setAttribute('aria-label', `${email} copied`)
  rect?.setAttribute('display', 'none')
  path?.setAttribute('d', CHECK_PATH)
  if (labelNode) labelNode.nodeValue = 'Copied'
  else status?.appendChild(addedLabel)

  return () => {
    delete button.dataset.copied
    button.setAttribute('aria-label', original.ariaLabel)
    rect?.removeAttribute('display')
    if (original.d) path?.setAttribute('d', original.d)
    if (labelNode) labelNode.nodeValue = original.label
    addedLabel?.remove()
  }
}

/** Returns an onClick handler for a wrapper element that drives every Copy email button inside it. */
export function useCopyEmailButtons() {
  const active = useRef(new Map()) // button -> { timer, restore }

  useEffect(() => {
    const buttons = active.current
    return () => buttons.forEach(({ timer }) => clearTimeout(timer))
  }, [])

  return useCallback((event) => {
    const button = event.target.closest?.('button[aria-label]')
    if (!button || !button.querySelector(':scope > span[aria-live]')) return
    const current = active.current.get(button)
    if (!current && !button.getAttribute('aria-label').startsWith('Copy ')) return

    const email = button.querySelector(':scope > span')?.textContent.trim()
    if (!email) return
    copyText(email)

    if (current) clearTimeout(current.timer)
    const restore = current?.restore ?? showCopied(button, email)
    const timer = setTimeout(() => {
      restore()
      active.current.delete(button)
    }, COPIED_MS)
    active.current.set(button, { timer, restore })
  }, [])
}

import { useCallback, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { HONEYPOT_FIELDS, openBookingEmail } from './bookingRequest.js'

// Framer's "Submit button" variants, keyed by form state. The colours/opacity for
// each variant live in app.css (keyed on data-framer-name); only the label changes here.
const BUTTON_VARIANTS = {
  pending: { name: 'Sending', label: 'Sending…' },
  success: { name: 'Sent', label: 'Request sent' },
}

// Framer shows "Sending…" while its request is in flight, then "Sent" and navigates to
// the form's redirect page. With no request to wait for, hold each state briefly.
const PENDING_MS = 500
const SUCCESS_MS = 300

const originalLabels = new WeakMap()

function submitButtonParts(form) {
  const button = form.querySelector('button[type="submit"]')
  const label = button?.querySelector('[data-framer-name="Label"] span.framer-text')
  return { button, label }
}

// The forms live in many page files, so their button state is set on the DOM here
// rather than through React state in each file.
function setButtonVariant(form, state) {
  const { button, label } = submitButtonParts(form)
  if (!button) return
  if (!originalLabels.has(button)) {
    originalLabels.set(button, { name: button.dataset.framerName, label: label?.textContent })
  }
  const variant = BUTTON_VARIANTS[state] ?? originalLabels.get(button)
  button.dataset.framerName = variant.name
  if (label && variant.label != null) label.textContent = variant.label
}

/**
 * Returns an onSubmit handler for a wrapper element. It handles every Framer booking
 * form (`form[data-framer-form]`) inside it: the browser has already validated the
 * email (type="email" required), so it opens the visitor's email app with a prefilled
 * request, shows the button's Sending → Sent states and then follows `data-redirect`.
 */
export function useBookingFormSubmit() {
  const navigate = useNavigate()
  const timers = useRef(new Set())

  useEffect(() => {
    const pending = timers.current
    return () => pending.forEach(clearTimeout)
  }, [])

  const later = useCallback((fn, ms) => {
    const id = setTimeout(() => {
      timers.current.delete(id)
      fn()
    }, ms)
    timers.current.add(id)
  }, [])

  return useCallback(
    (event) => {
      const form = event.target
      if (!(form instanceof HTMLFormElement) || !form.hasAttribute('data-framer-form')) return
      event.preventDefault()
      if (form.dataset.state === 'pending' || form.dataset.state === 'success') return

      const email = form.elements.namedItem('email')?.value.trim() ?? ''
      const isBot = HONEYPOT_FIELDS.some((name) => form.elements.namedItem(name)?.value)
      // Open the mail app while the click still counts as a user gesture.
      if (!isBot) openBookingEmail(email)

      form.dataset.state = 'pending'
      setButtonVariant(form, 'pending')
      later(() => {
        form.dataset.state = 'success'
        setButtonVariant(form, 'success')
        const redirect = form.dataset.redirect
        later(() => {
          if (redirect) {
            navigate(redirect)
          } else {
            form.reset()
            delete form.dataset.state
            setButtonVariant(form, 'default')
          }
        }, SUCCESS_MS)
      }, PENDING_MS)
    },
    [later, navigate],
  )
}

// There is no form backend: a booking request opens the visitor's email app with a
// pre-filled message to the studio. Nothing is posted anywhere.
export const STUDIO_EMAIL = 'info@thehairpatchstudio.com'

const SUBJECT = 'Free consultation request'

export function bookingMailtoUrl(visitorEmail) {
  const body = [
    'Hello,',
    '',
    'I would like to book a free consultation at The Hair Patch Studio.',
    '',
    `Please reply to: ${visitorEmail}`,
  ].join('\n')
  const query = `subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(body)}`
  return `mailto:${STUDIO_EMAIL}?${query}`
}

export function openBookingEmail(visitorEmail) {
  window.location.href = bookingMailtoUrl(visitorEmail)
}

// Framer adds these hidden honeypot inputs to every form; a filled one means a bot.
export const HONEYPOT_FIELDS = [
  'website', 'company', 'message', 'subject', 'title', 'description',
  'feedback', 'notes', 'details', 'remarks', 'comments',
]

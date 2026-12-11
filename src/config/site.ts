/**
 * Central site configuration.
 * Update placeholders here — every component reads from this file.
 */

/** Platform / product name placeholder. Replace in one place. */
export const PLATFORM_NAME = '[PLATFORM_NAME]'

/** Brand logo placeholder text shown in the navbar and footer. */
export const BRAND_LOGO = '[BRAND_LOGO]'

/**
 * URL of the deployed costing web application.
 * TODO: replace with the deployed app URL (hosted separately).
 */
export const APP_URL = 'https://app.moleculecosting.workers.dev'

/**
 * Sign-in URL. Defaults to the app URL.
 * TODO: replace with the deployed app sign-in URL if it differs.
 */
export const SIGN_IN_URL = APP_URL

/**
 * When false, "Launch App" / "Sign In" open the Request Early Access modal
 * instead of navigating. Set to true once the application is live.
 */
export const IS_APP_LIVE = true

/** Public contact email shown in the footer. */
export const CONTACT_EMAIL = 'moleculecosting@gmail.com'

/**
 * Formspree form ID (the part after https://formspree.io/f/).
 * Leave empty to show the confirmation state without sending anything.
 */
export const FORMSPREE_FORM_ID: string = 'xaejednj'

/** In-page navigation anchors (shared by Navbar and Footer). */
export const NAV_LINKS = [
  { label: 'The Problem', href: '#problem' },
  { label: 'Solution', href: '#solution' },
  { label: 'Workflow', href: '#workflow' },
  { label: 'Features', href: '#features' },
  { label: 'About', href: '#about' },
] as const

/** Role options for the contact / early access form. */
export const ROLE_OPTIONS = [
  'R&D',
  'Process Engineering',
  'Business Development',
  'Leadership',
] as const

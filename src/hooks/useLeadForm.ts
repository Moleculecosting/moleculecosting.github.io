import { useState, type ChangeEvent, type FormEvent } from 'react'
import { FORMSPREE_FORM_ID, ROLE_OPTIONS } from '../config/site'

export interface LeadFormValues {
  name: string
  email: string
  company: string
  role: string
  message: string
  /** Honeypot field; real users leave it empty. */
  _gotcha: string
}

export type LeadFormErrors = Partial<Record<keyof LeadFormValues, string>>
export type LeadFormStatus = 'idle' | 'submitting' | 'success' | 'error'

const EMPTY: LeadFormValues = { name: '', email: '', company: '', role: '', message: '', _gotcha: '' }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MAX_MESSAGE = 2000

export function validateLead(values: LeadFormValues): LeadFormErrors {
  const errors: LeadFormErrors = {}
  if (!values.name.trim()) errors.name = 'Please enter your name.'
  else if (values.name.trim().length > 120) errors.name = 'Name is too long.'
  if (!values.email.trim()) errors.email = 'Please enter your work email.'
  else if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Please enter a valid email address.'
  if (!values.company.trim()) errors.company = 'Please enter your company.'
  else if (values.company.trim().length > 160) errors.company = 'Company name is too long.'
  if (!(ROLE_OPTIONS as readonly string[]).includes(values.role)) errors.role = 'Please select your role.'
  if (values.message.length > MAX_MESSAGE) errors.message = `Message must be under ${MAX_MESSAGE} characters.`
  return errors
}

/**
 * Shared state + submit logic for the contact section and the access modal.
 * Posts JSON to Formspree when FORMSPREE_FORM_ID is set; otherwise shows the
 * confirmation state locally without sending data anywhere.
 */
export function useLeadForm(source: string) {
  const [values, setValues] = useState<LeadFormValues>(EMPTY)
  const [errors, setErrors] = useState<LeadFormErrors>({})
  const [status, setStatus] = useState<LeadFormStatus>('idle')

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name as keyof LeadFormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status === 'submitting') return

    const nextErrors = validateLead(values)
    setErrors(nextErrors)
    const firstInvalid = Object.keys(nextErrors)[0]
    if (firstInvalid) {
      const el = e.currentTarget.elements.namedItem(firstInvalid)
      if (el instanceof HTMLElement) el.focus()
      return
    }

    // Silently accept bot submissions caught by the honeypot.
    if (values._gotcha) {
      setStatus('success')
      return
    }

    if (!FORMSPREE_FORM_ID) {
      console.warn(
        '[lead form] FORMSPREE_FORM_ID is not configured in src/config/site.ts — submission was not sent.',
      )
      setStatus('success')
      return
    }

    setStatus('submitting')
    try {
      const res = await fetch(`https://formspree.io/f/${encodeURIComponent(FORMSPREE_FORM_ID)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          company: values.company.trim(),
          role: values.role,
          message: values.message.trim(),
          source,
          _subject: `Early access request (${source})`,
        }),
      })
      setStatus(res.ok ? 'success' : 'error')
    } catch {
      setStatus('error')
    }
  }

  const reset = () => {
    setValues(EMPTY)
    setErrors({})
    setStatus('idle')
  }

  return { values, errors, status, onChange, onSubmit, reset }
}

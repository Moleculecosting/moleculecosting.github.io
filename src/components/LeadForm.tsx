import { ChevronDown, CircleCheck, LoaderCircle, TriangleAlert } from 'lucide-react'
import type { ReactNode } from 'react'
import { CONTACT_EMAIL, ROLE_OPTIONS } from '../config/site'
import { useLeadForm, type LeadFormErrors, type LeadFormValues } from '../hooks/useLeadForm'

interface LeadFormProps {
  /** Unique prefix so field ids don't collide when two forms are on the page. */
  idPrefix: string
  /** Identifies where the submission came from (sent with the payload). */
  source: string
  submitLabel?: string
  /** Optional action shown in the success state (e.g. "Close" in the modal). */
  onDone?: () => void
  doneLabel?: string
}

interface FieldProps {
  id: string
  name: keyof LeadFormValues
  label: string
  errors: LeadFormErrors
  optional?: boolean
  className?: string
  children: (props: { id: string; 'aria-invalid': boolean; 'aria-describedby'?: string }) => ReactNode
}

function Field({ id, name, label, errors, optional, className = '', children }: FieldProps) {
  const error = errors[name]
  const errorId = `${id}-error`
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
        {optional ? <span className="ml-1 font-normal text-stone">(optional)</span> : null}
      </label>
      {children({ id, 'aria-invalid': Boolean(error), 'aria-describedby': error ? errorId : undefined })}
      {error ? (
        <p id={errorId} className="mt-1.5 text-xs font-medium text-[#8A3B1F]">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export function LeadForm({ idPrefix, source, submitLabel = 'Submit Request', onDone, doneLabel = 'Close' }: LeadFormProps) {
  const { values, errors, status, onChange, onSubmit, reset } = useLeadForm(source)
  const fid = (n: string) => `${idPrefix}-${n}`
  const invalidClass = (n: keyof LeadFormValues) => (errors[n] ? ' border-[#8A3B1F]' : '')

  if (status === 'success') {
    return (
      <div role="status" aria-live="polite" className="flex flex-col items-center px-2 py-8 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-espresso bg-alabaster text-espresso">
          <CircleCheck className="h-7 w-7" aria-hidden="true" strokeWidth={1.75} />
        </span>
        <h3 className="mt-5 text-2xl font-semibold">Thank you{values.name.trim() ? `, ${values.name.trim()}` : ''}.</h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-body">
          Your request has been received. We will be in touch at{' '}
          <span className="font-medium text-ink">{values.email.trim()}</span> shortly.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {onDone ? (
            <button type="button" className="btn-primary" onClick={onDone}>
              {doneLabel}
            </button>
          ) : null}
          <button type="button" className="btn-secondary" onClick={reset}>
            Submit another request
          </button>
        </div>
      </div>
    )
  }

  const submitting = status === 'submitting'

  return (
    <form noValidate onSubmit={onSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2" aria-busy={submitting}>
      <Field id={fid('name')} name="name" label="Name" errors={errors}>
        {(a) => (
          <input
            {...a}
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={onChange}
            className={`field-input${invalidClass('name')}`}
          />
        )}
      </Field>

      <Field id={fid('email')} name="email" label="Work Email" errors={errors}>
        {(a) => (
          <input
            {...a}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={onChange}
            className={`field-input${invalidClass('email')}`}
          />
        )}
      </Field>

      <Field id={fid('company')} name="company" label="Company" errors={errors}>
        {(a) => (
          <input
            {...a}
            name="company"
            type="text"
            autoComplete="organization"
            required
            value={values.company}
            onChange={onChange}
            className={`field-input${invalidClass('company')}`}
          />
        )}
      </Field>

      <Field id={fid('role')} name="role" label="Role" errors={errors}>
        {(a) => (
          <div className="relative">
            <select
              {...a}
              name="role"
              required
              value={values.role}
              onChange={onChange}
              className={`field-input appearance-none pr-10${invalidClass('role')}${values.role ? '' : ' text-stone'}`}
            >
              <option value="" disabled>
                Select your role
              </option>
              {ROLE_OPTIONS.map((r) => (
                <option key={r} value={r} className="text-ink">
                  {r}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-espresso"
              aria-hidden="true"
            />
          </div>
        )}
      </Field>

      <Field id={fid('message')} name="message" label="Message" optional errors={errors} className="sm:col-span-2">
        {(a) => (
          <textarea
            {...a}
            name="message"
            rows={4}
            maxLength={2000}
            value={values.message}
            onChange={onChange}
            className={`field-input resize-y${invalidClass('message')}`}
          />
        )}
      </Field>

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={fid('gotcha')}>Leave this field empty</label>
        <input id={fid('gotcha')} name="_gotcha" type="text" tabIndex={-1} autoComplete="off" value={values._gotcha} onChange={onChange} />
      </div>

      {status === 'error' ? (
        <div role="alert" className="flex items-start gap-2.5 rounded-[3px] border border-[#8A3B1F]/40 bg-white px-4 py-3 text-sm text-ink sm:col-span-2">
          <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#8A3B1F]" aria-hidden="true" />
          <span>
            Something went wrong sending your request. Please try again, or email us at{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-espresso underline underline-offset-2">
              {CONTACT_EMAIL}
            </a>
            .
          </span>
        </div>
      ) : null}

      <div className="flex flex-col-reverse items-stretch gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-stone">All fields except Message are required.</p>
        <button type="submit" className="btn-primary w-full sm:w-auto" disabled={submitting}>
          {submitting ? (
            <>
              <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            submitLabel
          )}
        </button>
      </div>
    </form>
  )
}

import { useState } from 'react'
import type { ChangeEvent, FormEvent, InputHTMLAttributes } from 'react'

const initialState = {
  name: '',
  email: '',
  company: '',
  budget: '',
  timeline: '',
  message: '',
  botField: '',
}

const budgets = ['< $25K', '$25K – $75K', '$75K – $150K', '$150K+']

type Status = 'idle' | 'loading' | 'success' | 'error'

export const ContactForm = () => {
  const [formData, setFormData] = useState(initialState)
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const nextErrors: Record<string, string> = {}
    if (!formData.name.trim()) nextErrors.name = 'Name is required'
    if (!formData.email.match(/^[^@]+@[^@]+\.[^@]+$/))
      nextErrors.email = 'Use a valid email'
    if (!formData.message.trim()) nextErrors.message = 'Tell us about the project'
    return nextErrors
  }

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (formData.botField) return

    const validation = validate()
    if (Object.keys(validation).length > 0) {
      setErrors(validation)
      return
    }

    setStatus('loading')
    setErrors({})

    const payload = new FormData(event.currentTarget)

    try {
      await fetch('/', {
        method: 'POST',
        body: payload,
      })

      await fetch('/.netlify/functions/contact-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          company: formData.company,
          budget: formData.budget,
          timeline: formData.timeline,
          message: formData.message,
        }),
      })

      setStatus('success')
      setFormData(initialState)
      event.currentTarget.reset()
    } catch (error) {
      console.error(error)
      setStatus('error')
    }
  }

  return (
    <form
      name="contact"
      method="POST"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      className="space-y-6 rounded-3xl border border-brand-gray-100 bg-white p-6 shadow-card"
      onSubmit={handleSubmit}
    >
      <input type="hidden" name="form-name" value="contact" />
      <div className="hidden">
        <label>
          Don’t fill this out if you’re human
          <input name="bot-field" value={formData.botField} onChange={handleChange} />
        </label>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Field
          label="Full name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
          required
        />
        <Field
          label="Work email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          required
        />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Field
          label="Company"
          name="company"
          value={formData.company}
          onChange={handleChange}
        />
        <div>
          <label htmlFor="budget" className="text-sm font-semibold text-brand-dark">
            Budget range
          </label>
          <select
            id="budget"
            name="budget"
            className="mt-2 w-full rounded-2xl border border-brand-gray-200 bg-brand-light/50 px-4 py-3 text-brand-dark"
            value={formData.budget}
            onChange={(event) =>
              setFormData((prev) => ({ ...prev, budget: event.target.value }))
            }
          >
            <option value="">Select a range</option>
            {budgets.map((range) => (
              <option key={range}>{range}</option>
            ))}
          </select>
        </div>
      </div>
      <Field
        label="Timeline"
        name="timeline"
        value={formData.timeline}
        onChange={handleChange}
      />
      <div>
        <label htmlFor="message" className="text-sm font-semibold text-brand-dark">
          Project details
        </label>
        <textarea
          id="message"
          name="message"
          className="mt-2 w-full rounded-2xl border border-brand-gray-200 bg-brand-light/50 px-4 py-3 text-brand-dark"
          rows={5}
          value={formData.message}
          onChange={handleChange}
          aria-invalid={errors.message ? 'true' : undefined}
          required
        />
        {errors.message ? (
          <p className="mt-1 text-sm text-red-500" role="alert">
            {errors.message}
          </p>
        ) : null}
      </div>
      <p className="text-xs text-brand-gray-500">
        To keep spam low, please submit once every five minutes. We reply within two
        business days.
      </p>
      <button
        type="submit"
        className="w-full rounded-full bg-brand-dark px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
        disabled={status === 'loading'}
      >
        {status === 'loading' ? 'Sending…' : 'Send message'}
      </button>
      <div aria-live="polite" className="text-sm">
        {status === 'success' ? (
          <p className="text-brand-accent">Thanks! We’ll follow up shortly.</p>
        ) : null}
        {status === 'error' ? (
          <p className="text-red-500">
            Something went wrong. Email us at hello@rzlab.studio while we look into it.
          </p>
        ) : null}
      </div>
    </form>
  )
}

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  error?: string
}

const Field = ({ label, error, type = 'text', ...props }: FieldProps) => (
  <div>
    <label
      htmlFor={props.id ?? props.name}
      className="text-sm font-semibold text-brand-dark"
    >
      {label}
    </label>
    <input
      {...props}
      id={props.id ?? props.name}
      type={type}
      className="mt-2 w-full rounded-2xl border border-brand-gray-200 bg-brand-light/50 px-4 py-3 text-brand-dark"
      aria-invalid={error ? 'true' : undefined}
    />
    {error ? (
      <p className="mt-1 text-sm text-red-500" role="alert">
        {error}
      </p>
    ) : null}
  </div>
)

import { useEffect, useId, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AlertCircle, CheckCircle2, Mail } from 'lucide-react'
import Button from '../../components/Button/Button'
import { company } from '../../config/company'
import { categories } from '../../data/categories'

const empty = { name: '', email: '', phone: '', company: '', product: '', message: '', website: '' }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^[+()\d\s-]{7,20}$/

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Please enter your full name.'
  if (!v.email.trim()) e.email = 'Please enter your business email.'
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'That email address doesn’t look right. Please check it.'
  if (!v.phone.trim()) e.phone = 'Please enter a phone number so we can reach you.'
  else if (!PHONE_RE.test(v.phone.trim()) || v.phone.replace(/\D/g, '').length < 7) e.phone = 'Please enter a valid phone number.'
  if (!v.message.trim()) e.message = 'Please tell us a little about your requirement.'
  else if (v.message.trim().length < 10) e.message = 'Please add a few more details (at least 10 characters).'
  return e
}

const labels = { name: 'Full name', email: 'Business email', phone: 'Phone number', message: 'Message' }

function buildMailto(v) {
  const subject = `Website enquiry${v.product ? `: ${v.product}` : ''}${v.company ? ` (${v.company})` : ''}`
  const body = [
    `Name: ${v.name}`,
    `Email: ${v.email}`,
    `Phone: ${v.phone}`,
    v.company && `Company: ${v.company}`,
    v.product && `Product / service: ${v.product}`,
    '',
    v.message,
  ].filter((l) => l !== false && l !== undefined).join('\n')
  return `mailto:${company.enquiryEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

function Field({ id, label, required, optional, error, hint, children }) {
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <label htmlFor={id} className="field__label">
        {label}
        {required && <span className="field__req" aria-hidden="true"> *</span>}
        {optional && <span className="field__opt"> (optional)</span>}
      </label>
      {children}
      {hint && !error && <p className="field__hint" id={`${id}-hint`}>{hint}</p>}
      {error && (
        <p className="field__error" id={`${id}-error`}>
          <AlertCircle size={14} strokeWidth={2} aria-hidden="true" /> {error}
        </p>
      )}
    </div>
  )
}

export default function EnquiryForm() {
  const [params] = useSearchParams()
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error | mailto
  const summaryRef = useRef(null)
  const statusRef = useRef(null)
  const uid = useId()
  const fid = (k) => `${uid}-${k}`

  // Prefill the product field from ?product=… (set by "Enquire" links across the site).
  // Done in an effect on purpose: prerendered HTML has no query string, so reading it during
  // the first render would make the hydrated markup differ from the server markup.
  useEffect(() => {
    const product = params.get('product')
    // oxlint-disable-next-line react/set-state-in-effect
    if (product) setValues((v) => ({ ...v, product }))
  }, [params])

  const set = (k) => (e) => {
    const next = { ...values, [k]: e.target.value }
    setValues(next)
    if (touched[k]) setErrors(validate(next))
  }
  const blur = (k) => () => {
    setTouched((t) => ({ ...t, [k]: true }))
    setErrors(validate(values))
  }

  const aria = (k) => ({
    id: fid(k),
    'aria-invalid': errors[k] && touched[k] ? 'true' : undefined,
    'aria-describedby': errors[k] && touched[k] ? `${fid(k)}-error` : undefined,
  })

  async function onSubmit(e) {
    e.preventDefault()
    if (values.website) return // honeypot: silently ignore bots
    const errs = validate(values)
    setErrors(errs)
    setTouched({ name: true, email: true, phone: true, message: true })
    if (Object.keys(errs).length) {
      requestAnimationFrame(() => summaryRef.current?.focus())
      return
    }

    // No backend configured: hand the enquiry to the visitor's email app.
    // We never claim the enquiry was "sent" unless a server confirms it.
    if (!company.enquiryEndpoint) {
      window.location.href = buildMailto(values)
      setStatus('mailto')
      requestAnimationFrame(() => statusRef.current?.focus())
      return
    }

    setStatus('sending')
    try {
      const { website: _honeypot, ...payload } = values
      const res = await fetch(company.enquiryEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setStatus('sent')
      setValues(empty)
      setTouched({})
    } catch {
      setStatus('error')
    }
    requestAnimationFrame(() => statusRef.current?.focus())
  }

  const visibleErrors = Object.keys(errors).filter((k) => touched[k])
  const showSummary = visibleErrors.length > 0 && status !== 'sent'

  if (status === 'sent') {
    return (
      <div className="form-status form-status--ok" ref={statusRef} tabIndex={-1} role="status">
        <CheckCircle2 size={28} strokeWidth={1.5} aria-hidden="true" />
        <div>
          <h3>Thank you. Your enquiry has been received.</h3>
          <p>A member of the Goldline team will be in touch using the details you provided.</p>
          <button type="button" className="text-link form-status__again" onClick={() => setStatus('idle')}>Send another enquiry</button>
        </div>
      </div>
    )
  }

  return (
    <form className="eform" noValidate onSubmit={onSubmit} aria-describedby={`${uid}-req`}>
      {showSummary && (
        <div className="form-summary" ref={summaryRef} tabIndex={-1} role="alert">
          <p><strong>Please correct {visibleErrors.length === 1 ? 'this field' : `these ${visibleErrors.length} fields`}:</strong></p>
          <ul>
            {visibleErrors.map((k) => (
              <li key={k}><a href={`#${fid(k)}`}>{labels[k]}</a></li>
            ))}
          </ul>
        </div>
      )}

      {status === 'mailto' && (
        <div className="form-status form-status--info" ref={statusRef} tabIndex={-1} role="status">
          <Mail size={22} strokeWidth={1.5} aria-hidden="true" />
          <div>
            <h3>Finish sending in your email app</h3>
            <p>
              Your email app should have opened with this enquiry ready to send. Please press send there to complete
              it. If nothing opened, email us directly at{' '}
              <a href={`mailto:${company.enquiryEmail}`} className="text-link">{company.enquiryEmail}</a>.
            </p>
          </div>
        </div>
      )}

      {status === 'error' && (
        <div className="form-status form-status--err" ref={statusRef} tabIndex={-1} role="alert">
          <AlertCircle size={22} strokeWidth={1.5} aria-hidden="true" />
          <div>
            <h3>We couldn’t send your enquiry</h3>
            <p>
              Something went wrong on our side. Please try again, or email{' '}
              <a href={buildMailto(values)} className="text-link">{company.enquiryEmail}</a> directly.
            </p>
          </div>
        </div>
      )}

      <div className="eform__grid">
        <Field id={fid('name')} label="Full name" required error={touched.name && errors.name}>
          <input type="text" name="name" autoComplete="name" value={values.name} onChange={set('name')} onBlur={blur('name')} required {...aria('name')} />
        </Field>
        <Field id={fid('email')} label="Business email" required error={touched.email && errors.email}>
          <input type="email" name="email" autoComplete="email" inputMode="email" value={values.email} onChange={set('email')} onBlur={blur('email')} required {...aria('email')} />
        </Field>
        <Field id={fid('phone')} label="Phone number" required error={touched.phone && errors.phone}>
          <input type="tel" name="phone" autoComplete="tel" inputMode="tel" value={values.phone} onChange={set('phone')} onBlur={blur('phone')} required {...aria('phone')} />
        </Field>
        <Field id={fid('company')} label="Company name" optional>
          <input type="text" name="company" autoComplete="organization" value={values.company} onChange={set('company')} id={fid('company')} />
        </Field>
        <div className="eform__wide">
          <Field id={fid('product')} label="Product or service you’re interested in" optional hint="For example: “HP LaserJet toner, 20 units” or a product category.">
            <input type="text" name="product" list={`${uid}-cats`} value={values.product} onChange={set('product')} id={fid('product')} aria-describedby={`${fid('product')}-hint`} />
            <datalist id={`${uid}-cats`}>
              {categories.map((c) => <option key={c.slug} value={c.name} />)}
            </datalist>
          </Field>
        </div>
        <div className="eform__wide">
          <Field id={fid('message')} label="Message" required error={touched.message && errors.message}>
            <textarea name="message" rows={6} value={values.message} onChange={set('message')} onBlur={blur('message')} required {...aria('message')} />
          </Field>
        </div>
        {/* Honeypot: hidden from people and assistive tech */}
        <div className="eform__hp" aria-hidden="true">
          <label>Website <input type="text" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} /></label>
        </div>
      </div>

      <div className="eform__foot">
        <p className="eform__req" id={`${uid}-req`}><span aria-hidden="true">*</span> Required fields</p>
        <Button type="submit" size="lg" disabled={status === 'sending'} aria-disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send enquiry'}
        </Button>
      </div>
      <p className="eform__privacy">
        We use these details only to respond to your enquiry.
      </p>
    </form>
  )
}

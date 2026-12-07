import { useEffect, useState } from 'react'
import { Phone, ArrowUpRight, CheckCircle2, Send, Info } from 'lucide-react'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { services } from '../data/site'
import { CONTACT, telLink, whatsappLink } from '../utils/whatsapp'

const initialForm = {
  name: '',
  phone: '',
  email: '',
  service: '',
  details: '',
}

const serviceOptions = [...services.map((s) => s.title), 'Something else']

function validate(values) {
  const errors = {}

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.'
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name looks a little short.'
  }

  const digits = values.phone.replace(/[^\d]/g, '')
  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone number.'
  } else if (digits.length < 10 || digits.length > 15) {
    errors.phone = 'Enter a valid phone number (10–15 digits).'
  }

  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }

  if (!values.service) {
    errors.service = 'Please choose a service.'
  }

  return errors
}

export default function Contact() {
  const [values, setValues] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [prepared, setPrepared] = useState(false)
  const [openedFor, setOpenedFor] = useState('')

  useEffect(() => {
    const handler = (event) => {
      const service = event.detail
      if (serviceOptions.includes(service)) {
        setValues((current) => ({ ...current, service }))
      }
    }
    window.addEventListener('ravion:select-service', handler)
    return () => window.removeEventListener('ravion:select-service', handler)
  }, [])

  const update = (field) => (event) => {
    const value = event.target.value
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
    setPrepared(false)
  }

  const buildMessage = (phoneNumber) => {
    const lines = [
      'Hello Ravion Technologies, I would like to discuss a project.',
      '',
      `Name: ${values.name.trim()}`,
      `Phone: ${values.phone.trim()}`,
    ]
    if (values.email.trim()) lines.push(`Email: ${values.email.trim()}`)
    lines.push(`Service: ${values.service}`)
    if (values.details.trim()) {
      lines.push('', 'Project details:', values.details.trim())
    }
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(lines.join('\n'))}`
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      const firstField = Object.keys(nextErrors)[0]
      document.getElementById(`contact-${firstField}`)?.focus()
      return
    }

    const number = CONTACT.phones[0].wa
    setOpenedFor(number)
    setPrepared(true)
    window.open(buildMessage(number), '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container contact__grid">
        <div className="contact__content reveal">
          <span className="eyebrow">Get in touch</span>
          <h2 id="contact-title" className="section-title">
            Let&apos;s Build Something <span className="text-gradient">Great Together.</span>
          </h2>
          <p className="contact__lead">
            Have a project in mind? Let&apos;s discuss how Ravion Technologies can help your
            business move forward.
          </p>

          <div className="contact__methods">
            {CONTACT.phones.map((phone) => (
              <a key={phone.tel} href={telLink(phone.tel)} className="contact-method">
                <span className="contact-method__icon" aria-hidden="true">
                  <Phone />
                </span>
                <span className="contact-method__text">
                  <small>Call us</small>
                  <strong>{phone.display}</strong>
                </span>
                <span className="contact-method__arrow" aria-hidden="true">
                  <ArrowUpRight />
                </span>
              </a>
            ))}
          </div>

          <div className="contact__wa">
            <span className="contact__wa-note">
              <Info aria-hidden="true" />
              Prefer messaging? Start a chat on WhatsApp.
            </span>
            <div className="contact__wa-buttons">
              {CONTACT.phones.map((phone, index) => (
                <a
                  key={phone.wa}
                  href={whatsappLink(phone.wa)}
                  className={`btn-wa ${index === 1 ? 'btn-wa--outline' : ''}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon />
                  WhatsApp {phone.display}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="contact-form reveal">
          <div className="contact-form__head">
            <h3>Tell us about your project</h3>
            <p>Share a few details and we will get back to you.</p>
          </div>

          {prepared && (
            <div className="form-success" role="status">
              <CheckCircle2 aria-hidden="true" />
              <span>
                Your enquiry is ready in WhatsApp with the details filled in. Press send there to
                deliver it to us. If the tab did not open,{' '}
                <a href={buildMessage(openedFor)} target="_blank" rel="noopener noreferrer">
                  open WhatsApp again
                </a>
                .
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className={`form-field ${errors.name ? 'has-error' : ''}`}>
                <label htmlFor="contact-name">
                  Name <span className="req" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  value={values.name}
                  onChange={update('name')}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'error-name' : undefined}
                  required
                />
                {errors.name && (
                  <span className="form-error" id="error-name">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className={`form-field ${errors.phone ? 'has-error' : ''}`}>
                <label htmlFor="contact-phone">
                  Phone <span className="req" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+91 00000 00000"
                  value={values.phone}
                  onChange={update('phone')}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'error-phone' : undefined}
                  required
                />
                {errors.phone && (
                  <span className="form-error" id="error-phone">
                    {errors.phone}
                  </span>
                )}
              </div>
            </div>

            <div className="form-row">
              <div className={`form-field ${errors.email ? 'has-error' : ''}`}>
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={values.email}
                  onChange={update('email')}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                />
                {errors.email && (
                  <span className="form-error" id="error-email">
                    {errors.email}
                  </span>
                )}
              </div>

              <div className={`form-field ${errors.service ? 'has-error' : ''}`}>
                <label htmlFor="contact-service">
                  Service required <span className="req" aria-hidden="true">*</span>
                </label>
                <select
                  id="contact-service"
                  name="service"
                  value={values.service}
                  onChange={update('service')}
                  aria-invalid={Boolean(errors.service)}
                  aria-describedby={errors.service ? 'error-service' : undefined}
                  required
                >
                  <option value="">Select a service</option>
                  {serviceOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <span className="form-error" id="error-service">
                    {errors.service}
                  </span>
                )}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-details">Project details</label>
              <textarea
                id="contact-details"
                name="details"
                rows="4"
                placeholder="Tell us a little about what you have in mind..."
                value={values.details}
                onChange={update('details')}
              />
            </div>

            <button type="submit" className="btn btn--primary btn--full">
              Send Enquiry
              <Send aria-hidden="true" />
            </button>

            <p className="form-note">
              This form opens WhatsApp with your details filled in — nothing is stored or sent to a
              server. You can review and send the message yourself.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}

import { useState } from 'react'
import useReveal from '../hooks/useReveal'
import './Contact.css'

export default function Contact() {
  const [headerRef, headerVisible] = useReveal()
  const [formRef, formVisible] = useReveal()
  const [infoRef, infoVisible] = useReveal()

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    // Simulated send — replace with Formspree or your endpoint
    setSent(true)
    setForm({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSent(false), 4000)
  }

  const info = [
    {
      label: 'Address',
      value: 'Av. Sonora 214-A, Downtown',
      sub: 'Hermosillo, Sonora, Mexico',
    },
    {
      label: 'Hours',
      value: 'Mon – Sat: 10am – 8pm',
      sub: 'Sunday: 11am – 5pm',
    },
    {
      label: 'Phone',
      value: '662 · 214 · 3387',
      sub: 'WhatsApp available',
    },
    {
      label: 'Email',
      value: 'hola@grooveco.mx',
      sub: 'We respond within 24h',
    },
  ]

  return (
    <section id="contact" className="contact">
      <div
        ref={headerRef}
        className={`contact-header ${headerVisible ? 'visible' : ''}`}
      >
        <span className="section-eyebrow">— Contact us</span>
        <h2 className="section-title">
          Visit us or <em>write to us</em>
        </h2>
        <p className="section-sub">
          For inquiries about rarities, collection valuation,
          special orders or just to say hello.
        </p>
      </div>

      <div className="contact-grid">
        {/* Form */}
        <div
          ref={formRef}
          className={`contact-form-wrap ${formVisible ? 'visible' : ''}`}
        >
          {sent ? (
            <div className="form-success">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="32" height="32">
                <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <p>Message sent. We'll get back to you soon.</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className="form-input"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="form-input"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="you@email.com"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="subject">Subject</label>
                <select
                  id="subject"
                  name="subject"
                  className="form-input form-select"
                  value={form.subject}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>Select a topic</option>
                  <option value="rarity">Rarity inquiry</option>
                  <option value="valuation">Collection valuation</option>
                  <option value="order">Special order</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  className="form-input form-textarea"
                  value={form.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell us what you need..."
                  rows={5}
                />
              </div>

              <button type="submit" className="btn-primary form-submit">
                Send message
              </button>
            </form>
          )}
        </div>

        {/* Info */}
        <div
          ref={infoRef}
          className={`contact-info ${infoVisible ? 'visible' : ''}`}
        >
          {info.map((item, i) => (
            <div key={item.label} className="info-item" style={{ transitionDelay: `${i * 80}ms` }}>
              <span className="info-label">{item.label}</span>
              <p className="info-value">{item.value}</p>
              <p className="info-sub">{item.sub}</p>
            </div>
          ))}

          {/* Map placeholder */}
          <div className="map-placeholder">
            <div className="map-inner">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" width="28" height="28">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                <circle cx="12" cy="9" r="2.5"/>
              </svg>
              <span>Av. Sonora 214-A</span>
              <span className="map-sub">View on Google Maps</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

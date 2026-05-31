import { useState } from 'react'
import useReveal from '../hooks/useReveal'
import './Contact.css'

export default function Contact() {
  const [headerRef, headerVisible] = useReveal()
  const [formRef, formVisible] = useReveal()
  const [infoRef, infoVisible] = useReveal()

  const [form, setForm] = useState({ nombre: '', email: '', asunto: '', mensaje: '' })
  const [sent, setSent] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    // Simulated send — replace with Formspree or your endpoint
    setSent(true)
    setForm({ nombre: '', email: '', asunto: '', mensaje: '' })
    setTimeout(() => setSent(false), 4000)
  }

  const info = [
    {
      label: 'Dirección',
      value: 'Av. Sonora 214-A, Centro',
      sub: 'Hermosillo, Sonora, México',
    },
    {
      label: 'Horario',
      value: 'Lun – Sáb: 10am – 8pm',
      sub: 'Domingo: 11am – 5pm',
    },
    {
      label: 'Teléfono',
      value: '662 · 214 · 3387',
      sub: 'WhatsApp disponible',
    },
    {
      label: 'Correo',
      value: 'hola@grooveco.mx',
      sub: 'Respondemos en 24h',
    },
  ]

  return (
    <section id="contacto" className="contact">
      <div
        ref={headerRef}
        className={`contact-header ${headerVisible ? 'visible' : ''}`}
      >
        <span className="section-eyebrow">— Contáctanos</span>
        <h2 className="section-title">
          Visítanos o <em>escríbenos</em>
        </h2>
        <p className="section-sub">
          Para consultas sobre rarezas, valuación de colecciones,
          pedidos especiales o simplemente para saludar.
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
              <p>Mensaje enviado. Te respondemos pronto.</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="nombre">Nombre</label>
                  <input
                    id="nombre"
                    name="nombre"
                    type="text"
                    className="form-input"
                    value={form.nombre}
                    onChange={handleChange}
                    required
                    placeholder="Tu nombre"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Correo</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="form-input"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="tu@correo.com"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="asunto">Asunto</label>
                <select
                  id="asunto"
                  name="asunto"
                  className="form-input form-select"
                  value={form.asunto}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>Selecciona un tema</option>
                  <option value="rareza">Consulta sobre rareza</option>
                  <option value="valuacion">Valuación de colección</option>
                  <option value="pedido">Pedido especial</option>
                  <option value="otro">Otro</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="mensaje">Mensaje</label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  className="form-input form-textarea"
                  value={form.mensaje}
                  onChange={handleChange}
                  required
                  placeholder="Cuéntanos qué necesitas..."
                  rows={5}
                />
              </div>

              <button type="submit" className="btn-primary form-submit">
                Enviar mensaje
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
              <span className="map-sub">Ver en Google Maps</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

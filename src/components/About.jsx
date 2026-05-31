import useReveal from '../hooks/useReveal'
import './About.css'

const team = [
  { name: 'Roberto Salas', role: 'Fundador & Curador', since: '1987' },
  { name: 'Daniela Ruiz', role: 'Especialista en Jazz', since: '2003' },
  { name: 'Marco Fuentes', role: 'Restauración & Valuación', since: '2011' },
]

const milestones = [
  { year: '1987', text: 'Roberto abre la primera tienda en el centro de Hermosillo con 400 títulos.' },
  { year: '1995', text: 'Primer viaje a Nueva York para adquirir colecciones de jazz y soul.' },
  { year: '2008', text: 'Inauguración del local actual. Más de 8,000 títulos en catálogo.' },
  { year: '2024', text: 'Superamos los 12,000 títulos. Tres generaciones de clientes.' },
]

export default function About() {
  const [headerRef, headerVisible] = useReveal()
  const [timelineRef, timelineVisible] = useReveal()
  const [teamRef, teamVisible] = useReveal()

  return (
    <section id="nosotros" className="about">

      <div
        ref={headerRef}
        className={`about-hero ${headerVisible ? 'visible' : ''}`}
      >
        <div className="about-text">
          <span className="section-eyebrow">— La tienda</span>
          <h2 className="about-title">
            38 años escuchando<br />
            <em>más que nadie</em>
          </h2>
          <p className="about-body">
            Groove &amp; Co. nació en 1987 cuando Roberto Salas comenzó a vender
            discos en la cajuela de su coche frente al Mercado Municipal.
            Hoy somos la tienda de vinilos más grande del noroeste de México.
          </p>
          <p className="about-body">
            Cada título que entra a nuestra tienda pasa por inspección visual
            y de audio. No vendemos lo que no pondríamos en nuestro propio tocadiscos.
          </p>
          <div className="about-numbers">
            <div className="about-num">
              <span className="num-val">38</span>
              <span className="num-label">Años en el mercado</span>
            </div>
            <div className="about-num">
              <span className="num-val">12k+</span>
              <span className="num-label">Títulos en catálogo</span>
            </div>
            <div className="about-num">
              <span className="num-val">500+</span>
              <span className="num-label">Colecciones compradas</span>
            </div>
          </div>
        </div>

        {/* Decorative column */}
        <div className="about-deco">
          <div className="deco-tape" />
          <div className="deco-block">
            <div className="deco-record">
              <div className="deco-grooves" />
              <div className="deco-center-label">
                <span>G&amp;Co.</span>
              </div>
            </div>
          </div>
          <blockquote className="deco-quote">
            "Un disco no es solo música.<br />
            Es una tarde, un aroma, una persona."
            <cite>— Roberto Salas, fundador</cite>
          </blockquote>
        </div>
      </div>

      {/* Timeline */}
      <div
        ref={timelineRef}
        className={`timeline ${timelineVisible ? 'visible' : ''}`}
      >
        <h3 className="timeline-title">Nuestra historia</h3>
        <div className="timeline-track">
          {milestones.map((m, i) => (
            <div key={m.year} className="timeline-item" style={{ transitionDelay: `${i * 100}ms` }}>
              <div className="timeline-dot" />
              <span className="timeline-year">{m.year}</span>
              <p className="timeline-text">{m.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Team */}
      <div
        ref={teamRef}
        className={`team ${teamVisible ? 'visible' : ''}`}
      >
        <h3 className="team-title">El equipo</h3>
        <div className="team-grid">
          {team.map((p, i) => (
            <div key={p.name} className="team-card" style={{ transitionDelay: `${i * 100}ms` }}>
              <div className="team-avatar">
                <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" width="40" height="40">
                  <circle cx="30" cy="22" r="10" stroke="currentColor" strokeWidth="1"/>
                  <path d="M10 52c0-11 9-18 20-18s20 7 20 18" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
                </svg>
              </div>
              <div className="team-info">
                <h4 className="team-name">{p.name}</h4>
                <p className="team-role">{p.role}</p>
                <span className="team-since">Desde {p.since}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import useReveal from '../hooks/useReveal'
import './About.css'

const team = [
  { name: 'Roberto Salas', role: 'Founder & Curator', since: '1987' },
  { name: 'Daniela Ruiz', role: 'Jazz Specialist', since: '2003' },
  { name: 'Marco Fuentes', role: 'Restoration & Valuation', since: '2011' },
]

const milestones = [
  { year: '1987', text: 'Roberto opens the first store downtown Hermosillo with 400 titles.' },
  { year: '1995', text: 'First trip to New York to acquire jazz and soul collections.' },
  { year: '2008', text: 'Opening of the current store. Over 8,000 titles in catalog.' },
  { year: '2024', text: 'We surpass 12,000 titles. Three generations of customers.' },
]

export default function About() {
  const [headerRef, headerVisible] = useReveal()
  const [timelineRef, timelineVisible] = useReveal()
  const [teamRef, teamVisible] = useReveal()

  return (
    <section id="about" className="about">

      <div
        ref={headerRef}
        className={`about-hero ${headerVisible ? 'visible' : ''}`}
      >
        <div className="about-text">
          <span className="section-eyebrow">— The store</span>
          <h2 className="about-title">
            38 years of listening<br />
            <em>more than anyone</em>
          </h2>
          <p className="about-body">
            Groove &amp; Co. was born in 1987 when Roberto Salas began selling
            records from his car trunk in front of the Municipal Market.
            Today we are the largest vinyl store in northwest Mexico.
          </p>
          <p className="about-body">
            Every title that enters our store goes through visual
            and audio inspection. We don't sell what we wouldn't put on our own turntable.
          </p>
          <div className="about-numbers">
            <div className="about-num">
              <span className="num-val">38</span>
              <span className="num-label">Years in business</span>
            </div>
            <div className="about-num">
              <span className="num-val">12k+</span>
              <span className="num-label">Titles in catalog</span>
            </div>
            <div className="about-num">
              <span className="num-val">500+</span>
              <span className="num-label">Collections purchased</span>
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
            "A record is not just music.<br />
            It's an afternoon, a scent, a person."
            <cite>— Roberto Salas, founder</cite>
          </blockquote>
        </div>
      </div>

      {/* Timeline */}
      <div
        ref={timelineRef}
        className={`timeline ${timelineVisible ? 'visible' : ''}`}
      >
        <h3 className="timeline-title">Our story</h3>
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
        <h3 className="team-title">The team</h3>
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
                <span className="team-since">Since {p.since}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

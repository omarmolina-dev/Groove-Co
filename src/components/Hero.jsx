import './Hero.css'

export default function Hero() {
  return (
    <section id="hero" className="hero">

      {/* Stain texture circles */}
      <div className="hero-stain hero-stain--1" />
      <div className="hero-stain hero-stain--2" />

      <div className="hero-left">
        <p className="hero-eyebrow">
          <span className="eyebrow-line" />
          Hermosillo, Sonora · Est. 1987
        </p>

        <h1 className="hero-title">
          El sonido<br />
          <em>nunca</em><br />
          <span className="title-outline">muere.</span>
        </h1>

        <p className="hero-body">
          Más de 12,000 títulos en vinilo. Jazz, soul, rock, cumbia y todo
          lo que tu tocadiscos merece. Nuevos y de colección.
        </p>

        <div className="hero-actions">
          <a href="#catálogo" className="btn-primary">
            Ver catálogo
          </a>
          <a href="#géneros" className="btn-ghost">
            Por géneros
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
              <path d="M4 10h12M10 4l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <span className="stat-num">12k+</span>
            <span className="stat-label">Títulos</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-num">38</span>
            <span className="stat-label">Años</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-num">200+</span>
            <span className="stat-label">Géneros</span>
          </div>
        </div>
      </div>

      <div className="hero-right">
        {/* Vinyl record */}
        <div className="vinyl-wrap">
          <div className="vinyl-sleeve" />
          <div className="vinyl-disc">
            {/* Grooves */}
            {[60, 80, 100, 120, 140, 160, 180].map(r => (
              <circle key={r} className="groove-ring" cx="200" cy="200" r={r} />
            ))}
            <div className="vinyl-label">
              <span className="label-title">Groove &amp; Co.</span>
              <span className="label-sub">Vol. I — Colección</span>
              <div className="label-hole" />
            </div>
          </div>
          <div className="tonearm" />
        </div>

        {/* Floating tag */}
        <div className="hero-tag-float">
          <span className="tag-price">$250</span>
          <span className="tag-label">Envío gratis</span>
          <span className="tag-sub">en pedidos +$1,500</span>
        </div>
      </div>

      <div className="hero-scroll-hint">
        <div className="scroll-track">
          <div className="scroll-thumb" />
        </div>
        <span>Scroll</span>
      </div>
    </section>
  )
}

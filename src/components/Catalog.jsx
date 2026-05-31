import useReveal from '../hooks/useReveal'
import './Catalog.css'

const records = [
  {
    id: 1,
    artist: 'Miles Davis',
    title: 'Kind of Blue',
    genre: 'Jazz',
    year: '1959',
    price: '$1,200',
    condition: 'VG+',
    color: '#2A3A2E',
  },
  {
    id: 2,
    artist: 'Chavela Vargas',
    title: 'Noche de Bodas',
    genre: 'Ranchera',
    year: '1961',
    price: '$850',
    condition: 'VG',
    color: '#3A2A20',
  },
  {
    id: 3,
    artist: 'Led Zeppelin',
    title: 'IV',
    genre: 'Rock',
    year: '1971',
    price: '$1,500',
    condition: 'NM',
    color: '#1C2A3A',
  },
  {
    id: 4,
    artist: 'Celia Cruz',
    title: 'La Incomparable',
    genre: 'Salsa',
    year: '1974',
    price: '$680',
    condition: 'VG+',
    color: '#3A2E1A',
  },
  {
    id: 5,
    artist: 'Pink Floyd',
    title: 'The Dark Side of the Moon',
    genre: 'Rock',
    year: '1973',
    price: '$2,200',
    condition: 'NM',
    color: '#1A1A2E',
  },
  {
    id: 6,
    artist: 'Agustín Lara',
    title: 'Colección de Oro',
    genre: 'Bolero',
    year: '1968',
    price: '$520',
    condition: 'G+',
    color: '#2E1A1A',
  },
]

const conditionColor = {
  'NM':  '#2A6A2A',
  'VG+': '#4A6A2A',
  'VG':  '#6A5A1A',
  'G+':  '#6A3A1A',
}

function RecordCard({ record, delay }) {
  const [ref, visible] = useReveal()

  return (
    <article
      ref={ref}
      className={`record-card ${visible ? 'visible' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Disc visual */}
      <div className="card-disc-wrap">
        <div className="card-sleeve" style={{ background: `linear-gradient(135deg, ${record.color}CC, ${record.color})` }}>
          <span className="sleeve-artist">{record.artist}</span>
          <span className="sleeve-title">{record.title}</span>
        </div>
        <div className="card-disc">
          <div className="card-disc-label">
            <span>{record.genre}</span>
            <span>{record.year}</span>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="card-info">
        <div className="card-meta">
          <span
            className="card-condition"
            style={{ color: conditionColor[record.condition] || '#6A5A1A' }}
          >
            {record.condition}
          </span>
          <span className="card-genre">{record.genre}</span>
          <span className="card-year">{record.year}</span>
        </div>

        <h3 className="card-title">{record.title}</h3>
        <p className="card-artist">{record.artist}</p>

        <div className="card-footer">
          <span className="card-price">{record.price}</span>
          <button className="card-btn">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
              <circle cx="10" cy="10" r="8"/>
              <line x1="10" y1="6" x2="10" y2="14"/>
              <line x1="6" y1="10" x2="14" y2="10"/>
            </svg>
            Apartar
          </button>
        </div>
      </div>
    </article>
  )
}

export default function Catalog() {
  const [headerRef, headerVisible] = useReveal()

  return (
    <section id="catálogo" className="catalog">
      <div
        ref={headerRef}
        className={`catalog-header ${headerVisible ? 'visible' : ''}`}
      >
        <span className="section-eyebrow">— Colección destacada</span>
        <h2 className="section-title">
          Joyas del <em>catálogo</em>
        </h2>
        <p className="section-sub">
          Selección curada de títulos únicos. Todos verificados, limpios y listos para sonar.
        </p>
      </div>

      <div className="catalog-grid">
        {records.map((r, i) => (
          <RecordCard key={r.id} record={r} delay={i * 80} />
        ))}
      </div>

      <div className="catalog-cta">
        <a href="#" className="btn-primary">Ver los 12,000+ títulos</a>
      </div>
    </section>
  )
}

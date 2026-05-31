import useReveal from '../hooks/useReveal'
import './Genres.css'

const genres = [
  {
    id: 1,
    name: 'Jazz',
    count: '2,400+',
    desc: 'Miles, Coltrane, Monk. El sonido que definió el siglo.',
    decades: ['40s', '50s', '60s', '70s'],
  },
  {
    id: 2,
    name: 'Rock',
    count: '3,100+',
    desc: 'Clásicos británicos, rock americano y todo lo que vino después.',
    decades: ['60s', '70s', '80s', '90s'],
  },
  {
    id: 3,
    name: 'Bolero',
    count: '1,200+',
    desc: 'Lara, Trio Los Panchos, Vargas. El alma de México en surco.',
    decades: ['40s', '50s', '60s', '70s'],
  },
  {
    id: 4,
    name: 'Soul & Funk',
    count: '980+',
    desc: 'Otis, James Brown, Aretha. Música que se siente en los huesos.',
    decades: ['60s', '70s', '80s'],
  },
  {
    id: 5,
    name: 'Salsa',
    count: '760+',
    desc: 'Fania, Celia, Rubén Blades. El Caribe en 33 RPM.',
    decades: ['70s', '80s', '90s'],
  },
  {
    id: 6,
    name: 'Clásica',
    count: '640+',
    desc: 'Interpretaciones históricas de las grandes casas discográficas.',
    decades: ['50s', '60s', '70s', '80s'],
  },
  {
    id: 7,
    name: 'Cumbia',
    count: '520+',
    desc: 'Sonora Santanera, Carlos Vives. Ritmo que cruza fronteras.',
    decades: ['60s', '70s', '80s'],
  },
  {
    id: 8,
    name: 'Experimental',
    count: '310+',
    desc: 'Krautrock, ambient, avant-garde. Para oídos curiosos.',
    decades: ['70s', '80s', '90s'],
  },
]

function GenreRow({ genre, index }) {
  const [ref, visible] = useReveal()

  return (
    <div
      ref={ref}
      className={`genre-row ${visible ? 'visible' : ''}`}
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <div className="genre-index">
        {String(index + 1).padStart(2, '0')}
      </div>

      <div className="genre-name-wrap">
        <h3 className="genre-name">{genre.name}</h3>
        <div className="genre-decades">
          {genre.decades.map(d => (
            <span key={d} className="decade-tag">{d}</span>
          ))}
        </div>
      </div>

      <p className="genre-desc">{genre.desc}</p>

      <div className="genre-right">
        <span className="genre-count">{genre.count}</span>
        <span className="genre-count-label">títulos</span>
        <svg className="genre-arrow" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.2" width="18" height="18">
          <path d="M4 10h12M10 4l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  )
}

export default function Genres() {
  const [headerRef, headerVisible] = useReveal()

  return (
    <section id="géneros" className="genres">
      <div
        ref={headerRef}
        className={`genres-header ${headerVisible ? 'visible' : ''}`}
      >
        <span className="section-eyebrow">— Por género</span>
        <h2 className="section-title">
          Todo lo que <em>suena</em>
        </h2>
      </div>

      <div className="genres-list">
        {genres.map((g, i) => (
          <GenreRow key={g.id} genre={g} index={i} />
        ))}
      </div>
    </section>
  )
}

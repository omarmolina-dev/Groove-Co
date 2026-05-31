import useReveal from '../hooks/useReveal'
import './Rarities.css'

const rarities = [
  {
    id: 1,
    artist: 'The Beatles',
    title: 'Please Please Me',
    label: 'Parlophone · UK Press',
    year: '1963',
    price: '$8,500',
    note: 'First UK pressing. Original cover in good condition.',
  },
  {
    id: 2,
    artist: 'Jimi Hendrix',
    title: 'Are You Experienced',
    label: 'Track Records · UK',
    year: '1967',
    price: '$5,200',
    note: 'UK pressing with original psychedelic cover. NM.',
  },
  {
    id: 3,
    artist: 'Toña La Negra',
    title: 'Canciones de Amor',
    label: 'RCA Víctor · México',
    year: '1952',
    price: '$3,800',
    note: 'Extremely rare. 78 RPM record in pristine condition.',
  },
]

function RarityCard({ item, index }) {
  const [ref, visible] = useReveal()

  return (
    <div
      ref={ref}
      className={`rarity-card ${visible ? 'visible' : ''}`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <div className="rarity-top">
        {/* Mini vinyl */}
        <div className="rarity-disc">
          <div className="rarity-disc-inner">
            <span className="rarity-disc-label">{item.label.split('·')[0].trim()}</span>
          </div>
        </div>

        <div className="rarity-badge">Rarity</div>
      </div>

      <div className="rarity-info">
        <p className="rarity-label-text">{item.label}</p>
        <h3 className="rarity-title">{item.title}</h3>
        <p className="rarity-artist">{item.artist}</p>
        <p className="rarity-note">{item.note}</p>
      </div>

      <div className="rarity-footer">
        <div>
          <span className="rarity-year">{item.year}</span>
        </div>
        <div className="rarity-price-wrap">
          <span className="rarity-price">{item.price}</span>
          <button className="rarity-btn">Inquire</button>
        </div>
      </div>
    </div>
  )
}

export default function Rarities() {
  const [headerRef, headerVisible] = useReveal()
  const [bannerRef, bannerVisible] = useReveal()

  return (
    <section id="rarities" className="rarities">
      <div
        ref={headerRef}
        className={`rarities-header ${headerVisible ? 'visible' : ''}`}
      >
        <span className="section-eyebrow">— Private collection</span>
        <h2 className="section-title">
          <em>Rarities</em> &amp; first pressings
        </h2>
        <p className="section-sub">
          Unique pieces verified by experts. Every record with its provenance history.
        </p>
      </div>

      <div className="rarities-grid">
        {rarities.map((r, i) => (
          <RarityCard key={r.id} item={r} index={i} />
        ))}
      </div>

      {/* Banner */}
      <div
        ref={bannerRef}
        className={`rarities-banner ${bannerVisible ? 'visible' : ''}`}
      >
        <div className="banner-left">
          <p className="banner-eyebrow">Do you have vinyls you no longer use?</p>
          <h3 className="banner-title">We buy your collection</h3>
          <p className="banner-body">
            Free valuation with no commitment. Over 38 years buying
            collections in Hermosillo and throughout northwest Mexico.
          </p>
        </div>
        <div className="banner-right">
          <div className="banner-divider" />
          <div className="banner-stat">
            <span className="banner-num">+500</span>
            <span className="banner-label">Collections purchased</span>
          </div>
          <a href="#contact" className="btn-primary">Get my collection valued</a>
        </div>
      </div>
    </section>
  )
}

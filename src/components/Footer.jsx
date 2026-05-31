import './Footer.css'

export default function Footer() {
  const links = {
    'Tienda': ['Catálogo', 'Géneros', 'Rarezas', 'Novedades'],
    'Servicios': ['Valuación', 'Compra de colecciones', 'Limpieza de discos', 'Pedidos especiales'],
    'Legal': ['Aviso de privacidad', 'Términos de servicio', 'Política de envíos'],
  }

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <a href="#hero" className="footer-logo">
            <span className="logo-g">G</span>roove <span className="logo-amp">&amp;</span> Co.
          </a>
          <p className="footer-tagline">
            El sonido que no muere.<br />
            Hermosillo, Sonora · Est. 1987.
          </p>
          <div className="footer-social">
            <a href="#" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" width="18" height="18">
                <rect x="2" y="2" width="20" height="20" rx="5"/>
                <circle cx="12" cy="12" r="5"/>
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
              </svg>
            </a>
            <a href="#" aria-label="Facebook">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" width="18" height="18">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
              </svg>
            </a>
            <a href="#" aria-label="Spotify">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" width="18" height="18">
                <circle cx="12" cy="12" r="10"/>
                <path d="M8 14.5c2.5-1 5.5-1 8 0M7 11c3-1.2 7-1.2 10 0M8.5 7.5c2.5-.8 5.5-.8 8 0" strokeLinecap="round"/>
              </svg>
            </a>
          </div>
        </div>

        {Object.entries(links).map(([section, items]) => (
          <div key={section} className="footer-col">
            <h4 className="footer-col-title">{section}</h4>
            <ul>
              {items.map(item => (
                <li key={item}><a href="#">{item}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="footer-bottom">
        <p className="footer-copy">
          © 2025 Groove &amp; Co. · Todos los derechos reservados
        </p>
        <p className="footer-made">
          Hecho en Hermosillo, Sonora
        </p>
      </div>
    </footer>
  )
}

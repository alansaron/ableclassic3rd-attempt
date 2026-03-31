import { company, navItems } from '../data/siteContent'

export function Footer({ navigate }) {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand">
            <img src="/abel-logo.png" alt="Abel Software logo" className="brand-mark" />
            <div>
              <strong>Abel Software</strong>
              <p>Modern software systems backed by a 17+ year legacy.</p>
            </div>
          </div>
        </div>

        <div>
          <h3>Quick Links</h3>
          <div className="footer-links">
            {navItems.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(event) => {
                  event.preventDefault()
                  navigate(item.path)
                }}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3>Contact</h3>
          <div className="footer-contact">
            <a href={`mailto:${company.email}`}>{company.email}</a>
            {company.phones.map((phone) => (
              <a key={phone} href={`tel:${phone.replace(/\s+/g, '')}`}>
                {phone}
              </a>
            ))}
            <p>{company.addressLines.join(', ')}</p>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-row">
          <span>© {new Date().getFullYear()} Abel Software. All rights reserved.</span>
          <span>Built for credibility, performance, and modern growth.</span>
        </div>
      </div>
    </footer>
  )
}

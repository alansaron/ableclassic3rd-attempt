import { company, trustStats } from '../data/siteContent'

export function HeroSection({ navigate }) {
  return (
    <section className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy reveal is-visible">
          <span className="hero-kicker">Classic corporate trust. Modern product thinking.</span>
          <h1>17+ Years of Trusted Software Excellence</h1>
          <p>
            Empowering businesses with automation, efficiency, and growth through
            dependable finance, billing, and operations software.
          </p>
          <div className="hero-actions">
            <a
              href="/contact"
              className="button button-primary"
              onClick={(event) => {
                event.preventDefault()
                navigate('/contact')
              }}
            >
              Book a Demo
            </a>
            <a
              href="/products"
              className="button button-secondary"
              onClick={(event) => {
                event.preventDefault()
                navigate('/products')
              }}
            >
              Explore Products
            </a>
          </div>
          <div className="hero-stats">
            {trustStats.map((item) => (
              <div key={item.label} className="stat-card">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual reveal is-visible">
          <div className="hero-panel">
            <div className="hero-panel-top">
              <img src="/abel-logo.png" alt="Abel Software mark" className="hero-logo" />
              <div>
                <span className="panel-label">Abel Software</span>
                <h2>Trusted systems for finance-focused organizations</h2>
              </div>
            </div>

            <div className="feature-stack">
              <article className="feature-chip">
                <span>Automation</span>
                <strong>Reduce repetitive manual work with process-driven software.</strong>
              </article>
              <article className="feature-chip">
                <span>Control</span>
                <strong>Keep branches, products, collections, and reports aligned.</strong>
              </article>
              <article className="feature-chip">
                <span>Legacy</span>
                <strong>{company.legacy} years of implementation experience and support.</strong>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import { PageSection } from '../components/PageSection'

export function ProductDetailPage({ product, navigate }) {
  return (
    <div className="container page-shell">
      <PageSection
        eyebrow={product.eyebrow}
        title={product.name}
        description={product.hero}
        actions={
          <div className="inline-actions">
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
              Back to Products
            </a>
          </div>
        }
      >
        <div className="feature-band">
          {product.highlights.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </PageSection>

      <PageSection
        eyebrow="Detailed Modules"
        title={`Inside ${product.name}`}
        description="Each module below is organized to support faster work, stronger data visibility, and confident decision-making."
      >
        <div className="card-grid">
          {product.modules.map((module) => (
            <article key={module.title} className="info-card module-card">
              <h3>{module.title}</h3>
              <p>{module.description}</p>
            </article>
          ))}
        </div>
      </PageSection>
    </div>
  )
}

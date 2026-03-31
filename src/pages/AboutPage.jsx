import { PageSection } from '../components/PageSection'
import { company, trustStats } from '../data/siteContent'

export function AboutPage() {
  return (
    <div className="container page-shell">
      <PageSection
        eyebrow="About Us"
        title="A legacy software company built on dependable delivery"
        description={company.about}
      >
        <div className="about-grid">
          <article className="info-card">
            <span className="card-eyebrow">Vision</span>
            <h3>To be a global leader in innovative software solutions...</h3>
            <p>{company.vision}</p>
          </article>
          <article className="info-card">
            <span className="card-eyebrow">Mission</span>
            <h3>To deliver cutting-edge, reliable, and scalable software solutions...</h3>
            <p>{company.mission}</p>
          </article>
        </div>
      </PageSection>

      <PageSection
        eyebrow="Our Legacy"
        title="Seventeen-plus years of business software experience"
        description="Abel Software combines classic service values with modern interface design, process automation, and a strong implementation mindset."
      >
        <div className="stat-grid">
          {trustStats.map((item) => (
            <article key={item.label} className="info-card stat-tile">
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </article>
          ))}
        </div>
      </PageSection>
    </div>
  )
}

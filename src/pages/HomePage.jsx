import { ClientLogosGrid } from '../components/ClientLogosGrid'
import { HeroSection } from '../components/HeroSection'
import { PageSection } from '../components/PageSection'
import { ProductCard } from '../components/ProductCard'
import { TestimonialCard } from '../components/TestimonialCard'
import {
  clients,
  company,
  products,
  testimonials,
  whyChooseUs,
} from '../data/siteContent'

export function HomePage({ navigate }) {
  return (
    <>
      <HeroSection navigate={navigate} />

      <div className="container page-stack">
        <PageSection
          eyebrow="About Abel"
          title="Software expertise shaped by consistency, trust, and real-world operations"
          description={company.about}
          actions={
            <a
              href="/about"
              className="text-link"
              onClick={(event) => {
                event.preventDefault()
                navigate('/about')
              }}
            >
              Learn more about our story
            </a>
          }
        >
          <div className="split-card">
            <div>
              <h3>Why our legacy matters</h3>
              <p>
                Clients rely on Abel Software for systems that stay practical, stable,
                and aligned with day-to-day business execution.
              </p>
            </div>
            <div className="pill-row">
              <span>Finance</span>
              <span>Deposits</span>
              <span>Billing</span>
              <span>Collections</span>
              <span>Reports</span>
            </div>
          </div>
        </PageSection>

        <PageSection
          eyebrow="Products"
          title="Focused product suite for specialized business workflows"
          description="Explore the software solutions that help our clients automate, monitor, and grow with confidence."
        >
          <div className="card-grid">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} navigate={navigate} />
            ))}
          </div>
        </PageSection>

        <PageSection
          eyebrow="Why Choose Us"
          title="A corporate-grade software partner with strong execution discipline"
          description="Every product decision balances usability, business clarity, and long-term dependability."
        >
          <div className="card-grid compact">
            {whyChooseUs.map((item) => (
              <article key={item.title} className="info-card">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </PageSection>

        <PageSection
          eyebrow="Clients"
          title="Trusted by organizations that value structure and credibility"
          description="Our client relationships reflect steady delivery, operational understanding, and practical support."
        >
          <ClientLogosGrid clients={clients} />
        </PageSection>

        <PageSection
          eyebrow="Testimonials"
          title="What clients say about working with Abel Software"
          description="These voices reflect the confidence, support, and day-to-day operational value clients expect from us."
        >
          <div className="card-grid">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.name} testimonial={testimonial} />
            ))}
          </div>
        </PageSection>

        <PageSection
          eyebrow="Contact"
          title="Ready to modernize your operations with a trusted software partner?"
          description="Connect with Abel Software to discuss your workflows, schedule a demo, or identify the right product fit."
          className="cta-banner"
          actions={
            <a
              href="/contact"
              className="button button-primary"
              onClick={(event) => {
                event.preventDefault()
                navigate('/contact')
              }}
            >
              Start the conversation
            </a>
          }
        />
      </div>
    </>
  )
}

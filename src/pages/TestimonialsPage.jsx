import { PageSection } from '../components/PageSection'
import { TestimonialCard } from '../components/TestimonialCard'
import { testimonials } from '../data/siteContent'

export function TestimonialsPage() {
  return (
    <div className="container page-shell">
      <PageSection
        eyebrow="Testimonials"
        title="Client feedback that reinforces our reputation"
        description="Abel Software is trusted for consistent delivery, practical automation, and responsive support."
      >
        <div className="card-grid">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} />
          ))}
        </div>
      </PageSection>
    </div>
  )
}

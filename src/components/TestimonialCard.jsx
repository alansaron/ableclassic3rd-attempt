export function TestimonialCard({ testimonial }) {
  return (
    <article className="info-card testimonial-card">
      <p className="quote">“{testimonial.quote}”</p>
      <div className="testimonial-author">
        <strong>{testimonial.name}</strong>
        <span>{testimonial.role}</span>
      </div>
    </article>
  )
}

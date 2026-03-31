import { useReveal } from '../hooks/useReveal'

export function PageSection({
  id,
  eyebrow,
  title,
  description,
  actions,
  className = '',
  children,
}) {
  const { ref, isVisible } = useReveal()
  const sectionClass = `section-shell reveal ${isVisible ? 'is-visible' : ''} ${className}`.trim()

  return (
    <section id={id} ref={ref} className={sectionClass}>
      {(eyebrow || title || description || actions) && (
        <div className="section-heading">
          {eyebrow ? <span className="section-eyebrow">{eyebrow}</span> : null}
          {title ? <h2>{title}</h2> : null}
          {description ? <p>{description}</p> : null}
          {actions ? <div className="section-actions">{actions}</div> : null}
        </div>
      )}
      {children}
    </section>
  )
}

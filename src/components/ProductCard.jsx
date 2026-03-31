export function ProductCard({ product, navigate }) {
  return (
    <article className="info-card product-card">
      <span className="card-eyebrow">{product.eyebrow}</span>
      <h3>{product.name}</h3>
      <p>{product.summary}</p>
      <ul className="feature-list">
        {product.highlights.slice(0, 3).map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <a
        href={`/products/${product.slug}`}
        className="text-link"
        onClick={(event) => {
          event.preventDefault()
          navigate(`/products/${product.slug}`)
        }}
      >
        View product details
      </a>
    </article>
  )
}

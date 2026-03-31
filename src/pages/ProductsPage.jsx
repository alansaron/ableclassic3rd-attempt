import { PageSection } from '../components/PageSection'
import { ProductCard } from '../components/ProductCard'
import { products } from '../data/siteContent'

export function ProductsPage({ navigate }) {
  return (
    <div className="container page-shell">
      <PageSection
        eyebrow="Our Products"
        title="Purpose-built software for finance, billing, and collection-heavy operations"
        description="Each product is designed to reduce friction, improve reporting, and create stronger operational discipline."
      >
        <div className="card-grid">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} navigate={navigate} />
          ))}
        </div>
      </PageSection>
    </div>
  )
}

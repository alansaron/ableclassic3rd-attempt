import { useEffect, useState } from 'react'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { getProductBySlug, seoByPath } from './data/siteContent'
import { useRoute } from './hooks/useRoute'
import { AboutPage } from './pages/AboutPage'
import { ClientsPage } from './pages/ClientsPage'
import { ContactPage } from './pages/ContactPage'
import { HomePage } from './pages/HomePage'
import { ProductDetailPage } from './pages/ProductDetailPage'
import { ProductsPage } from './pages/ProductsPage'
import { TestimonialsPage } from './pages/TestimonialsPage'

function NotFoundPage({ navigate }) {
  return (
    <div className="container page-shell">
      <section className="section-shell reveal is-visible">
        <div className="section-heading">
          <span className="section-eyebrow">Page Not Found</span>
          <h1>We could not find that page.</h1>
          <p>The link may have changed. You can head back to the home page or explore our products.</p>
          <div className="inline-actions">
            <a
              href="/"
              className="button button-primary"
              onClick={(event) => {
                event.preventDefault()
                navigate('/')
              }}
            >
              Go Home
            </a>
            <a
              href="/products"
              className="button button-secondary"
              onClick={(event) => {
                event.preventDefault()
                navigate('/products')
              }}
            >
              View Products
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

function resolvePage(path, navigate) {
  if (path === '/') return <HomePage navigate={navigate} />
  if (path === '/about') return <AboutPage />
  if (path === '/products') return <ProductsPage navigate={navigate} />
  if (path === '/clients') return <ClientsPage />
  if (path === '/testimonials') return <TestimonialsPage />
  if (path === '/contact') return <ContactPage />

  if (path.startsWith('/products/')) {
    const slug = path.replace('/products/', '')
    const product = getProductBySlug(slug)
    if (product) {
      return <ProductDetailPage product={product} navigate={navigate} />
    }
  }

  return <NotFoundPage navigate={navigate} />
}

function getSeo(path) {
  if (seoByPath[path]) return seoByPath[path]

  if (path.startsWith('/products/')) {
    const slug = path.replace('/products/', '')
    const product = getProductBySlug(slug)
    if (product) {
      return {
        title: `${product.name} | Abel Software`,
        description: product.summary,
      }
    }
  }

  return {
    title: 'Abel Software',
    description: 'Trusted business software solutions with a modern corporate presentation.',
  }
}

export default function App() {
  const { path, navigate } = useRoute()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const seo = getSeo(path)
    document.title = seo.title

    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', seo.description)
  }, [path])

  return (
    <div className="site-shell">
      <div className="site-pattern"></div>
      <Navbar
        currentPath={path}
        navigate={navigate}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
      />
      <main>{resolvePage(path, navigate)}</main>
      <Footer navigate={navigate} />
    </div>
  )
}

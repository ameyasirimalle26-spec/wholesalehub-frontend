import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import client from '../api/client'
import ProductVisual from '../components/ProductVisual'
import WholesaleShowcase from '../components/WholesaleShowcase'

export default function Browse() {
  const [products, setProducts] = useState([])
  const [keyword, setKeyword] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadAll() {
    setLoading(true)
    setError('')
    try {
      const { data } = await client.get('/products')
      setProducts(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadAll() }, [])

  async function handleSearch(e) {
    e.preventDefault()
    if (!keyword.trim()) return loadAll()
    setLoading(true)
    setError('')
    try {
      const { data } = await client.get('/products/search', { params: { keyword } })
      setProducts(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main>
      <section className="hero-shell">
        <div className="hero-orb hero-orb-one" />
        <div className="hero-orb hero-orb-two" />
        <div className="max-w-6xl mx-auto px-6 py-16 lg:py-24 relative z-[1]">
          <div className="grid lg:grid-cols-[1.05fr_.95fr] gap-12 items-center">
            <div>
              <div className="eyebrow"><span /> Direct sourcing marketplace</div>
              <h1 className="hero-title">Buy in bulk.<br /><em>Move more.</em></h1>
              <p className="hero-copy">
                Discover wholesale products from verified sellers, compare pricing, and send quote requests in minutes.
              </p>
              <form onSubmit={handleSearch} className="hero-search">
                <span>⌕</span>
                <input value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="Search products, categories…" />
                <button type="submit">Explore</button>
              </form>
              <div className="hero-stats">
                <span><strong>{products.length || '—'}</strong> live listings</span>
                <span><strong>01</strong> marketplace</span>
                <span><strong>24/7</strong> sourcing</span>
              </div>
            </div>
            <div className="hero-visual-wrap">
              <div className="hero-card hero-card-back" />
              <div className="hero-card hero-card-main">
                <div className="hero-card-top"><span>Featured supply</span><span>03D</span></div>
                <ProductVisual product={{ id: 3, name: 'Featured wholesale goods', unit: 'BOX' }} large />
                <div className="hero-product-meta"><span>CURATED STOCK</span><strong>READY TO SCALE</strong></div>
              </div>
              <div className="floating-chip chip-one">✓ Verified sellers</div>
              <div className="floating-chip chip-two">MOQ friendly</div>
            </div>
          </div>
        </div>
      </section>


      <section className="experience-strip max-w-6xl mx-auto px-6">
        <div className="experience-card">
          <div><span className="experience-kicker">THE NEW WHOLESALE</span><h2>A marketplace that feels <em>alive.</em></h2></div>
          <p>Browse, compare and connect through a clean interface built with motion, depth and tiny interactions that make sourcing feel effortless.</p>
          <div className="experience-points"><span>01 / DISCOVER</span><span>02 / COMPARE</span><span>03 / SOURCE</span></div>
        </div>
      </section>

      <section className="catalog-section max-w-6xl mx-auto px-6 py-14">
        <div className="catalog-intro-3d">
          <div className="catalog-intro-copy">
            <p className="eyebrow"><span /> Live catalog</p>
            <h2>Fresh supply,<br /><em>ready to source.</em></h2>
            <p className="catalog-intro-text">A living wholesale floor where products, people and ideas keep moving. Scroll, explore and source something great.</p>
            <div className="catalog-mini-stats">
              <span><b>{products.length}</b> listings</span>
              <span><b>24/7</b> sourcing</span>
              <span><b>MOQ</b> friendly</span>
            </div>
          </div>
          <WholesaleShowcase />
        </div>

        {error && <div className="catalog-error"><strong>We hit a small loading bump.</strong><span>{error}</span><button onClick={loadAll}>Try again ↗</button></div>}
        {loading && <div className="catalog-grid">{[1,2,3].map((n) => <div className="skeleton-card" key={n} />)}</div>}

        {!loading && products.length === 0 && (
          <div className="empty-state empty-state-premium"><div className="empty-icon">◎</div><p>No listings match yet.</p><span>Try a different search term — your next wholesale find could be one search away.</span><button onClick={() => { setKeyword(''); loadAll() }}>Show all supply ↗</button></div>
        )}

        {!loading && products.length > 0 && (
          <div className="catalog-grid">
            {products.map((p, index) => (
              <Link to={`/products/${p.id}`} key={p.id} className="product-card" style={{ '--delay': `${index * 60}ms` }}>
                <ProductVisual product={p} />
                <div className="product-card-body">
                  <p className="product-category">{p.categoryName || 'General supply'}</p>
                  <h3>{p.name}</h3>
                  <p className="product-description">{p.description}</p>
                  <div className="product-bottom">
                    <div><span>From</span><strong>₹{p.price}</strong><small> / {p.unit}</small></div>
                    <span className="arrow-button">↗</span>
                  </div>
                  <div className="product-seller">{p.companyName} · MOQ {p.minOrderQuantity} {p.unit}</div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

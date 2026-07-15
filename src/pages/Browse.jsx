import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import client from '../api/client'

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

  useEffect(() => {
    loadAll()
  }, [])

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
    <div className="max-w-6xl mx-auto px-6 py-10">
      <p className="font-mono text-xs uppercase tracking-widest text-brass mb-2">
        Catalog — {products.length} {products.length === 1 ? 'listing' : 'listings'}
      </p>
      <div className="flex items-end justify-between gap-6 mb-8">
        <h1 className="font-display text-5xl font-700 text-ink">Sourced in bulk.</h1>
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Search products…"
            className="border border-hairline bg-white/60 px-3 py-2 rounded-sm font-body text-sm w-56 focus:border-brass"
          />
          <button
            type="submit"
            className="bg-ink text-paper px-4 py-2 rounded-sm text-sm font-body hover:bg-inkSoft"
          >
            Search
          </button>
        </form>
      </div>

      {error && <p className="text-brick font-body text-sm mb-4">{error}</p>}
      {loading && <p className="text-inkSoft font-body text-sm">Loading listings…</p>}

      {!loading && products.length === 0 && (
        <div className="border border-dashed border-hairline rounded-sm py-16 text-center">
          <p className="font-display text-2xl text-inkSoft">No listings match yet.</p>
          <p className="font-body text-sm text-inkSoft mt-1">Try a different search term.</p>
        </div>
      )}

      <div className="border-t border-hairline">
        {products.map((p) => (
          <Link
            to={`/products/${p.id}`}
            key={p.id}
            className="flex items-center justify-between gap-6 py-5 border-b border-hairline hover:bg-white/40 transition-colors px-2 -mx-2"
          >
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-wide text-brass mb-1">
                {p.categoryName}
              </p>
              <h2 className="font-display text-2xl font-600 text-ink truncate">{p.name}</h2>
              <p className="font-body text-sm text-inkSoft truncate max-w-xl">{p.description}</p>
              <p className="font-mono text-xs text-inkSoft mt-1">
                Sold by {p.companyName} · MOQ {p.minOrderQuantity} {p.unit}
              </p>
            </div>
            <div className="text-right shrink-0">
              <p className="font-mono text-2xl text-ink">₹{p.price}</p>
              <p className="font-mono text-[11px] text-inkSoft uppercase">per {p.unit}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

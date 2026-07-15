import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import client from '../api/client'
import { useAuth } from '../context/AuthContext'
import StampBadge from '../components/StampBadge'

export default function ProductDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [quantity, setQuantity] = useState('')
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [inquiryError, setInquiryError] = useState('')

  useEffect(() => {
    async function load() {
      setLoading(true)
      try {
        // No single-product GET endpoint yet, so we filter from the full list.
        // (Swap for GET /api/products/{id} once that endpoint exists.)
        const { data } = await client.get('/products')
        const found = data.find((p) => String(p.id) === id)
        if (!found) throw new Error('Product not found')
        setProduct(found)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  async function handleInquiry(e) {
    e.preventDefault()
    setInquiryError('')

    if (!user) {
      navigate('/login')
      return
    }

    setSending(true)
    try {
      await client.post('/inquiries', {
        productId: Number(id),
        quantity: Number(quantity),
        message,
      })
      setSent(true)
    } catch (err) {
      setInquiryError(err.message)
    } finally {
      setSending(false)
    }
  }

  if (loading) return <p className="max-w-4xl mx-auto px-6 py-16 font-body text-inkSoft">Loading…</p>
  if (error) return <p className="max-w-4xl mx-auto px-6 py-16 font-body text-brick">{error}</p>
  if (!product) return null

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <p className="font-mono text-xs uppercase tracking-widest text-brass mb-2">
        {product.categoryName}
      </p>
      <h1 className="font-display text-5xl font-700 text-ink mb-3">{product.name}</h1>
      <p className="font-body text-inkSoft max-w-2xl mb-6">{product.description}</p>

      <div className="flex flex-wrap gap-2 mb-8">
        <StampBadge tone="brass">₹{product.price} / {product.unit}</StampBadge>
        <StampBadge tone="ink">MOQ {product.minOrderQuantity} {product.unit}</StampBadge>
        <StampBadge tone="teal">Sold by {product.companyName}</StampBadge>
      </div>

      <div className="border border-hairline rounded-sm p-6 bg-white/40 max-w-md">
        <h2 className="font-display text-2xl font-600 text-ink mb-1">Request a quote</h2>
        <p className="font-body text-sm text-inkSoft mb-5">
          Tell the seller how much you need. They'll respond with bulk pricing.
        </p>

        {sent ? (
          <div className="border border-teal text-teal px-4 py-3 rounded-sm font-body text-sm">
            Inquiry sent. Check <strong>My Inquiries</strong> for the seller's response.
          </div>
        ) : (
          <form onSubmit={handleInquiry} className="space-y-4">
            {inquiryError && (
              <p className="text-brick font-body text-sm">{inquiryError}</p>
            )}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wide text-inkSoft mb-1">
                Quantity ({product.unit})
              </label>
              <input
                type="number"
                min={product.minOrderQuantity}
                required
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder={`Min. ${product.minOrderQuantity}`}
                className="w-full border border-hairline bg-white px-3 py-2 rounded-sm font-mono text-ink focus:border-brass"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase tracking-wide text-inkSoft mb-1">
                Message (optional)
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                className="w-full border border-hairline bg-white px-3 py-2 rounded-sm font-body text-ink focus:border-brass"
              />
            </div>
            <button
              type="submit"
              disabled={sending}
              className="w-full bg-ink text-paper py-2.5 rounded-sm font-body font-medium hover:bg-inkSoft transition-colors disabled:opacity-50"
            >
              {sending ? 'Sending…' : user ? 'Send inquiry' : 'Log in to inquire'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

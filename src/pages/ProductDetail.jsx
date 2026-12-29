import { useEffect, useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import client from '../api/client'
import { useAuth } from '../context/AuthContext'
import StampBadge from '../components/StampBadge'
import ProductVisual from '../components/ProductVisual'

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

  // LOAD PRODUCT DETAILS

  useEffect(() => {
    let cancelled = false

    async function load() {
      setLoading(true)
      setError('')
      setProduct(null)
      setSent(false)
      setInquiryError('')
      setQuantity('')
      setMessage('')

      try {
        const { data } = await client.get('/products')

        const products = Array.isArray(data) ? data : []

        const found = products.find(
          (p) => String(p.id) === id
        )

        if (!found) {
          throw new Error('Product not found.')
        }

        if (!cancelled) {
          setProduct(found)
          setQuantity(String(found.minOrderQuantity || 1))
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err.message || 'Unable to load product details.'
          )
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    load()

    return () => {
      cancelled = true
    }
  }, [id])

  // SUBMIT BUYER INQUIRY

  async function handleInquiry(e) {
    e.preventDefault()
    setInquiryError('')

    if (!user) {
      navigate('/login')
      return
    }

    if (user.role !== 'BUYER') {
      setInquiryError('Only buyer accounts can submit inquiries.')
      return
    }

    const orderQuantity = Number(quantity)

    if (
      !Number.isInteger(orderQuantity) ||
      orderQuantity < Number(product.minOrderQuantity || 1)
    ) {
      setInquiryError(
        `Minimum order quantity is ${product.minOrderQuantity} ${product.unit}.`
      )
      return
    }

    setSending(true)

    try {
      await client.post('/inquiries', {
        productId: Number(id),
        quantity: orderQuantity,
        message: message.trim(),
      })

      setSent(true)
    } catch (err) {
      setInquiryError(
        err.message || 'Unable to submit inquiry.'
      )
    } finally {
      setSending(false)
    }
  }

  // PRICE FORMATTING

  function formatPrice(value) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(Number(value) || 0)
  }

  // LOADING STATE

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="skeleton-card" />
          <div className="skeleton-card" />
        </div>
      </div>
    )
  }

  // ERROR STATE

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="font-display text-3xl text-ink mb-4">
          Product unavailable
        </h2>

        <p className="font-body text-brick mb-6">
          {error}
        </p>

        <Link
          to="/"
          className="bg-ink text-paper px-5 py-3 rounded-sm font-body"
        >
          Back to catalog
        </Link>
      </div>
    )
  }

  if (!product) return null

  const estimatedTotal =
    Number(product.price) * Number(quantity || 0)

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">

      {/* BREADCRUMB */}

      <div className="flex flex-wrap gap-2 items-center text-sm font-body text-inkSoft mb-8">
        <Link
          to="/"
          className="hover:text-brassDark"
        >
          Browse
        </Link>

        <span>/</span>

        <span>
          {product.categoryName || 'General supply'}
        </span>

        <span>/</span>

        <span className="text-ink">
          {product.name}
        </span>
      </div>

      {/* PRODUCT DETAILS */}

      <div className="grid lg:grid-cols-2 gap-10 items-start">

        {/* PRODUCT IMAGE */}

        <div>
          <ProductVisual
            product={product}
            large
          />

          <div className="flex flex-wrap gap-2 mt-5">

            <StampBadge tone="brass">
              Wholesale product
            </StampBadge>

            <StampBadge tone={product.active ? 'teal' : 'brick'}>
              {product.active ? 'Available' : 'Unavailable'}
            </StampBadge>

          </div>
        </div>

        {/* PRODUCT INFORMATION */}

        <div>

          <p className="font-mono text-xs uppercase tracking-widest text-brass mb-3">
            {product.categoryName || 'General supply'}
          </p>

          <h1 className="font-display text-4xl md:text-5xl font-700 text-ink mb-4">
            {product.name}
          </h1>

          <p className="font-body text-inkSoft leading-relaxed mb-6">
            {product.description || 'No description available.'}
          </p>

          {/* PRICE */}

          <div className="border-y border-hairline py-5 mb-6">

            <p className="font-mono text-xs uppercase tracking-wide text-inkSoft mb-2">
              Wholesale price
            </p>

            <div className="flex items-end gap-2">

              <span className="font-display text-4xl font-700 text-ink">
                {formatPrice(product.price)}
              </span>

              <span className="font-body text-inkSoft pb-1">
                / {product.unit}
              </span>

            </div>

            <p className="font-body text-sm text-inkSoft mt-3">
              Minimum order: {product.minOrderQuantity} {product.unit}
            </p>

          </div>

          {/* SUPPLIER INFORMATION */}

          <div className="flex flex-wrap gap-2 mb-8">

            <StampBadge tone="ink">
              MOQ {product.minOrderQuantity} {product.unit}
            </StampBadge>

            <StampBadge tone="teal">
              Sold by {product.companyName || 'Wholesale supplier'}
            </StampBadge>

          </div>

          {/* REQUEST QUOTE */}

          <div className="border border-hairline rounded-sm p-6 bg-white/40">

            <h2 className="font-display text-2xl font-600 text-ink mb-2">
              Request a quote
            </h2>

            <p className="font-body text-sm text-inkSoft mb-5">
              Tell the seller how much you need. They will respond
              with bulk pricing.
            </p>

            {sent ? (

              <div className="border border-teal text-teal px-4 py-4 rounded-sm font-body text-sm">

                <p className="font-medium mb-2">
                  Inquiry submitted successfully.
                </p>

                <p>
                  Your request has been sent to the seller.
                </p>

                <Link
                  to="/my-inquiries"
                  className="inline-block underline mt-3"
                >
                  View My Inquiries
                </Link>

              </div>

            ) : (

              <form
                onSubmit={handleInquiry}
                className="space-y-4"
              >

                {inquiryError && (
                  <div className="border border-brick text-brick px-3 py-2 rounded-sm text-sm font-body">
                    {inquiryError}
                  </div>
                )}

                {/* QUANTITY */}

                <div>

                  <label
                    htmlFor="inquiry-quantity"
                    className="block text-xs font-mono uppercase tracking-wide text-inkSoft mb-1"
                  >
                    Quantity ({product.unit})
                  </label>

                  <input
                    id="inquiry-quantity"
                    type="number"
                    min={product.minOrderQuantity || 1}
                    step="1"
                    required
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder={`Min. ${product.minOrderQuantity}`}
                    className="w-full border border-hairline bg-white px-3 py-2 rounded-sm font-mono text-ink focus:border-brass"
                  />

                </div>

                {/* ESTIMATED TOTAL */}

                <div className="border border-hairline bg-white/60 rounded-sm p-4">

                  <div className="flex items-center justify-between gap-3">

                    <span className="font-body text-sm text-inkSoft">
                      Estimated order value
                    </span>

                    <strong className="font-display text-xl text-ink">
                      {formatPrice(estimatedTotal)}
                    </strong>

                  </div>

                  <p className="text-xs font-body text-inkSoft mt-2">
                    Final pricing will be confirmed by the seller.
                    Taxes and delivery may be additional.
                  </p>

                </div>

                {/* MESSAGE */}

                <div>

                  <label
                    htmlFor="inquiry-message"
                    className="block text-xs font-mono uppercase tracking-wide text-inkSoft mb-1"
                  >
                    Message (optional)
                  </label>

                  <textarea
                    id="inquiry-message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={3}
                    placeholder="Mention your delivery location or additional requirements."
                    className="w-full border border-hairline bg-white px-3 py-2 rounded-sm font-body text-ink focus:border-brass"
                  />

                </div>

                {/* SUBMIT BUTTON */}

                <button
                  type="submit"
                  disabled={
                    sending ||
                    !product.active ||
                    (user && user.role !== 'BUYER')
                  }
                  className="w-full bg-ink text-paper py-3 rounded-sm font-body font-medium hover:bg-inkSoft transition-colors disabled:opacity-50"
                >
                  {!product.active
                    ? 'Product unavailable'
                    : sending
                    ? 'Sending…'
                    : !user
                    ? 'Log in to inquire'
                    : user.role !== 'BUYER'
                    ? 'Buyer account required'
                    : 'Send inquiry'}
                </button>

                {user && user.role !== 'BUYER' && (
                  <p className="text-xs font-body text-inkSoft text-center">
                    Please use a buyer account to request a quotation.
                  </p>
                )}

              </form>

            )}

          </div>

        </div>

      </div>

    </main>
  )
}
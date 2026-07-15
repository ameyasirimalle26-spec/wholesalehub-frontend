import { useEffect, useState } from 'react'
import client from '../api/client'
import StampBadge, { statusTone } from '../components/StampBadge'

export default function MyInquiries() {
  const [inquiries, setInquiries] = useState([])
  const [quotesByInquiry, setQuotesByInquiry] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [actingOn, setActingOn] = useState(null)

  async function load() {
    setLoading(true)
    setError('')
    try {
      const [inqRes, quoteRes] = await Promise.all([
        client.get('/inquiries/me'),
        client.get('/quotes/me'),
      ])
      setInquiries(inqRes.data)

      const grouped = {}
      quoteRes.data.forEach((q) => {
        grouped[q.inquiryId] = q
      })
      setQuotesByInquiry(grouped)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  async function respond(quoteId, action) {
    setActingOn(quoteId)
    setError('')
    try {
      await client.put(`/quotes/${quoteId}/${action}`)
      load()
    } catch (err) {
      setError(err.message)
    } finally {
      setActingOn(null)
    }
  }

  if (loading) return <p className="max-w-4xl mx-auto px-6 py-16 font-body text-inkSoft">Loading your inquiries…</p>

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <p className="font-mono text-xs uppercase tracking-widest text-brass mb-2">Buyer Console</p>
      <h1 className="font-display text-5xl font-700 text-ink mb-8">My inquiries</h1>

      {error && <p className="text-brick font-body text-sm mb-4">{error}</p>}

      {inquiries.length === 0 && (
        <div className="border border-dashed border-hairline rounded-sm py-16 text-center">
          <p className="font-display text-2xl text-inkSoft">No inquiries sent yet.</p>
          <p className="font-body text-sm text-inkSoft mt-1">Browse the catalog and request a quote.</p>
        </div>
      )}

      <div className="border-t border-hairline">
        {inquiries.map((inq) => {
          const quote = quotesByInquiry[inq.id]
          return (
            <div key={inq.id} className="py-5 border-b border-hairline">
              <div className="flex items-center justify-between gap-4 mb-2">
                <div>
                  <h3 className="font-display text-xl font-600 text-ink">{inq.productName}</h3>
                  <p className="font-mono text-xs text-inkSoft">Qty {inq.quantity}</p>
                </div>
                <StampBadge tone={statusTone(inq.status)}>{inq.status}</StampBadge>
              </div>

              {inq.message && (
                <p className="font-body text-sm text-inkSoft mb-3">"{inq.message}"</p>
              )}

              {quote && (
                <div className="border border-hairline rounded-sm p-4 bg-white/50 max-w-md">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-mono text-sm text-ink">
                      ₹{quote.pricePerUnit} / unit · Total{' '}
                      <span className="font-600">₹{quote.totalAmount}</span>
                    </p>
                    <StampBadge tone={statusTone(quote.status)}>{quote.status}</StampBadge>
                  </div>
                  {quote.terms && (
                    <p className="font-body text-sm text-inkSoft mb-3">{quote.terms}</p>
                  )}
                  <p className="font-mono text-[11px] text-inkSoft mb-3">
                    Valid until {new Date(quote.validUntil).toLocaleDateString()}
                  </p>

                  {quote.status === 'PENDING' && (
                    <div className="flex gap-3">
                      <button
                        onClick={() => respond(quote.id, 'accept')}
                        disabled={actingOn === quote.id}
                        className="bg-teal text-paper px-4 py-1.5 rounded-sm font-body text-sm hover:opacity-90 disabled:opacity-50"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => respond(quote.id, 'reject')}
                        disabled={actingOn === quote.id}
                        className="border border-brick text-brick px-4 py-1.5 rounded-sm font-body text-sm hover:bg-brick/5 disabled:opacity-50"
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              )}

              {!quote && inq.status === 'PENDING' && (
                <p className="font-body text-sm text-inkSoft italic">Waiting on seller's quote…</p>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

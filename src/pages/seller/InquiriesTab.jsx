import { useEffect, useState } from 'react'
import client from '../../api/client'
import StampBadge, { statusTone } from '../../components/StampBadge'

export default function InquiriesTab() {
  const [inquiries, setInquiries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [respondingTo, setRespondingTo] = useState(null)

  async function load() {
    setLoading(true)
    setError('')
    try {
      const { data } = await client.get('/inquiries/received')
      setInquiries(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  if (loading) return <p className="font-body text-inkSoft">Loading inquiries…</p>

  return (
    <div>
      <h2 className="font-display text-3xl font-700 text-ink mb-6">Received inquiries</h2>

      {error && <p className="text-brick font-body text-sm mb-4">{error}</p>}

      {inquiries.length === 0 && (
        <div className="border border-dashed border-hairline rounded-sm py-16 text-center">
          <p className="font-display text-2xl text-inkSoft">No inquiries yet.</p>
          <p className="font-body text-sm text-inkSoft mt-1">Buyers' quote requests will show up here.</p>
        </div>
      )}

      <div className="border-t border-hairline">
        {inquiries.map((inq) => (
          <div key={inq.id} className="py-5 border-b border-hairline">
            <div className="flex items-center justify-between gap-4 mb-2">
              <div>
                <h3 className="font-display text-xl font-600 text-ink">{inq.productName}</h3>
                <p className="font-mono text-xs text-inkSoft">
                  {inq.buyerName} · {inq.buyerEmail} · Qty {inq.quantity}
                </p>
              </div>
              <StampBadge tone={statusTone(inq.status)}>{inq.status}</StampBadge>
            </div>
            {inq.message && (
              <p className="font-body text-sm text-inkSoft mb-3">"{inq.message}"</p>
            )}

            {inq.status === 'PENDING' && (
              respondingTo === inq.id ? (
                <QuoteForm
                  inquiryId={inq.id}
                  onDone={() => {
                    setRespondingTo(null)
                    load()
                  }}
                  onCancel={() => setRespondingTo(null)}
                />
              ) : (
                <button
                  onClick={() => setRespondingTo(inq.id)}
                  className="bg-ink text-paper px-4 py-1.5 rounded-sm font-body text-sm hover:bg-inkSoft"
                >
                  Respond with quote
                </button>
              )
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function QuoteForm({ inquiryId, onDone, onCancel }) {
  const [pricePerUnit, setPricePerUnit] = useState('')
  const [terms, setTerms] = useState('')
  const [validForDays, setValidForDays] = useState('5')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    try {
      await client.post('/quotes', {
        inquiryId,
        pricePerUnit: Number(pricePerUnit),
        terms,
        validForDays: Number(validForDays),
      })
      onDone()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="border border-hairline rounded-sm p-4 bg-white/50 max-w-md space-y-3">
      {error && <p className="text-brick font-body text-sm">{error}</p>}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-mono uppercase tracking-wide text-inkSoft mb-1">
            Price / unit (₹)
          </label>
          <input
            type="number"
            required
            value={pricePerUnit}
            onChange={(e) => setPricePerUnit(e.target.value)}
            className="w-full border border-hairline bg-white px-3 py-2 rounded-sm font-mono text-ink focus:border-brass"
          />
        </div>
        <div>
          <label className="block text-xs font-mono uppercase tracking-wide text-inkSoft mb-1">
            Valid for (days)
          </label>
          <input
            type="number"
            required
            value={validForDays}
            onChange={(e) => setValidForDays(e.target.value)}
            className="w-full border border-hairline bg-white px-3 py-2 rounded-sm font-mono text-ink focus:border-brass"
          />
        </div>
      </div>
      <div>
        <label className="block text-xs font-mono uppercase tracking-wide text-inkSoft mb-1">
          Terms
        </label>
        <textarea
          rows={2}
          value={terms}
          onChange={(e) => setTerms(e.target.value)}
          placeholder="e.g. 50% advance, delivery in 7 days"
          className="w-full border border-hairline bg-white px-3 py-2 rounded-sm font-body text-ink focus:border-brass"
        />
      </div>
      <div className="flex gap-3">
        <button
          type="submit"
          disabled={saving}
          className="bg-ink text-paper px-4 py-1.5 rounded-sm font-body text-sm hover:bg-inkSoft disabled:opacity-50"
        >
          {saving ? 'Sending…' : 'Send quote'}
        </button>
        <button type="button" onClick={onCancel} className="text-inkSoft font-body text-sm hover:text-ink">
          Cancel
        </button>
      </div>
    </form>
  )
}

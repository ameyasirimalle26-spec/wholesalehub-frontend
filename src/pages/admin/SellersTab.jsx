import { useEffect, useState } from 'react'
import client from '../../api/client'
import StampBadge from '../../components/StampBadge'

export default function SellersTab() {
  const [companies, setCompanies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [verifyingId, setVerifyingId] = useState(null)

  async function load() {
    setLoading(true)
    setError('')
    try {
      const { data } = await client.get('/companies')
      setCompanies(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  async function verify(id) {
    setVerifyingId(id)
    setError('')
    try {
      await client.put(`/companies/${id}/verify`)
      load()
    } catch (err) {
      setError(err.message)
    } finally {
      setVerifyingId(null)
    }
  }

  if (loading) return <p className="font-body text-inkSoft">Loading sellers…</p>

  return (
    <div>
      <h2 className="font-display text-3xl font-700 text-ink mb-6">Sellers</h2>

      {error && <p className="text-brick font-body text-sm mb-4">{error}</p>}

      {companies.length === 0 && (
        <div className="border border-dashed border-hairline rounded-sm py-16 text-center">
          <p className="font-display text-2xl text-inkSoft">No sellers registered yet.</p>
        </div>
      )}

      <div className="border-t border-hairline">
        {companies.map((c) => (
          <div key={c.id} className="flex items-center justify-between gap-6 py-5 border-b border-hairline">
            <div className="min-w-0">
              <h3 className="font-display text-xl font-600 text-ink">{c.companyName}</h3>
              <p className="font-mono text-xs text-inkSoft mt-1">
                {c.ownerEmail} · {c.businessType || '—'} · {c.city}{c.city && c.state ? ', ' : ''}{c.state}
              </p>
              {c.gstNumber && (
                <p className="font-mono text-[11px] text-inkSoft mt-1">GST {c.gstNumber}</p>
              )}
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <StampBadge tone={c.verified ? 'teal' : 'brass'}>
                {c.verified ? 'Verified' : 'Unverified'}
              </StampBadge>
              {!c.verified && (
                <button
                  onClick={() => verify(c.id)}
                  disabled={verifyingId === c.id}
                  className="bg-ink text-paper px-4 py-1.5 rounded-sm font-body text-sm hover:bg-inkSoft disabled:opacity-50"
                >
                  {verifyingId === c.id ? 'Verifying…' : 'Verify'}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

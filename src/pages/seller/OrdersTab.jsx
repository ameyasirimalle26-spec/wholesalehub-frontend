import { useEffect, useState } from 'react'
import client from '../../api/client'
import StampBadge, { statusTone } from '../../components/StampBadge'

const NEXT_STATUS = {
  PLACED: 'CONFIRMED',
  CONFIRMED: 'SHIPPED',
  SHIPPED: 'DELIVERED',
}

const NEXT_LABEL = {
  PLACED: 'Confirm order',
  CONFIRMED: 'Mark shipped',
  SHIPPED: 'Mark delivered',
}

export default function OrdersTab() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatingId, setUpdatingId] = useState(null)

  async function load() {
    setLoading(true)
    setError('')
    try {
      const { data } = await client.get('/orders/received')
      setOrders(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  async function advance(order) {
    const next = NEXT_STATUS[order.status]
    if (!next) return
    setUpdatingId(order.id)
    setError('')
    try {
      await client.put(`/orders/${order.id}/status`, null, { params: { status: next } })
      load()
    } catch (err) {
      setError(err.message)
    } finally {
      setUpdatingId(null)
    }
  }

  if (loading) return <p className="font-body text-inkSoft">Loading orders…</p>

  return (
    <div>
      <h2 className="font-display text-3xl font-700 text-ink mb-6">Orders to fulfill</h2>

      {error && <p className="text-brick font-body text-sm mb-4">{error}</p>}

      {orders.length === 0 && (
        <div className="border border-dashed border-hairline rounded-sm py-16 text-center">
          <p className="font-display text-2xl text-inkSoft">No orders yet.</p>
          <p className="font-body text-sm text-inkSoft mt-1">
            Orders appear automatically once a buyer accepts your quote.
          </p>
        </div>
      )}

      <div className="border-t border-hairline">
        {orders.map((o) => (
          <div key={o.id} className="flex items-center justify-between gap-6 py-5 border-b border-hairline">
            <div className="min-w-0">
              <h3 className="font-display text-xl font-600 text-ink">{o.productName}</h3>
              <p className="font-mono text-xs text-inkSoft mt-1">
                {o.buyerName} · Qty {o.quantity} · ₹{o.totalAmount}
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <StampBadge tone={statusTone(o.status)}>{o.status}</StampBadge>
              {NEXT_STATUS[o.status] && (
                <button
                  onClick={() => advance(o)}
                  disabled={updatingId === o.id}
                  className="bg-ink text-paper px-4 py-1.5 rounded-sm font-body text-sm hover:bg-inkSoft disabled:opacity-50"
                >
                  {updatingId === o.id ? 'Updating…' : NEXT_LABEL[o.status]}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

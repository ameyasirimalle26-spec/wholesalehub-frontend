import { useEffect, useState } from 'react'
import client from '../api/client'
import StampBadge, { statusTone } from '../components/StampBadge'

const METHODS = ['UPI', 'Card', 'Net Banking']

export default function MyOrders() {
  const [orders, setOrders] = useState([])
  const [payments, setPayments] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [payingFor, setPayingFor] = useState(null)

  async function load() {
    setLoading(true)
    setError('')
    try {
      const { data } = await client.get('/orders/me')
      setOrders(data)

      const paymentEntries = await Promise.all(
        data.map(async (o) => {
          try {
            const { data: p } = await client.get(`/payments/order/${o.id}`)
            return [o.id, p]
          } catch {
            return [o.id, null]
          }
        })
      )
      setPayments(Object.fromEntries(paymentEntries))
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  async function pay(orderId, method) {
    setError('')
    try {
      await client.post('/payments', { orderId, method })
      load()
    } catch (err) {
      setError(err.message)
    } finally {
      setPayingFor(null)
    }
  }

  async function cancelOrder(orderId) {
    if (!confirm('Cancel this order?')) return
    setError('')
    try {
      await client.put(`/orders/${orderId}/cancel`)
      load()
    } catch (err) {
      setError(err.message)
    }
  }

  if (loading) return <p className="max-w-4xl mx-auto px-6 py-16 font-body text-inkSoft">Loading your orders…</p>

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <p className="font-mono text-xs uppercase tracking-widest text-brass mb-2">Buyer Console</p>
      <h1 className="font-display text-5xl font-700 text-ink mb-8">My orders</h1>

      {error && <p className="text-brick font-body text-sm mb-4">{error}</p>}

      {orders.length === 0 && (
        <div className="border border-dashed border-hairline rounded-sm py-16 text-center">
          <p className="font-display text-2xl text-inkSoft">No orders yet.</p>
          <p className="font-body text-sm text-inkSoft mt-1">
            Orders appear here once you accept a seller's quote.
          </p>
        </div>
      )}

      <div className="border-t border-hairline">
        {orders.map((o) => {
          const payment = payments[o.id]
          const canCancel = o.status === 'PLACED' || o.status === 'CONFIRMED'

          return (
            <div key={o.id} className="py-5 border-b border-hairline">
              <div className="flex items-center justify-between gap-4 mb-3">
                <div>
                  <h3 className="font-display text-xl font-600 text-ink">{o.productName}</h3>
                  <p className="font-mono text-xs text-inkSoft">
                    Qty {o.quantity} · ₹{o.totalAmount} · {o.sellerCompanyName}
                  </p>
                </div>
                <StampBadge tone={statusTone(o.status)}>{o.status}</StampBadge>
              </div>

              <div className="flex items-center gap-3">
                {payment ? (
                  <StampBadge tone="teal">
                    Paid · {payment.transactionRef}
                  </StampBadge>
                ) : payingFor === o.id ? (
                  <div className="flex gap-2">
                    {METHODS.map((m) => (
                      <button
                        key={m}
                        onClick={() => pay(o.id, m)}
                        className="border border-hairline px-3 py-1.5 rounded-sm font-body text-sm text-inkSoft hover:border-brass hover:text-ink"
                      >
                        {m}
                      </button>
                    ))}
                    <button
                      onClick={() => setPayingFor(null)}
                      className="text-sm font-body text-inkSoft hover:text-ink"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setPayingFor(o.id)}
                    className="bg-ink text-paper px-4 py-1.5 rounded-sm font-body text-sm hover:bg-inkSoft"
                  >
                    Pay now
                  </button>
                )}

                {canCancel && !payment && (
                  <button
                    onClick={() => cancelOrder(o.id)}
                    className="text-sm font-body text-brick hover:underline"
                  >
                    Cancel order
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

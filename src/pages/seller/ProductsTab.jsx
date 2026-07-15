import { useEffect, useState } from 'react'
import client from '../../api/client'
import StampBadge from '../../components/StampBadge'

const UNITS = ['PIECE', 'KG', 'TON', 'BOX', 'DOZEN', 'LITRE', 'METER', 'PACK']

const EMPTY_FORM = {
  name: '',
  description: '',
  categoryId: '',
  unit: 'PIECE',
  minOrderQuantity: '',
  price: '',
  imageUrl: '',
}

export default function ProductsTab() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState('')

  async function loadAll() {
    setLoading(true)
    setError('')
    try {
      const [prodRes, catRes] = await Promise.all([
        client.get('/products/me'),
        client.get('/categories'),
      ])
      setProducts(prodRes.data)
      setCategories(catRes.data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadAll()
  }, [])

  function openNewForm() {
    setForm(EMPTY_FORM)
    setEditingId(null)
    setFormError('')
    setShowForm(true)
  }

  function openEditForm(p) {
    setForm({
      name: p.name,
      description: p.description || '',
      categoryId: categories.find((c) => c.name === p.categoryName)?.id || '',
      unit: p.unit,
      minOrderQuantity: p.minOrderQuantity,
      price: p.price,
      imageUrl: p.imageUrl || '',
    })
    setEditingId(p.id)
    setFormError('')
    setShowForm(true)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setFormError('')
    setSaving(true)
    const payload = {
      ...form,
      categoryId: Number(form.categoryId),
      minOrderQuantity: Number(form.minOrderQuantity),
      price: Number(form.price),
    }
    try {
      if (editingId) {
        await client.put(`/products/${editingId}`, payload)
      } else {
        await client.post('/products', payload)
      }
      setShowForm(false)
      loadAll()
    } catch (err) {
      setFormError(err.message)
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(id) {
    if (!confirm('Remove this listing? It will stop showing to buyers.')) return
    try {
      await client.delete(`/products/${id}`)
      loadAll()
    } catch (err) {
      setError(err.message)
    }
  }

  if (loading) return <p className="font-body text-inkSoft">Loading your products…</p>

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display text-3xl font-700 text-ink">My products</h2>
        <button
          onClick={openNewForm}
          className="bg-ink text-paper px-4 py-2 rounded-sm font-body text-sm hover:bg-inkSoft"
        >
          + Add product
        </button>
      </div>

      {error && <p className="text-brick font-body text-sm mb-4">{error}</p>}

      {showForm && (
        <div className="border border-hairline rounded-sm p-6 bg-white/50 mb-8 max-w-lg">
          <h3 className="font-display text-2xl font-600 text-ink mb-4">
            {editingId ? 'Edit product' : 'New product'}
          </h3>
          {formError && <p className="text-brick font-body text-sm mb-3">{formError}</p>}
          <form onSubmit={handleSubmit} className="space-y-3">
            <Field label="Name" required value={form.name}
              onChange={(v) => setForm({ ...form, name: v })} />
            <div>
              <label className="block text-xs font-mono uppercase tracking-wide text-inkSoft mb-1">
                Description
              </label>
              <textarea
                rows={2}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full border border-hairline bg-white px-3 py-2 rounded-sm font-body text-ink focus:border-brass"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase tracking-wide text-inkSoft mb-1">
                Category
              </label>
              <select
                required
                value={form.categoryId}
                onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                className="w-full border border-hairline bg-white px-3 py-2 rounded-sm font-body text-ink focus:border-brass"
              >
                <option value="">Select…</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wide text-inkSoft mb-1">
                  Unit
                </label>
                <select
                  value={form.unit}
                  onChange={(e) => setForm({ ...form, unit: e.target.value })}
                  className="w-full border border-hairline bg-white px-3 py-2 rounded-sm font-body text-ink focus:border-brass"
                >
                  {UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
                </select>
              </div>
              <Field label="Min order qty" required type="number" value={form.minOrderQuantity}
                onChange={(v) => setForm({ ...form, minOrderQuantity: v })} />
              <Field label="Price / unit (₹)" required type="number" value={form.price}
                onChange={(v) => setForm({ ...form, price: v })} />
            </div>
            <Field label="Image URL (optional)" value={form.imageUrl}
              onChange={(v) => setForm({ ...form, imageUrl: v })} />
            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                disabled={saving}
                className="bg-ink text-paper px-5 py-2 rounded-sm font-body text-sm hover:bg-inkSoft disabled:opacity-50"
              >
                {saving ? 'Saving…' : editingId ? 'Save changes' : 'Create listing'}
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="text-inkSoft font-body text-sm hover:text-ink"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {products.length === 0 && !showForm && (
        <div className="border border-dashed border-hairline rounded-sm py-16 text-center">
          <p className="font-display text-2xl text-inkSoft">No listings yet.</p>
          <p className="font-body text-sm text-inkSoft mt-1">Add your first product to start receiving inquiries.</p>
        </div>
      )}

      <div className="border-t border-hairline">
        {products.map((p) => (
          <div key={p.id} className="flex items-center justify-between gap-6 py-4 border-b border-hairline">
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-wide text-brass mb-1">{p.categoryName}</p>
              <h3 className="font-display text-xl font-600 text-ink truncate">{p.name}</h3>
              <p className="font-mono text-xs text-inkSoft mt-1">
                ₹{p.price} / {p.unit} · MOQ {p.minOrderQuantity}
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <StampBadge tone={p.active ? 'teal' : 'brick'}>
                {p.active ? 'Active' : 'Removed'}
              </StampBadge>
              <button
                onClick={() => openEditForm(p)}
                className="text-sm font-body text-inkSoft hover:text-ink underline"
              >
                Edit
              </button>
              {p.active && (
                <button
                  onClick={() => handleDelete(p.id)}
                  className="text-sm font-body text-brick hover:underline"
                >
                  Remove
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function Field({ label, value, onChange, required, type = 'text' }) {
  return (
    <div>
      <label className="block text-xs font-mono uppercase tracking-wide text-inkSoft mb-1">
        {label}
      </label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-hairline bg-white px-3 py-2 rounded-sm font-body text-ink focus:border-brass"
      />
    </div>
  )
}

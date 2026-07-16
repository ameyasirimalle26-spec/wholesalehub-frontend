import { useEffect, useState } from 'react'
import client from '../../api/client'

export default function CategoriesTab() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [name, setName] = useState('')
  const [parentId, setParentId] = useState('')
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState('')

  async function load() {
    setLoading(true)
    setError('')
    try {
      const { data } = await client.get('/categories')
      setCategories(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    setFormError('')
    setSaving(true)
    try {
      const payload = parentId ? { name, parentId: Number(parentId) } : { name }
      await client.post('/categories', payload)
      setName('')
      setParentId('')
      load()
    } catch (err) {
      setFormError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const topLevel = categories.filter((c) => !c.parentId)
  const childrenOf = (id) => categories.filter((c) => c.parentId === id)

  if (loading) return <p className="font-body text-inkSoft">Loading categories…</p>

  return (
    <div>
      <h2 className="font-display text-3xl font-700 text-ink mb-6">Categories</h2>

      {error && <p className="text-brick font-body text-sm mb-4">{error}</p>}

      <form onSubmit={handleSubmit} className="border border-hairline rounded-sm p-5 bg-white/50 mb-8 max-w-lg">
        <h3 className="font-display text-xl font-600 text-ink mb-3">Add a category</h3>
        {formError && <p className="text-brick font-body text-sm mb-3">{formError}</p>}
        <div className="flex gap-3 items-end">
          <div className="flex-1">
            <label className="block text-xs font-mono uppercase tracking-wide text-inkSoft mb-1">
              Name
            </label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-hairline bg-white px-3 py-2 rounded-sm font-body text-ink focus:border-brass"
            />
          </div>
          <div className="flex-1">
            <label className="block text-xs font-mono uppercase tracking-wide text-inkSoft mb-1">
              Parent (optional)
            </label>
            <select
              value={parentId}
              onChange={(e) => setParentId(e.target.value)}
              className="w-full border border-hairline bg-white px-3 py-2 rounded-sm font-body text-ink focus:border-brass"
            >
              <option value="">None — top level</option>
              {topLevel.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            disabled={saving}
            className="bg-ink text-paper px-4 py-2 rounded-sm font-body text-sm hover:bg-inkSoft disabled:opacity-50"
          >
            {saving ? 'Adding…' : 'Add'}
          </button>
        </div>
      </form>

      {topLevel.length === 0 && (
        <div className="border border-dashed border-hairline rounded-sm py-16 text-center">
          <p className="font-display text-2xl text-inkSoft">No categories yet.</p>
          <p className="font-body text-sm text-inkSoft mt-1">Add one above — sellers need at least one to list products.</p>
        </div>
      )}

      <div className="border-t border-hairline">
        {topLevel.map((cat) => (
          <div key={cat.id} className="py-4 border-b border-hairline">
            <p className="font-display text-xl font-600 text-ink">{cat.name}</p>
            {childrenOf(cat.id).length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {childrenOf(cat.id).map((child) => (
                  <span
                    key={child.id}
                    className="font-mono text-xs uppercase tracking-wide text-inkSoft border border-hairline rounded-sm px-2 py-1"
                  >
                    {child.name}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

import { useEffect, useState } from 'react'
import client from '../../api/client'

const EMPTY = {
  companyName: '',
  gstNumber: '',
  businessType: '',
  address: '',
  city: '',
  state: '',
  pincode: '',
}

export default function CompanyTab() {
  const [form, setForm] = useState(EMPTY)
  const [hasProfile, setHasProfile] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    async function load() {
      try {
        const { data } = await client.get('/companies/me')
        setForm({
          companyName: data.companyName || '',
          gstNumber: data.gstNumber || '',
          businessType: data.businessType || '',
          address: data.address || '',
          city: data.city || '',
          state: data.state || '',
          pincode: data.pincode || '',
        })
        setHasProfile(true)
      } catch {
        // No profile yet — that's fine, form stays empty for first-time creation.
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSaved(false)
    setSaving(true)
    try {
      await client.post('/companies/me', form)
      setHasProfile(true)
      setSaved(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <p className="font-body text-inkSoft">Loading company profile…</p>

  return (
    <div className="max-w-lg">
      <h2 className="font-display text-3xl font-700 text-ink mb-1">
        {hasProfile ? 'Company profile' : 'Set up your company'}
      </h2>
      <p className="font-body text-sm text-inkSoft mb-6">
        {hasProfile
          ? 'Update your business details buyers see on your listings.'
          : 'You need a company profile before listing products.'}
      </p>

      {error && <p className="text-brick font-body text-sm mb-4">{error}</p>}
      {saved && <p className="text-teal font-body text-sm mb-4">Saved.</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="Company name" required value={form.companyName}
          onChange={(v) => setForm({ ...form, companyName: v })} />
        <Field label="GST number" value={form.gstNumber}
          onChange={(v) => setForm({ ...form, gstNumber: v })} />
        <Field label="Business type" value={form.businessType}
          placeholder="e.g. Manufacturer, Distributor"
          onChange={(v) => setForm({ ...form, businessType: v })} />
        <Field label="Address" value={form.address}
          onChange={(v) => setForm({ ...form, address: v })} />
        <div className="grid grid-cols-3 gap-3">
          <Field label="City" value={form.city} onChange={(v) => setForm({ ...form, city: v })} />
          <Field label="State" value={form.state} onChange={(v) => setForm({ ...form, state: v })} />
          <Field label="Pincode" value={form.pincode} onChange={(v) => setForm({ ...form, pincode: v })} />
        </div>
        <button
          type="submit"
          disabled={saving}
          className="bg-ink text-paper px-5 py-2.5 rounded-sm font-body font-medium hover:bg-inkSoft transition-colors disabled:opacity-50"
        >
          {saving ? 'Saving…' : hasProfile ? 'Save changes' : 'Create profile'}
        </button>
      </form>
    </div>
  )
}

function Field({ label, value, onChange, required, placeholder }) {
  return (
    <div>
      <label className="block text-xs font-mono uppercase tracking-wide text-inkSoft mb-1">
        {label}
      </label>
      <input
        required={required}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-hairline bg-white px-3 py-2 rounded-sm font-body text-ink focus:border-brass"
      />
    </div>
  )
}

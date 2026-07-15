import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Signup() {
  const { signup } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    role: 'BUYER',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await signup(form)
      navigate('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto mt-16 px-6 pb-16">
      <p className="font-mono text-xs uppercase tracking-widest text-brass mb-2">
        New Account — Register
      </p>
      <h1 className="font-display text-4xl font-700 text-ink mb-8">Join WholesaleHub</h1>

      {error && (
        <div className="border border-brick text-brick text-sm px-4 py-3 mb-5 rounded-sm font-body">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-mono uppercase tracking-wide text-inkSoft mb-1">
            I am a...
          </label>
          <div className="grid grid-cols-2 gap-3">
            {['BUYER', 'SELLER'].map((r) => (
              <button
                type="button"
                key={r}
                onClick={() => setForm({ ...form, role: r })}
                className={`py-2.5 rounded-sm font-body text-sm border transition-colors ${
                  form.role === r
                    ? 'bg-ink text-paper border-ink'
                    : 'border-hairline text-inkSoft hover:border-inkSoft'
                }`}
              >
                {r === 'BUYER' ? 'Buyer' : 'Seller'}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wide text-inkSoft mb-1">
            Full name
          </label>
          <input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full border border-hairline bg-white/60 px-3 py-2 rounded-sm font-body text-ink focus:border-brass"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wide text-inkSoft mb-1">
            Email
          </label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full border border-hairline bg-white/60 px-3 py-2 rounded-sm font-body text-ink focus:border-brass"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wide text-inkSoft mb-1">
            Phone
          </label>
          <input
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full border border-hairline bg-white/60 px-3 py-2 rounded-sm font-body text-ink focus:border-brass"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wide text-inkSoft mb-1">
            Password
          </label>
          <input
            type="password"
            required
            minLength={6}
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full border border-hairline bg-white/60 px-3 py-2 rounded-sm font-body text-ink focus:border-brass"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-ink text-paper py-2.5 rounded-sm font-body font-medium hover:bg-inkSoft transition-colors disabled:opacity-50"
        >
          {loading ? 'Creating account…' : 'Create account'}
        </button>
      </form>

      <p className="text-sm text-inkSoft mt-6 font-body">
        Already registered?{' '}
        <Link to="/login" className="text-brassDark font-medium hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  )
}

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(form.email, form.password)
      navigate('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto mt-16 px-6">
      <p className="font-mono text-xs uppercase tracking-widest text-brass mb-2">
        Ledger Entry — Sign In
      </p>
      <h1 className="font-display text-4xl font-700 text-ink mb-8">Welcome back</h1>

      {error && (
        <div className="border border-brick text-brick text-sm px-4 py-3 mb-5 rounded-sm font-body">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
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
            Password
          </label>
          <input
            type="password"
            required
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
          {loading ? 'Signing in…' : 'Sign in'}
        </button>
      </form>

      <p className="text-sm text-inkSoft mt-6 font-body">
        New here?{' '}
        <Link to="/signup" className="text-brassDark font-medium hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  )
}

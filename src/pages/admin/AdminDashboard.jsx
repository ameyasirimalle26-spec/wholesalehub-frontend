import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import CategoriesTab from './CategoriesTab'
import SellersTab from './SellersTab'

const TABS = [
  { key: 'categories', label: 'Categories' },
  { key: 'sellers', label: 'Sellers' },
]

export default function AdminDashboard() {
  const { user } = useAuth()
  const [tab, setTab] = useState('categories')

  if (!user) return <Navigate to="/login" replace />
  if (user.role !== 'ADMIN') return <Navigate to="/" replace />

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <p className="font-mono text-xs uppercase tracking-widest text-brass mb-2">
        Admin Console
      </p>
      <h1 className="font-display text-5xl font-700 text-ink mb-8">Platform controls.</h1>

      <div className="flex gap-1 border-b border-hairline mb-8">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-2.5 font-body text-sm border-b-2 -mb-px transition-colors ${
              tab === t.key
                ? 'border-brass text-ink font-medium'
                : 'border-transparent text-inkSoft hover:text-ink'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'categories' && <CategoriesTab />}
      {tab === 'sellers' && <SellersTab />}
    </div>
  )
}

import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import CompanyTab from './CompanyTab'
import ProductsTab from './ProductsTab'
import InquiriesTab from './InquiriesTab'
import OrdersTab from './OrdersTab'

const TABS = [
  { key: 'company', label: 'Company' },
  { key: 'products', label: 'Products' },
  { key: 'inquiries', label: 'Inquiries' },
  { key: 'orders', label: 'Orders' },
]

export default function SellerDashboard() {
  const { user } = useAuth()
  const [tab, setTab] = useState('company')

  if (!user) return <Navigate to="/login" replace />
  if (user.role !== 'SELLER') return <Navigate to="/" replace />

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <p className="font-mono text-xs uppercase tracking-widest text-brass mb-2">
        Seller Console
      </p>
      <h1 className="font-display text-5xl font-700 text-ink mb-8">Your storefront.</h1>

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

      {tab === 'company' && <CompanyTab />}
      {tab === 'products' && <ProductsTab />}
      {tab === 'inquiries' && <InquiriesTab />}
      {tab === 'orders' && <OrdersTab />}
    </div>
  )
}

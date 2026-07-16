import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <header className="border-b border-hairline bg-paper sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="font-display text-2xl font-700 tracking-tight text-ink">
          WHOLESALE<span className="text-brass">HUB</span>
        </Link>

        <nav className="flex items-center gap-6 font-body text-sm">
          <Link to="/" className="text-inkSoft hover:text-ink">
            Browse
          </Link>

          {user?.role === 'BUYER' && (
            <>
              <Link to="/my-inquiries" className="text-inkSoft hover:text-ink">
                My Inquiries
              </Link>
              <Link to="/my-orders" className="text-inkSoft hover:text-ink">
                My Orders
              </Link>
            </>
          )}

          {user?.role === 'SELLER' && (
            <>
              <Link to="/seller/dashboard" className="text-inkSoft hover:text-ink">
                Dashboard
              </Link>
            </>
          )}

          {user?.role === 'ADMIN' && (
            <Link to="/admin/dashboard" className="text-inkSoft hover:text-ink">
              Admin Console
            </Link>
          )}

          {user ? (
            <div className="flex items-center gap-3 pl-4 border-l border-hairline">
              <span className="text-xs font-mono text-inkSoft">
                {user.name} · {user.role}
              </span>
              <button
                onClick={handleLogout}
                className="text-xs font-mono uppercase tracking-wide text-brick hover:underline"
              >
                Log out
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3 pl-4 border-l border-hairline">
              <Link to="/login" className="text-inkSoft hover:text-ink">
                Log in
              </Link>
              <Link
                to="/signup"
                className="bg-ink text-paper px-4 py-1.5 rounded-sm hover:bg-inkSoft transition-colors"
              >
                Sign up
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  )
}

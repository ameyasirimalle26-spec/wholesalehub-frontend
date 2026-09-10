import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  function handleLogout() { logout(); navigate('/') }

  return (
    <header className="site-nav">
      <div className="max-w-6xl mx-auto px-6 h-[76px] flex items-center justify-between gap-6">
        <Link to="/" className="brand-mark"><span>W</span>WHOLESALE<span className="brand-accent">HUB</span></Link>
        <nav className="nav-links">
          <Link to="/">Browse</Link>
          {user?.role === 'BUYER' && <><Link to="/my-inquiries">Inquiries</Link><Link to="/my-orders">Orders</Link></>}
          {user?.role === 'SELLER' && <Link to="/seller/dashboard">Dashboard</Link>}
          {user?.role === 'ADMIN' && <Link to="/admin/dashboard">Admin</Link>}
        </nav>
        <div className="nav-account">
          {user ? (
            <><span className="user-pill">{user.name} · {user.role}</span><button onClick={handleLogout}>Log out</button></>
          ) : (
            <><Link to="/login">Log in</Link><Link to="/signup" className="nav-cta">Get started <span>↗</span></Link></>
          )}
        </div>
      </div>
    </header>
  )
}

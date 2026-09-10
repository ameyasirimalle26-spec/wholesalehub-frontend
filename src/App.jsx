import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Browse from './pages/Browse'
import ProductDetail from './pages/ProductDetail'
import Login from './pages/Login'
import Signup from './pages/Signup'
import MyInquiries from './pages/MyInquiries'
import MyOrders from './pages/MyOrders'
import SellerDashboard from './pages/seller/SellerDashboard'
import AdminDashboard from './pages/admin/AdminDashboard'
import Global3DGuide from './components/Global3DGuide'

export default function App() {
  return (
    <div className="min-h-screen bg-paper font-body">
      <Navbar />
      <div className="site-content">
      <Routes>
        <Route path="/" element={<Browse />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/my-inquiries" element={<MyInquiries />} />
        <Route path="/my-orders" element={<MyOrders />} />
        <Route path="/seller/dashboard" element={<SellerDashboard />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
      </Routes>
      </div>
      <Global3DGuide />
    </div>
  )
}

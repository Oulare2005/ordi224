import { Routes, Route, Navigate } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import { CartProvider } from './context/CartContext'
import { WishlistProvider } from './context/WishlistContext'
import { ToastProvider } from './context/ToastContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsApp from './components/WhatsApp'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Checkout from './pages/Checkout'
import OrderConfirmation from './pages/OrderConfirmation'
import OrderTracking from './pages/OrderTracking'
import Wishlist from './pages/Wishlist'
import About from './pages/About'
import Contact from './pages/Contact'
import FAQ from './pages/FAQ'
import AdminLogin from './pages/admin/Login'
import AdminDashboard from './pages/admin/Dashboard'
import AdminProductsList from './pages/admin/ProductsList'
import AdminProductForm from './pages/admin/ProductForm'
import AdminOrdersList from './pages/admin/OrdersList'
import AdminClients from './pages/admin/Clients'
import AdminInventory from './pages/admin/Inventory'
import AdminSettings from './pages/admin/Settings'

function RequireAuth({ children }) {
  return localStorage.getItem('adminToken') ? children : <Navigate to="/admin/login" replace />
}

function PublicLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
      <WhatsApp />
    </>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <WishlistProvider>
        <CartProvider>
          <ScrollToTop />
          <Routes>
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<RequireAuth><AdminDashboard /></RequireAuth>} />
            <Route path="/admin/products" element={<RequireAuth><AdminProductsList /></RequireAuth>} />
            <Route path="/admin/products/new" element={<RequireAuth><AdminProductForm /></RequireAuth>} />
            <Route path="/admin/products/:id/edit" element={<RequireAuth><AdminProductForm /></RequireAuth>} />
            <Route path="/admin/orders" element={<RequireAuth><AdminOrdersList /></RequireAuth>} />
            <Route path="/admin/clients" element={<RequireAuth><AdminClients /></RequireAuth>} />
            <Route path="/admin/inventaire" element={<RequireAuth><AdminInventory /></RequireAuth>} />
            <Route path="/admin/parametres" element={<RequireAuth><AdminSettings /></RequireAuth>} />

            <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
            <Route path="/produits" element={<PublicLayout><Products /></PublicLayout>} />
            <Route path="/produits/:id" element={<PublicLayout><ProductDetail /></PublicLayout>} />
            <Route path="/commande" element={<PublicLayout><Checkout /></PublicLayout>} />
            <Route path="/confirmation/:id" element={<PublicLayout><OrderConfirmation /></PublicLayout>} />
            <Route path="/suivi-commande" element={<PublicLayout><OrderTracking /></PublicLayout>} />
            <Route path="/favoris" element={<PublicLayout><Wishlist /></PublicLayout>} />
            <Route path="/a-propos" element={<PublicLayout><About /></PublicLayout>} />
            <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />
            <Route path="/faq" element={<PublicLayout><FAQ /></PublicLayout>} />
          </Routes>
        </CartProvider>
      </WishlistProvider>
    </ToastProvider>
  )
}

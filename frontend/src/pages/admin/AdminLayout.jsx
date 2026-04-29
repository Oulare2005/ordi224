import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import axios from 'axios'

const NAV = [
  {
    path: '/admin', exact: true, label: 'Tableau de bord',
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
  },
  {
    path: '/admin/products', label: 'Produits',
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14"/><path d="M8 21h8M12 17v4"/></svg>
  },
  {
    path: '/admin/orders', label: 'Commandes', badge: 'pending',
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
  },
  {
    path: '/admin/clients', label: 'Clients',
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
  },
  {
    path: '/admin/inventaire', label: 'Inventaire', badge: 'lowstock',
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
  },
  {
    path: '/admin/parametres', label: 'Paramètres',
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
  },
]

export default function AdminLayout({ children }) {
  const location = useLocation()
  const navigate = useNavigate()
  const [badges, setBadges] = useState({ pending: 0, lowstock: 0 })

  useEffect(() => {
    const headers = { Authorization: `Bearer ${localStorage.getItem('adminToken')}` }
    axios.get('/api/orders', { headers })
      .then(r => setBadges(b => ({ ...b, pending: r.data.filter(o => o.status === 'PENDING').length })))
      .catch(() => {})
    axios.get('/api/products')
      .then(r => setBadges(b => ({ ...b, lowstock: r.data.filter(p => p.stock <= 3).length })))
      .catch(() => {})
  }, [location.pathname])

  const logout = () => {
    localStorage.removeItem('adminToken')
    navigate('/admin/login')
  }

  return (
    <div className="min-h-screen bg-surface flex">
      <aside className="w-60 bg-dark flex flex-col flex-shrink-0">
        {/* Brand */}
        <div className="px-6 py-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <img src="/logo.jpeg" alt="logo" className="w-8 h-8 object-cover flex-shrink-0" />
            <div>
              <p className="font-black text-xs uppercase tracking-widest text-white leading-none">Bill Tech</p>
              <p className="font-black text-xs uppercase tracking-widest text-primary-400 leading-none">Info</p>
            </div>
          </div>
          <p className="text-[9px] uppercase tracking-[0.3em] text-primary-500 mt-3">Administration</p>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4">
          {NAV.map(item => {
            const active = item.exact ? location.pathname === item.path : location.pathname.startsWith(item.path)
            const badgeCount = item.badge ? badges[item.badge] : 0
            return (
              <Link key={item.path} to={item.path}
                className={`flex items-center justify-between gap-3 px-6 py-3 text-[11px] font-bold uppercase tracking-widest transition-colors ${
                  active ? 'bg-white/10 text-white' : 'text-primary-400 hover:text-white hover:bg-white/5'
                }`}>
                <span className="flex items-center gap-3">
                  <span className="flex-shrink-0">{item.icon}</span>
                  {item.label}
                </span>
                {badgeCount > 0 && (
                  <span className="bg-red-500 text-white text-[9px] font-black min-w-[18px] h-[18px] flex items-center justify-center px-1">
                    {badgeCount}
                  </span>
                )}
              </Link>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="border-t border-white/10 py-4">
          <Link to="/" target="_blank"
            className="flex items-center gap-3 px-6 py-3 text-[11px] font-bold uppercase tracking-widest text-primary-400 hover:text-white transition-colors">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            Voir le site
          </Link>
          <button onClick={logout}
            className="w-full flex items-center gap-3 px-6 py-3 text-[11px] font-bold uppercase tracking-widest text-primary-400 hover:text-red-400 transition-colors">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
            Déconnexion
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-auto p-8">
        {children}
      </main>
    </div>
  )
}

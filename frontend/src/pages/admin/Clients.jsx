import { useState, useEffect } from 'react'
import axios from 'axios'
import AdminLayout from './AdminLayout'

const fmt = (n) => new Intl.NumberFormat('fr-FR').format(n) + ' GNF'

export default function AdminClients() {
  const [clients, setClients] = useState([])
  const [search, setSearch] = useState('')
  const [expanded, setExpanded] = useState(null)

  useEffect(() => {
    const headers = { Authorization: `Bearer ${localStorage.getItem('adminToken')}` }
    axios.get('/api/orders', { headers }).then(r => {
      const map = {}
      r.data.forEach(order => {
        const key = order.phone
        if (!map[key]) {
          map[key] = {
            name: order.customerName,
            phone: order.phone,
            email: order.email,
            orders: [],
            totalSpent: 0,
            lastOrder: order.createdAt,
          }
        }
        map[key].orders.push(order)
        if (order.status !== 'CANCELLED') map[key].totalSpent += order.total
        if (new Date(order.createdAt) > new Date(map[key].lastOrder)) {
          map[key].lastOrder = order.createdAt
        }
      })
      setClients(Object.values(map).sort((a, b) => b.totalSpent - a.totalSpent))
    })
  }, [])

  const filtered = clients.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search)
  )

  const STATUS_CLS = {
    PENDING: 'bg-yellow-100 text-yellow-700', CONFIRMED: 'bg-blue-100 text-blue-700',
    READY: 'bg-purple-100 text-purple-700', COMPLETED: 'bg-green-100 text-green-700',
    CANCELLED: 'bg-red-100 text-red-700',
  }
  const STATUS_LABELS = {
    PENDING: 'En attente', CONFIRMED: 'Confirmé', READY: 'Prêt',
    COMPLETED: 'Complété', CANCELLED: 'Annulé',
  }

  return (
    <AdminLayout>
      <div className="flex items-start justify-between mb-8">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted mb-1">Base de données</p>
          <h1 className="text-2xl font-black text-dark tracking-tight">Clients</h1>
          <p className="text-xs text-muted mt-1">{clients.length} client(s)</p>
        </div>
      </div>

      {/* Search */}
      <div className="flex border border-primary-200 focus-within:border-dark transition-colors mb-6 max-w-sm">
        <input type="text" placeholder="Rechercher un client…" value={search} onChange={e => setSearch(e.target.value)}
          className="px-4 py-2.5 text-sm outline-none bg-white flex-1 text-dark placeholder-primary-300" />
        <div className="px-4 flex items-center text-muted">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.35-4.35"/></svg>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Total clients', value: clients.length },
          { label: 'CA total', value: fmt(clients.reduce((s, c) => s + c.totalSpent, 0)) },
          { label: 'Panier moyen', value: clients.length ? fmt(Math.round(clients.reduce((s, c) => s + c.totalSpent, 0) / clients.reduce((s, c) => s + c.orders.length, 0) || 0)) : '—' },
        ].map(s => (
          <div key={s.label} className="bg-white border border-primary-100 p-5">
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted mb-2">{s.label}</p>
            <p className="text-xl font-black text-dark">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white border border-primary-100">
        <table className="w-full">
          <thead className="border-b border-primary-100">
            <tr>
              {['Client', 'Téléphone', 'Commandes', 'Total dépensé', 'Dernière commande', ''].map(h => (
                <th key={h} className="px-5 py-3 text-left text-[10px] font-bold uppercase tracking-widest text-muted">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-primary-50">
            {filtered.length === 0 ? (
              <tr><td colSpan={6} className="text-center py-16 text-primary-400 text-xs uppercase tracking-widest">Aucun client trouvé</td></tr>
            ) : filtered.map((c, i) => (
              <>
                <tr key={c.phone} className="hover:bg-surface transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-dark text-white text-[11px] font-black flex items-center justify-center flex-shrink-0">
                        {c.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-dark">{c.name}</p>
                        {c.email && <p className="text-[10px] text-muted">{c.email}</p>}
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <a href={`tel:${c.phone}`} className="text-xs font-semibold text-dark hover:text-primary-500 transition-colors">{c.phone}</a>
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-xs font-black text-dark">{c.orders.length}</span>
                    <span className="text-[10px] text-muted ml-1">commande(s)</span>
                  </td>
                  <td className="px-5 py-4 text-xs font-black text-dark">{fmt(c.totalSpent)}</td>
                  <td className="px-5 py-4 text-[10px] text-muted">
                    {new Date(c.lastOrder).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })}
                  </td>
                  <td className="px-5 py-4">
                    <button onClick={() => setExpanded(expanded === c.phone ? null : c.phone)}
                      className="text-[10px] font-bold uppercase tracking-widest border border-primary-200 px-3 py-1.5 text-dark hover:bg-surface transition-colors">
                      {expanded === c.phone ? 'Masquer' : 'Historique'}
                    </button>
                  </td>
                </tr>
                {expanded === c.phone && (
                  <tr key={`${c.phone}-detail`}>
                    <td colSpan={6} className="px-5 py-4 bg-surface border-b border-primary-100">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-muted mb-3">Historique des commandes</p>
                      <div className="space-y-2">
                        {c.orders.map(o => (
                          <div key={o.id} className="flex items-center justify-between bg-white border border-primary-100 px-4 py-3">
                            <div className="flex items-center gap-4">
                              <span className="font-mono text-xs text-muted">#{String(o.id).padStart(4,'0')}</span>
                              <span className="text-xs text-dark">{o.items.length} article(s)</span>
                              <span className="text-[10px] text-muted">{new Date(o.createdAt).toLocaleDateString('fr-FR')}</span>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${STATUS_CLS[o.status] || STATUS_CLS.PENDING}`}>
                                {STATUS_LABELS[o.status] || o.status}
                              </span>
                              <span className="text-xs font-black text-dark">{fmt(o.total)}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  )
}

import { useState, useEffect } from 'react'
import axios from 'axios'
import AdminLayout from './AdminLayout'

const fmt = (n) => new Intl.NumberFormat('fr-FR').format(n) + ' GNF'

const STATUS = {
  PENDING:   { label: 'En attente',        cls: 'bg-yellow-100 text-yellow-700' },
  CONFIRMED: { label: 'Confirmé',          cls: 'bg-blue-100 text-blue-700' },
  READY:     { label: 'Prêt à récupérer', cls: 'bg-purple-100 text-purple-700' },
  COMPLETED: { label: 'Complété',          cls: 'bg-green-100 text-green-700' },
  CANCELLED: { label: 'Annulé',            cls: 'bg-red-100 text-red-700' },
}

export default function AdminOrdersList() {
  const [orders, setOrders] = useState([])
  const [expanded, setExpanded] = useState(null)

  const fetchOrders = () => {
    const headers = { Authorization: `Bearer ${localStorage.getItem('adminToken')}` }
    axios.get('/api/orders', { headers }).then(r => setOrders(r.data))
  }

  useEffect(() => { fetchOrders() }, [])

  const updateStatus = async (id, status) => {
    const headers = { Authorization: `Bearer ${localStorage.getItem('adminToken')}` }
    await axios.put(`/api/orders/${id}/status`, { status }, { headers })
    fetchOrders()
  }

  const exportCSV = () => {
    const rows = [['ID','Client','Téléphone','Total','Statut','Date']]
    orders.forEach(o => rows.push([
      `#${String(o.id).padStart(4,'0')}`,
      o.customerName, o.phone,
      o.total,
      STATUS[o.status]?.label || o.status,
      new Date(o.createdAt).toLocaleDateString('fr-FR')
    ]))
    const csv = rows.map(r => r.join(';')).join('\n')
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a'); a.href = url; a.download = 'commandes.csv'; a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <AdminLayout>
      <div className="flex items-start justify-between mb-8">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted mb-1">Gestion</p>
          <h1 className="text-2xl font-black text-dark tracking-tight">Commandes</h1>
          <p className="text-xs text-muted mt-1">{orders.length} commande(s)</p>
        </div>
        {orders.length > 0 && (
          <button onClick={exportCSV} className="btn btn-outline btn-sm flex items-center gap-2">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Exporter CSV
          </button>
        )}
      </div>

      <div className="space-y-3">
        {orders.length === 0 ? (
          <div className="text-center py-24 bg-white border border-primary-100">
            <svg className="w-10 h-10 mx-auto mb-4 text-primary-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            <p className="text-sm font-bold uppercase tracking-widest text-primary-400">Aucune commande pour l'instant</p>
          </div>
        ) : orders.map(order => {
          const s = STATUS[order.status] || STATUS.PENDING
          return (
            <div key={order.id} className="bg-white border border-primary-100 overflow-hidden">
              <div className="p-5 flex flex-wrap items-center gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap mb-1">
                    <span className="font-mono font-black text-sm text-dark">#{String(order.id).padStart(4,'0')}</span>
                    <span className={`px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${s.cls}`}>{s.label}</span>
                  </div>
                  <p className="text-xs font-semibold text-dark">{order.customerName}</p>
                  <p className="text-[10px] text-muted">{order.phone}</p>
                  <p className="text-[10px] text-muted mt-1">
                    {new Date(order.createdAt).toLocaleDateString('fr-FR', {
                      day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
                    })}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-black text-dark">{fmt(order.total)}</p>
                  <p className="text-[10px] text-muted uppercase tracking-wider">{order.items.length} article(s)</p>
                </div>
                <div className="flex gap-2 flex-wrap">
                  <select value={order.status} onChange={e => updateStatus(order.id, e.target.value)}
                    className="border border-primary-200 px-3 py-2 text-xs text-dark bg-white focus:outline-none focus:border-dark transition-colors">
                    {Object.entries(STATUS).map(([key, val]) => (
                      <option key={key} value={key}>{val.label}</option>
                    ))}
                  </select>
                  <button onClick={() => setExpanded(expanded === order.id ? null : order.id)}
                    className="border border-primary-200 px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-dark hover:bg-surface transition-colors">
                    {expanded === order.id ? 'Masquer' : 'Détails'}
                  </button>
                </div>
              </div>

              {expanded === order.id && (
                <div className="border-t border-primary-100 p-5">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted mb-4">Articles commandés</p>
                  <div className="space-y-3">
                    {order.items.map(item => (
                      <div key={item.id} className="flex items-center gap-4 border border-primary-100 p-3">
                        <img src={item.product.image} alt={item.product.name} className="w-12 h-12 object-cover flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-dark">{item.product.name}</p>
                          <p className="text-[10px] text-muted mt-0.5">Qté : {item.quantity} · {fmt(item.price)} / unité</p>
                        </div>
                        <p className="text-xs font-black text-dark">{fmt(item.price * item.quantity)}</p>
                      </div>
                    ))}
                  </div>
                  {order.note && (
                    <div className="mt-3 border border-primary-100 px-4 py-3">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-muted mb-1">Note</p>
                      <p className="text-xs text-dark">{order.note}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </AdminLayout>
  )
}

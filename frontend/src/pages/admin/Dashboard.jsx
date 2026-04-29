import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import AdminLayout from './AdminLayout'

const fmt = (n) => new Intl.NumberFormat('fr-FR').format(n) + ' GNF'
const fmtShort = (n) => n >= 1000000 ? (n / 1000000).toFixed(1) + 'M' : n >= 1000 ? (n / 1000).toFixed(0) + 'k' : n

const STATUS_COLORS = {
  PENDING: '#f59e0b', CONFIRMED: '#3b82f6', READY: '#8b5cf6', COMPLETED: '#22c55e', CANCELLED: '#ef4444'
}
const STATUS_LABELS = {
  PENDING: 'En attente', CONFIRMED: 'Confirmé', READY: 'Prêt', COMPLETED: 'Complété', CANCELLED: 'Annulé'
}

export default function AdminDashboard() {
  const [stats, setStats] = useState({ products: 0, orders: 0, revenue: 0, pending: 0 })
  const [chartData, setChartData] = useState({ monthlyData: [], statusData: [] })
  const [recentOrders, setRecentOrders] = useState([])

  useEffect(() => {
    const headers = { Authorization: `Bearer ${localStorage.getItem('adminToken')}` }

    axios.get('/api/products').then(r => {
      setStats(s => ({ ...s, products: r.data.length }))
    })

    axios.get('/api/orders', { headers }).then(r => {
      const orders = r.data
      setStats(s => ({
        ...s,
        orders: orders.length,
        revenue: orders.filter(o => o.status !== 'CANCELLED').reduce((sum, o) => sum + o.total, 0),
        pending: orders.filter(o => o.status === 'PENDING').length,
      }))
      setRecentOrders(orders.slice(0, 5))
    })

    axios.get('/api/stats', { headers }).then(r => {
      setChartData(r.data)
    }).catch(() => {})
  }, [])

  const STATUS_CLS = {
    PENDING: 'bg-yellow-100 text-yellow-700', CONFIRMED: 'bg-blue-100 text-blue-700',
    READY: 'bg-purple-100 text-purple-700', COMPLETED: 'bg-green-100 text-green-700',
    CANCELLED: 'bg-red-100 text-red-700'
  }

  return (
    <AdminLayout>
      <div className="mb-8">
        <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted mb-1">Bill Tech Info</p>
        <h1 className="text-2xl font-black text-dark tracking-tight">Tableau de bord</h1>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Produits', value: stats.products, link: '/admin/products', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14"/><path d="M8 21h8M12 17v4"/></svg> },
          { label: 'Commandes', value: stats.orders, link: '/admin/orders', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/></svg> },
          { label: 'En attente', value: stats.pending, link: '/admin/orders', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> },
          { label: 'Revenus totaux', value: fmt(stats.revenue), large: true, icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg> },
        ].map(s => (
          <div key={s.label} className="bg-white border border-primary-100 p-6">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted">{s.label}</p>
              <span className="text-muted">{s.icon}</span>
            </div>
            <p className={`font-black text-dark ${s.large ? 'text-base' : 'text-3xl'}`}>{s.value}</p>
            {s.link && (
              <Link to={s.link} className="text-[10px] font-bold uppercase tracking-widest text-muted hover:text-dark border-b border-transparent hover:border-dark transition-all mt-2 inline-block">
                Voir →
              </Link>
            )}
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
        {/* Revenue chart */}
        <div className="xl:col-span-2 bg-white border border-primary-100 p-6">
          <p className="text-[10px] font-bold uppercase tracking-widest text-muted mb-1">Évolution</p>
          <h3 className="text-sm font-black text-dark mb-6">Revenus mensuels</h3>
          {chartData.monthlyData.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={chartData.monthlyData}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#111111" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#111111" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#737373' }} />
                <YAxis tickFormatter={fmtShort} tick={{ fontSize: 10, fill: '#737373' }} />
                <Tooltip formatter={(v) => fmt(v)} labelStyle={{ fontSize: 11 }} contentStyle={{ fontSize: 11, border: '1px solid #f0f0f0' }} />
                <Area type="monotone" dataKey="revenus" stroke="#111111" strokeWidth={2} fill="url(#rev)" name="Revenus" />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-48 flex items-center justify-center text-primary-300 text-xs uppercase tracking-widest">Pas encore de données</div>
          )}
        </div>

        {/* Status pie */}
        <div className="bg-white border border-primary-100 p-6">
          <p className="text-[10px] font-bold uppercase tracking-widest text-muted mb-1">Répartition</p>
          <h3 className="text-sm font-black text-dark mb-4">Statuts commandes</h3>
          {chartData.statusData.length > 0 ? (
            <>
              <ResponsiveContainer width="100%" height={140}>
                <PieChart>
                  <Pie data={chartData.statusData} cx="50%" cy="50%" innerRadius={40} outerRadius={65} dataKey="value" paddingAngle={2}>
                    {chartData.statusData.map((entry, i) => (
                      <Cell key={i} fill={STATUS_COLORS[entry.name] || '#d4d4d4'} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v, n) => [v, STATUS_LABELS[n] || n]} contentStyle={{ fontSize: 11, border: '1px solid #f0f0f0' }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-1.5 mt-3">
                {chartData.statusData.map(d => (
                  <div key={d.name} className="flex items-center justify-between text-[10px]">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5" style={{ background: STATUS_COLORS[d.name] || '#d4d4d4' }} />
                      <span className="text-muted uppercase tracking-wider font-bold">{STATUS_LABELS[d.name] || d.name}</span>
                    </div>
                    <span className="font-black text-dark">{d.value}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="h-48 flex items-center justify-center text-primary-300 text-xs uppercase tracking-widest">Pas encore de données</div>
          )}
        </div>
      </div>

      {/* Orders chart */}
      <div className="bg-white border border-primary-100 p-6 mb-6">
        <p className="text-[10px] font-bold uppercase tracking-widest text-muted mb-1">Volume</p>
        <h3 className="text-sm font-black text-dark mb-6">Commandes par mois</h3>
        {chartData.monthlyData.length > 0 ? (
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={chartData.monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#737373' }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 10, fill: '#737373' }} />
              <Tooltip contentStyle={{ fontSize: 11, border: '1px solid #f0f0f0' }} />
              <Bar dataKey="commandes" fill="#111111" name="Commandes" radius={[2,2,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-36 flex items-center justify-center text-primary-300 text-xs uppercase tracking-widest">Pas encore de données</div>
        )}
      </div>

      {/* Recent orders */}
      <div className="bg-white border border-primary-100">
        <div className="flex items-center justify-between px-6 py-5 border-b border-primary-100">
          <h2 className="text-sm font-black uppercase tracking-widest text-dark">Commandes récentes</h2>
          <Link to="/admin/orders" className="text-[10px] font-bold uppercase tracking-widest text-muted hover:text-dark transition-colors">Voir tout →</Link>
        </div>
        {recentOrders.length === 0 ? (
          <p className="text-center py-16 text-primary-400 text-sm">Aucune commande pour l'instant</p>
        ) : (
          <table className="w-full">
            <thead className="border-b border-primary-100">
              <tr>
                {['N°', 'Client', 'Total', 'Statut'].map(h => (
                  <th key={h} className="px-6 py-3 text-left text-[10px] font-bold uppercase tracking-widest text-muted">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-primary-50">
              {recentOrders.map(order => (
                <tr key={order.id} className="hover:bg-surface transition-colors">
                  <td className="px-6 py-4 font-mono text-xs text-muted">#{String(order.id).padStart(4,'0')}</td>
                  <td className="px-6 py-4">
                    <p className="text-xs font-semibold text-dark">{order.customerName}</p>
                    <p className="text-[10px] text-muted">{order.phone}</p>
                  </td>
                  <td className="px-6 py-4 text-xs font-black text-dark">{fmt(order.total)}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${STATUS_CLS[order.status] || STATUS_CLS.PENDING}`}>
                      {STATUS_LABELS[order.status] || order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </AdminLayout>
  )
}

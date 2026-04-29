import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import AdminLayout from './AdminLayout'

const fmt = (n) => new Intl.NumberFormat('fr-FR').format(n) + ' GNF'

export default function AdminInventory() {
  const [products, setProducts] = useState([])
  const [editing, setEditing] = useState({})
  const [saving, setSaving] = useState(null)

  const fetchProducts = () =>
    axios.get('/api/products').then(r =>
      setProducts(r.data.sort((a, b) => a.stock - b.stock))
    )

  useEffect(() => { fetchProducts() }, [])

  const updateStock = async (id) => {
    const newStock = Number(editing[id])
    if (isNaN(newStock) || newStock < 0) return
    setSaving(id)
    const headers = { Authorization: `Bearer ${localStorage.getItem('adminToken')}` }
    const product = products.find(p => p.id === id)
    await axios.put(`/api/products/${id}`, { ...product, stock: newStock }, { headers })
    setEditing(e => { const n = { ...e }; delete n[id]; return n })
    setSaving(null)
    fetchProducts()
  }

  const outOfStock = products.filter(p => p.stock === 0)
  const lowStock = products.filter(p => p.stock > 0 && p.stock <= 3)
  const inStock = products.filter(p => p.stock > 3)

  return (
    <AdminLayout>
      <div className="mb-8">
        <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted mb-1">Gestion</p>
        <h1 className="text-2xl font-black text-dark tracking-tight">Inventaire</h1>
        <p className="text-xs text-muted mt-1">{products.length} produit(s)</p>
      </div>

      {/* Alert badges */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-white border border-red-200 p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-red-500 mb-2">Rupture de stock</p>
          <p className="text-3xl font-black text-dark">{outOfStock.length}</p>
          <p className="text-[10px] text-muted mt-1">produit(s)</p>
        </div>
        <div className="bg-white border border-yellow-200 p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-yellow-600 mb-2">Stock faible (≤3)</p>
          <p className="text-3xl font-black text-dark">{lowStock.length}</p>
          <p className="text-[10px] text-muted mt-1">produit(s)</p>
        </div>
        <div className="bg-white border border-green-200 p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-green-600 mb-2">En stock</p>
          <p className="text-3xl font-black text-dark">{inStock.length}</p>
          <p className="text-[10px] text-muted mt-1">produit(s)</p>
        </div>
      </div>

      {/* Alerts */}
      {outOfStock.length > 0 && (
        <div className="border border-red-200 bg-red-50 px-5 py-4 mb-4 flex items-start gap-3">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" className="flex-shrink-0 mt-0.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-red-600 mb-1">Attention — Rupture de stock</p>
            <p className="text-xs text-red-500">{outOfStock.map(p => p.name).join(', ')}</p>
          </div>
        </div>
      )}
      {lowStock.length > 0 && (
        <div className="border border-yellow-200 bg-yellow-50 px-5 py-4 mb-6 flex items-start gap-3">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ca8a04" strokeWidth="2" className="flex-shrink-0 mt-0.5"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-yellow-700 mb-1">Stock faible</p>
            <p className="text-xs text-yellow-600">{lowStock.map(p => `${p.name} (${p.stock} restant${p.stock > 1 ? 's' : ''})`).join(', ')}</p>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="bg-white border border-primary-100">
        <table className="w-full">
          <thead className="border-b border-primary-100">
            <tr>
              {['Produit', 'Catégorie', 'Prix', 'Stock actuel', 'Modifier le stock', ''].map(h => (
                <th key={h} className="px-5 py-3 text-left text-[10px] font-bold uppercase tracking-widest text-muted">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-primary-50">
            {products.map(p => {
              const isEditing = editing[p.id] !== undefined
              return (
                <tr key={p.id} className={`transition-colors ${p.stock === 0 ? 'bg-red-50' : p.stock <= 3 ? 'bg-yellow-50' : 'hover:bg-surface'}`}>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <img src={p.image} alt={p.name} className="w-10 h-10 object-cover border border-primary-100 flex-shrink-0" />
                      <span className="text-xs font-semibold text-dark">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-xs text-muted">{p.category}</td>
                  <td className="px-5 py-4 text-xs font-black text-dark">{fmt(p.price)}</td>
                  <td className="px-5 py-4">
                    <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                      p.stock === 0 ? 'bg-red-100 text-red-600' :
                      p.stock <= 3 ? 'bg-yellow-100 text-yellow-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {p.stock === 0 ? 'Rupture' : `${p.stock} en stock`}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <input type="number" min="0"
                        value={isEditing ? editing[p.id] : p.stock}
                        onChange={e => setEditing(prev => ({ ...prev, [p.id]: e.target.value }))}
                        onFocus={() => !isEditing && setEditing(prev => ({ ...prev, [p.id]: String(p.stock) }))}
                        className="border border-primary-200 px-3 py-1.5 text-xs text-dark w-20 focus:outline-none focus:border-dark transition-colors" />
                      {isEditing && (
                        <button onClick={() => updateStock(p.id)} disabled={saving === p.id}
                          className="text-[10px] font-bold uppercase tracking-wider bg-dark text-white px-3 py-1.5 hover:bg-primary-700 transition-colors disabled:opacity-50">
                          {saving === p.id ? '…' : 'Sauv.'}
                        </button>
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <Link to={`/admin/products/${p.id}/edit`}
                      className="text-[10px] font-bold uppercase tracking-wider border border-primary-200 px-3 py-1.5 text-dark hover:bg-surface transition-colors">
                      Éditer
                    </Link>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  )
}

import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import AdminLayout from './AdminLayout'

const fmt = (n) => new Intl.NumberFormat('fr-FR').format(n) + ' GNF'

export default function AdminProductsList() {
  const [products, setProducts] = useState([])

  const fetchProducts = () => axios.get('/api/products').then(r => setProducts(r.data))

  useEffect(() => { fetchProducts() }, [])

  const deleteProduct = async (id, name) => {
    if (!confirm(`Supprimer "${name}" ?`)) return
    const headers = { Authorization: `Bearer ${localStorage.getItem('adminToken')}` }
    await axios.delete(`/api/products/${id}`, { headers })
    fetchProducts()
  }

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted mb-1">Catalogue</p>
          <h1 className="text-2xl font-black text-dark tracking-tight">Produits</h1>
          <p className="text-xs text-muted mt-1">{products.length} produit(s)</p>
        </div>
        <Link to="/admin/products/new" className="btn btn-primary">
          + Nouveau produit
        </Link>
      </div>

      <div className="bg-white border border-primary-100 overflow-hidden">
        <table className="w-full">
          <thead className="border-b border-primary-100">
            <tr className="text-left">
              {['Produit', 'Catégorie', 'Prix', 'Stock', 'Vedette', 'Actions'].map(h => (
                <th key={h} className="px-5 py-3 text-[10px] font-bold uppercase tracking-widest text-muted">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-primary-50">
            {products.map(p => (
              <tr key={p.id} className="hover:bg-surface transition-colors">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <img src={p.image} alt={p.name} className="w-11 h-11 object-cover flex-shrink-0 border border-primary-100" />
                    <span className="text-xs font-semibold text-dark">{p.name}</span>
                  </div>
                </td>
                <td className="px-5 py-4 text-xs text-muted">{p.category}</td>
                <td className="px-5 py-4 text-xs font-black text-dark">{fmt(p.price)}</td>
                <td className="px-5 py-4">
                  <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                    p.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'
                  }`}>
                    {p.stock > 0 ? `${p.stock} en stock` : 'Rupture'}
                  </span>
                </td>
                <td className="px-5 py-4">
                  {p.featured
                    ? <span className="text-[10px] font-bold uppercase tracking-wider text-yellow-600 bg-yellow-50 px-2.5 py-1">Vedette</span>
                    : <span className="text-muted">—</span>}
                </td>
                <td className="px-5 py-4">
                  <div className="flex gap-2">
                    <Link to={`/admin/products/${p.id}/edit`}
                      className="text-[10px] font-bold uppercase tracking-wider border border-primary-200 px-3 py-1.5 text-dark hover:bg-primary-50 transition-colors">
                      Modifier
                    </Link>
                    <button onClick={() => deleteProduct(p.id, p.name)}
                      className="text-[10px] font-bold uppercase tracking-wider border border-red-200 px-3 py-1.5 text-red-500 hover:bg-red-50 transition-colors">
                      Suppr.
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  )
}

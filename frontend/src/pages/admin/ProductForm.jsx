import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import AdminLayout from './AdminLayout'

const CATEGORIES = ['PC Gaming', 'Laptop', 'PC Bureau']

export default function AdminProductForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = Boolean(id)
  const [form, setForm] = useState({
    name: '', description: '', price: '', image: '', category: 'Laptop', stock: '', featured: false
  })
  const [imageFile, setImageFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (isEdit) {
      axios.get(`/api/products/${id}`).then(r => {
        const p = r.data
        setForm({ ...p, price: String(p.price), stock: String(p.stock) })
      })
    }
  }, [id])

  const set = (field) => (e) => setForm(p => ({ ...p, [field]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const headers = { Authorization: `Bearer ${localStorage.getItem('adminToken')}` }

    try {
      let imageUrl = form.image
      if (imageFile) {
        const fd = new FormData()
        fd.append('image', imageFile)
        const { data } = await axios.post('/api/upload', fd, {
          headers: { ...headers, 'Content-Type': 'multipart/form-data' }
        })
        imageUrl = data.url
      }

      const payload = { ...form, image: imageUrl, price: Number(form.price), stock: Number(form.stock) }

      if (isEdit) {
        await axios.put(`/api/products/${id}`, payload, { headers })
      } else {
        await axios.post('/api/products', payload, { headers })
      }

      navigate('/admin/products')
    } catch (err) {
      setError(err.response?.data?.message || 'Une erreur est survenue')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AdminLayout>
      <div className="max-w-2xl">
        <div className="mb-8">
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted mb-1">Catalogue</p>
          <h1 className="text-2xl font-black text-dark tracking-tight">
            {isEdit ? 'Modifier le produit' : 'Nouveau produit'}
          </h1>
        </div>

        {error && (
          <p className="border border-red-200 bg-red-50 text-red-600 px-4 py-3 text-xs mb-6">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="bg-white border border-primary-100 p-8 space-y-5">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-muted mb-2">Nom du produit *</label>
            <input type="text" required value={form.name} onChange={set('name')} className="input w-full" />
          </div>
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-muted mb-2">Description *</label>
            <textarea required value={form.description} onChange={set('description')}
              className="input w-full h-28 resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-muted mb-2">Prix (GNF) *</label>
              <input type="number" required min="0" value={form.price} onChange={set('price')} className="input w-full" />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-muted mb-2">Stock *</label>
              <input type="number" required min="0" value={form.stock} onChange={set('stock')} className="input w-full" />
            </div>
          </div>
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-muted mb-2">Catégorie</label>
            <select value={form.category} onChange={set('category')} className="input w-full">
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-muted mb-2">Image</label>
            <input type="file" accept="image/*" onChange={e => setImageFile(e.target.files[0])}
              className="input w-full" />
            {form.image && !imageFile && (
              <img src={form.image} alt="actuelle" className="mt-3 w-20 h-20 object-cover border border-primary-100" />
            )}
          </div>
          <div className="flex items-center gap-3 py-2">
            <input type="checkbox" id="featured" checked={form.featured}
              onChange={e => setForm(p => ({ ...p, featured: e.target.checked }))}
              className="w-4 h-4 cursor-pointer" />
            <label htmlFor="featured" className="text-xs font-semibold text-dark cursor-pointer uppercase tracking-widest">
              Produit vedette (affiché sur l'accueil)
            </label>
          </div>
          <div className="flex gap-4 pt-2">
            <button type="submit" disabled={loading} className="btn btn-primary flex-1 py-3.5">
              {loading ? 'Enregistrement…' : isEdit ? 'Enregistrer' : 'Créer le produit'}
            </button>
            <button type="button" onClick={() => navigate('/admin/products')}
              className="btn btn-outline flex-1 py-3.5">
              Annuler
            </button>
          </div>
        </form>
      </div>
    </AdminLayout>
  )
}

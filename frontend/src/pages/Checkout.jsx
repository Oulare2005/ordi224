import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useCart } from '../context/CartContext'

const fmt = (n) => new Intl.NumberFormat('fr-FR').format(n) + ' GNF'

export default function Checkout() {
  const { items, total, clearCart } = useCart()
  const navigate = useNavigate()
  const [form, setForm] = useState({ customerName: '', phone: '', email: '', note: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  if (items.length === 0) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] py-24 px-4">
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-primary-300 mb-6">
        <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
      </svg>
      <p className="text-primary-400 font-bold uppercase tracking-widest text-sm mb-8">Votre panier est vide</p>
      <Link to="/produits" className="btn btn-primary btn-lg">Voir les produits</Link>
    </div>
  )

  const set = (field) => (e) => setForm(p => ({ ...p, [field]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const { data } = await axios.post('/api/orders', {
        ...form,
        items: items.map(i => ({ productId: i.id, quantity: i.quantity, price: i.price }))
      })
      clearCart()
      navigate(`/confirmation/${data.id}`)
    } catch (err) {
      setError(err.response?.data?.message || 'Une erreur est survenue. Réessayez.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Breadcrumb */}
      <div className="border-b border-primary-100 bg-surface">
        <div className="container-main py-4 flex items-center gap-2 text-[10px] uppercase tracking-widest text-muted">
          <Link to="/" className="hover:text-dark transition-colors">Accueil</Link>
          <span>/</span>
          <Link to="/produits" className="hover:text-dark transition-colors">Produits</Link>
          <span>/</span>
          <span className="text-dark font-semibold">Commande</span>
        </div>
      </div>

      <div className="container-main py-12">
        <div className="mb-10">
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted mb-2">Finaliser</p>
          <h1 className="section-title text-2xl sm:text-3xl">Votre commande</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-6">
            <div className="border border-primary-100 p-7 space-y-5">
              <h2 className="text-sm font-black uppercase tracking-widest text-dark">Vos informations</h2>

              {[
                { label: 'Nom complet', field: 'customerName', type: 'text', placeholder: 'Mamadou Diallo', required: true },
                { label: 'Numéro de téléphone', field: 'phone', type: 'tel', placeholder: '622 000 000', required: true },
                { label: 'Email (optionnel)', field: 'email', type: 'email', placeholder: 'email@exemple.com', required: false },
              ].map(({ label, field, type, placeholder, required }) => (
                <div key={field}>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-muted mb-2">{label}</label>
                  <input type={type} required={required} placeholder={placeholder}
                    value={form[field]} onChange={set(field)}
                    className="input w-full" />
                </div>
              ))}

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-muted mb-2">Note (optionnel)</label>
                <textarea placeholder="Instructions particulières…" value={form.note} onChange={set('note')}
                  className="input w-full h-24 resize-none" />
              </div>
            </div>

            {/* Pickup info */}
            <div className="border border-primary-100 divide-y divide-primary-100">
              {[
                { icon: '📍', label: 'Retrait en boutique', val: 'Nongo Carrefour Kofi, Conakry' },
                { icon: '📞', label: 'Téléphone', val: '622 83 61 71', href: 'tel:+224622836171' },
                { icon: '✉️', label: 'Email', val: 'billtechnongo@gmail.com', href: 'mailto:billtechnongo@gmail.com' },
              ].map(r => (
                <div key={r.label} className="flex items-center gap-4 px-5 py-4">
                  <span className="text-xl">{r.icon}</span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted">{r.label}</p>
                    {r.href
                      ? <a href={r.href} className="text-xs font-semibold text-dark hover:text-primary-500 transition-colors">{r.val}</a>
                      : <p className="text-xs font-semibold text-dark">{r.val}</p>}
                  </div>
                </div>
              ))}
              <div className="px-5 py-4">
                <p className="text-[11px] text-muted">Notre équipe vous appellera pour confirmer votre commande.</p>
              </div>
            </div>

            {error && (
              <p className="border border-red-200 bg-red-50 text-red-600 p-4 text-sm">{error}</p>
            )}

            <button type="submit" disabled={loading}
              className="btn btn-primary w-full py-4 text-sm">
              {loading ? 'Traitement en cours…' : 'Confirmer la commande'}
            </button>
          </form>

          {/* Summary */}
          <div className="lg:col-span-2">
            <div className="border border-primary-100 sticky top-24">
              <div className="px-6 py-5 border-b border-primary-100">
                <h2 className="text-sm font-black uppercase tracking-widest text-dark">Résumé</h2>
              </div>
              <div className="divide-y divide-primary-100">
                {items.map(item => (
                  <div key={item.id} className="flex gap-4 items-center px-6 py-4">
                    <img src={item.image} alt={item.name} className="w-14 h-14 object-cover flex-shrink-0 border border-primary-100" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-dark truncate">{item.name}</p>
                      <p className="text-[10px] text-muted uppercase tracking-wider mt-0.5">Qté : {item.quantity}</p>
                    </div>
                    <p className="text-xs font-black text-dark flex-shrink-0">{fmt(item.price * item.quantity)}</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-primary-100 px-6 py-5 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted">Total</span>
                <span className="text-xl font-black text-dark">{fmt(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

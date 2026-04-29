import { useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

const fmt = (n) => new Intl.NumberFormat('fr-FR').format(n) + ' GNF'

const STATUS_STEPS = ['PENDING', 'CONFIRMED', 'READY', 'COMPLETED']
const STATUS_INFO = {
  PENDING:   { label: 'En attente',        desc: 'Votre commande a été reçue et est en cours de traitement.' },
  CONFIRMED: { label: 'Confirmé',          desc: 'Votre commande est confirmée. Nous préparons vos articles.' },
  READY:     { label: 'Prêt à récupérer', desc: 'Votre commande est prête ! Venez la récupérer en boutique.' },
  COMPLETED: { label: 'Complété',          desc: 'Commande récupérée. Merci pour votre confiance !' },
  CANCELLED: { label: 'Annulé',            desc: 'Cette commande a été annulée. Contactez-nous pour plus d\'info.' },
}

export default function OrderTracking() {
  const [orderId, setOrderId] = useState('')
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!orderId.trim()) return
    setLoading(true)
    setError('')
    setOrder(null)
    try {
      const { data } = await axios.get(`/api/orders/track/${orderId.trim()}`)
      setOrder(data)
    } catch {
      setError('Commande introuvable. Vérifiez votre numéro de commande.')
    } finally {
      setLoading(false)
    }
  }

  const stepIndex = order ? STATUS_STEPS.indexOf(order.status) : -1
  const info = order ? STATUS_INFO[order.status] || STATUS_INFO.PENDING : null

  return (
    <div className="bg-white min-h-screen">
      <div className="border-b border-primary-100 bg-surface">
        <div className="container-main py-4 flex items-center gap-2 text-[10px] uppercase tracking-widest text-muted">
          <Link to="/" className="hover:text-dark transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-dark font-semibold">Suivi de commande</span>
        </div>
      </div>

      <div className="container-main py-14 max-w-2xl">
        <div className="mb-10">
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted mb-2">Votre commande</p>
          <h1 className="text-2xl font-black text-dark tracking-tight">Suivi de commande</h1>
        </div>

        <form onSubmit={handleSearch} className="flex gap-2 mb-8">
          <input type="text" value={orderId} onChange={e => setOrderId(e.target.value)}
            placeholder="Numéro de commande (ex: 42)"
            className="input flex-1" />
          <button type="submit" disabled={loading} className="btn btn-primary px-6">
            {loading ? '…' : 'Rechercher'}
          </button>
        </form>

        {error && (
          <p className="border border-red-200 bg-red-50 text-red-600 px-4 py-3 text-xs mb-6">{error}</p>
        )}

        {order && (
          <div className="animate-fadeIn space-y-6">
            {/* Status banner */}
            <div className={`px-6 py-5 border ${order.status === 'CANCELLED' ? 'bg-red-50 border-red-200' : 'bg-surface border-primary-100'}`}>
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted mb-1">Statut actuel</p>
              <p className="text-sm font-black text-dark">{info.label}</p>
              <p className="text-xs text-muted mt-1">{info.desc}</p>
            </div>

            {/* Progress */}
            {order.status !== 'CANCELLED' && (
              <div className="border border-primary-100 px-6 py-6">
                <div className="flex items-center justify-between mb-2">
                  {STATUS_STEPS.map((s, i) => (
                    <div key={s} className="flex-1 flex flex-col items-center gap-2">
                      <div className={`w-6 h-6 border-2 flex items-center justify-center text-[10px] font-black ${
                        i <= stepIndex ? 'bg-dark border-dark text-white' : 'border-primary-200 text-primary-300'
                      }`}>
                        {i < stepIndex ? (
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                        ) : i + 1}
                      </div>
                      <p className={`text-[9px] font-bold uppercase tracking-wider text-center ${i <= stepIndex ? 'text-dark' : 'text-primary-300'}`}>
                        {STATUS_INFO[s].label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Order details */}
            <div className="border border-primary-100 divide-y divide-primary-100">
              <div className="px-6 py-4">
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted">Commande #{String(order.id).padStart(4,'0')}</p>
              </div>
              <div className="px-6 py-4 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted mb-1">Client</p>
                  <p className="text-xs font-semibold text-dark">{order.customerName}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted mb-1">Date</p>
                  <p className="text-xs font-semibold text-dark">
                    {new Date(order.createdAt).toLocaleDateString('fr-FR', { day:'2-digit', month:'long', year:'numeric' })}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted mb-1">Total</p>
                  <p className="text-xs font-black text-dark">{fmt(order.total)}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted mb-1">Articles</p>
                  <p className="text-xs font-semibold text-dark">{order.items?.length || 0} article(s)</p>
                </div>
              </div>
            </div>

            <div className="bg-surface border border-primary-100 px-6 py-5">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted mb-2">Retrait en boutique</p>
              <p className="text-xs text-dark font-semibold">Quartier Nongo Carrefour Kofi, Conakry</p>
              <p className="text-[10px] text-muted mt-1">Questions ? Appelez le <a href="tel:+224622836171" className="font-bold hover:text-dark">622 83 61 71</a></p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useToast } from '../context/ToastContext'

export default function Contact() {
  const { addToast } = useToast()
  const [form, setForm] = useState({ name: '', phone: '', email: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)

  const set = (f) => (e) => setForm(p => ({ ...p, [f]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    setLoading(false)
    setForm({ name: '', phone: '', email: '', subject: '', message: '' })
    addToast('Message envoyé ! Nous vous répondrons rapidement.')
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="border-b border-primary-100 bg-surface">
        <div className="container-main py-4 flex items-center gap-2 text-[10px] uppercase tracking-widest text-muted">
          <Link to="/" className="hover:text-dark transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-dark font-semibold">Contact</span>
        </div>
      </div>

      <div className="container-main py-14">
        <div className="mb-10">
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted mb-2">Bill Tech Info</p>
          <h1 className="text-2xl font-black text-dark tracking-tight">Contactez-nous</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="label">Nom complet *</label>
                <input type="text" required value={form.name} onChange={set('name')} className="input" placeholder="Mamadou Diallo" />
              </div>
              <div>
                <label className="label">Téléphone *</label>
                <input type="tel" required value={form.phone} onChange={set('phone')} className="input" placeholder="622 000 000" />
              </div>
            </div>
            <div>
              <label className="label">Email</label>
              <input type="email" value={form.email} onChange={set('email')} className="input" placeholder="email@exemple.com" />
            </div>
            <div>
              <label className="label">Sujet *</label>
              <select required value={form.subject} onChange={set('subject')} className="input">
                <option value="">Choisir un sujet…</option>
                <option>Demande d'information produit</option>
                <option>Disponibilité et stock</option>
                <option>Service après-vente</option>
                <option>Partenariat commercial</option>
                <option>Autre</option>
              </select>
            </div>
            <div>
              <label className="label">Message *</label>
              <textarea required value={form.message} onChange={set('message')} rows={5}
                className="input resize-none" placeholder="Votre message…" />
            </div>
            <button type="submit" disabled={loading} className="btn btn-primary w-full py-4">
              {loading ? 'Envoi en cours…' : 'Envoyer le message'}
            </button>
          </form>

          {/* Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="border border-primary-100 divide-y divide-primary-100">
              {[
                { icon: '📍', label: 'Adresse', val: 'Quartier Nongo Carrefour Kofi\nConakry, Guinée' },
                { icon: '📞', label: 'Téléphone', val: '622 83 61 71', href: 'tel:+224622836171' },
                { icon: '✉️', label: 'Email', val: 'billtechnongo@gmail.com', href: 'mailto:billtechnongo@gmail.com' },
                { icon: '🕐', label: 'Horaires', val: 'Lun – Sam · 8h – 18h' },
              ].map(r => (
                <div key={r.label} className="flex items-start gap-4 px-5 py-4">
                  <span className="text-xl mt-0.5">{r.icon}</span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted">{r.label}</p>
                    {r.href
                      ? <a href={r.href} className="text-xs font-semibold text-dark hover:text-primary-500 transition-colors">{r.val}</a>
                      : <p className="text-xs font-semibold text-dark whitespace-pre-line">{r.val}</p>}
                  </div>
                </div>
              ))}
            </div>

            <a href="https://wa.me/224622836171" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-3 border px-5 py-4 transition-colors hover:opacity-80"
              style={{borderColor:'#25d366', background:'#25d366', color:'white'}}>
              <svg className="flex-shrink-0" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest">WhatsApp</p>
                <p className="text-xs font-semibold">622 83 61 71 · Réponse rapide</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

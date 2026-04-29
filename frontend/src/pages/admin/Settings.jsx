import { useState } from 'react'
import axios from 'axios'
import AdminLayout from './AdminLayout'

export default function AdminSettings() {
  const [pwForm, setPwForm] = useState({ current: '', newPw: '', confirm: '' })
  const [pwLoading, setPwLoading] = useState(false)
  const [pwMsg, setPwMsg] = useState(null)

  const handlePassword = async (e) => {
    e.preventDefault()
    if (pwForm.newPw !== pwForm.confirm) {
      setPwMsg({ type: 'error', text: 'Les mots de passe ne correspondent pas.' })
      return
    }
    if (pwForm.newPw.length < 6) {
      setPwMsg({ type: 'error', text: 'Le mot de passe doit faire au moins 6 caractères.' })
      return
    }
    setPwLoading(true)
    setPwMsg(null)
    try {
      const headers = { Authorization: `Bearer ${localStorage.getItem('adminToken')}` }
      await axios.put('/api/auth/change-password', {
        currentPassword: pwForm.current,
        newPassword: pwForm.newPw
      }, { headers })
      setPwMsg({ type: 'success', text: 'Mot de passe modifié avec succès.' })
      setPwForm({ current: '', newPw: '', confirm: '' })
    } catch (err) {
      setPwMsg({ type: 'error', text: err.response?.data?.message || 'Mot de passe actuel incorrect.' })
    } finally {
      setPwLoading(false)
    }
  }

  return (
    <AdminLayout>
      <div className="mb-8">
        <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted mb-1">Compte</p>
        <h1 className="text-2xl font-black text-dark tracking-tight">Paramètres</h1>
      </div>

      <div className="max-w-2xl space-y-6">
        {/* Store info */}
        <div className="bg-white border border-primary-100 p-7">
          <h2 className="text-sm font-black uppercase tracking-widest text-dark mb-6">Informations boutique</h2>
          <div className="divide-y divide-primary-100">
            {[
              { label: 'Nom', val: 'Bill Tech Info' },
              { label: 'Adresse', val: 'Quartier Nongo Carrefour Kofi, Conakry, Guinée' },
              { label: 'Téléphone', val: '622 83 61 71' },
              { label: 'Email', val: 'billtechnongo@gmail.com' },
              { label: 'Horaires', val: 'Lundi – Samedi · 8h00 – 18h00' },
              { label: 'WhatsApp', val: '+224 622 83 61 71' },
            ].map(r => (
              <div key={r.label} className="flex items-center py-3 gap-6">
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted w-28 flex-shrink-0">{r.label}</p>
                <p className="text-xs font-semibold text-dark">{r.val}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Change password */}
        <div className="bg-white border border-primary-100 p-7">
          <h2 className="text-sm font-black uppercase tracking-widest text-dark mb-6">Changer le mot de passe</h2>

          {pwMsg && (
            <div className={`px-4 py-3 text-xs mb-5 border ${
              pwMsg.type === 'success' ? 'border-green-200 bg-green-50 text-green-700' : 'border-red-200 bg-red-50 text-red-600'
            }`}>
              {pwMsg.text}
            </div>
          )}

          <form onSubmit={handlePassword} className="space-y-4">
            <div>
              <label className="label">Mot de passe actuel</label>
              <input type="password" required value={pwForm.current}
                onChange={e => setPwForm(p => ({ ...p, current: e.target.value }))}
                className="input w-full" />
            </div>
            <div>
              <label className="label">Nouveau mot de passe</label>
              <input type="password" required value={pwForm.newPw}
                onChange={e => setPwForm(p => ({ ...p, newPw: e.target.value }))}
                className="input w-full" placeholder="Min. 6 caractères" />
            </div>
            <div>
              <label className="label">Confirmer le nouveau mot de passe</label>
              <input type="password" required value={pwForm.confirm}
                onChange={e => setPwForm(p => ({ ...p, confirm: e.target.value }))}
                className="input w-full" />
            </div>
            <button type="submit" disabled={pwLoading} className="btn btn-primary w-full py-3.5 mt-2">
              {pwLoading ? 'Modification…' : 'Modifier le mot de passe'}
            </button>
          </form>
        </div>

        {/* Admin account info */}
        <div className="bg-white border border-primary-100 p-7">
          <h2 className="text-sm font-black uppercase tracking-widest text-dark mb-6">Compte administrateur</h2>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-dark text-white font-black text-lg flex items-center justify-center">A</div>
            <div>
              <p className="text-sm font-black text-dark">admin</p>
              <p className="text-[10px] text-muted uppercase tracking-widest mt-0.5">Administrateur · Accès complet</p>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

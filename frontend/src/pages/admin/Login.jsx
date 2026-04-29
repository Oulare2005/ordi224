import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function AdminLogin() {
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const { data } = await axios.post('/api/auth/login', form)
      localStorage.setItem('adminToken', data.token)
      navigate('/admin')
    } catch {
      setError('Nom d\'utilisateur ou mot de passe incorrect')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Brand */}
        <div className="text-center mb-10">
          <img src="/logo.jpeg" alt="Bill Tech Info" className="w-14 h-14 object-cover mx-auto mb-4" />
          <p className="font-black text-xl uppercase tracking-widest text-dark leading-none">Bill Tech</p>
          <p className="font-black text-xl uppercase tracking-widest text-primary-400 leading-none">Info</p>
          <p className="text-[10px] uppercase tracking-[0.4em] text-muted mt-3">Espace Administration</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white border border-primary-100 p-8 space-y-5">
          <h1 className="text-sm font-black uppercase tracking-widest text-dark mb-6">Connexion</h1>

          {error && (
            <p className="border border-red-200 bg-red-50 text-red-600 px-4 py-3 text-xs">{error}</p>
          )}

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-muted mb-2">Nom d'utilisateur</label>
            <input type="text" required value={form.username}
              onChange={e => setForm(p => ({ ...p, username: e.target.value }))}
              className="input w-full" />
          </div>
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-muted mb-2">Mot de passe</label>
            <input type="password" required value={form.password}
              onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
              className="input w-full" />
          </div>

          <button type="submit" disabled={loading} className="btn btn-primary w-full py-3.5 mt-2">
            {loading ? 'Connexion…' : 'Se connecter'}
          </button>
        </form>
      </div>
    </div>
  )
}

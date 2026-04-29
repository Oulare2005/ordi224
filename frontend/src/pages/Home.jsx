import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import ProductCard from '../components/ProductCard'

const TRUST = [
  { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>,
    title: 'Retrait en boutique', desc: 'Nongo Carrefour Kofi, Conakry' },
  { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    title: 'Produits garantis', desc: 'Authentiques et vérifiés' },
  { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.21h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6.1 6.1l1.09-1.09a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
    title: 'Support client', desc: 'Lun–Sam · 8h–18h' },
  { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>,
    title: 'Orange Money', desc: 'Paiement mobile accepté' },
]

export default function Home() {
  const [featured, setFeatured] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get('/api/products/featured').then(r => setFeatured(r.data)).finally(() => setLoading(false))
  }, [])

  return (
    <div className="bg-white">

      {/* ── HERO ── */}
      <section className="bg-dark text-white min-h-[80vh] flex items-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/uploads/6.jpeg')] bg-cover bg-center opacity-15" />
        <div className="container-main relative z-10 py-20">
          <div className="max-w-2xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary-400 mb-5">
              Bill Tech Info · Conakry, Guinée
            </p>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black leading-[1.03] tracking-tight mb-7">
              La tech de<br />
              <span className="text-primary-300">qualité supérieure</span>
            </h1>
            <p className="text-primary-300 text-sm sm:text-base leading-relaxed mb-10 max-w-md">
              Boutique informatique de référence à Conakry. PC gaming, laptops et ordinateurs de bureau des meilleures marques internationales.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/produits" className="btn btn-white btn-lg">
                Voir le catalogue
              </Link>
              <a href="tel:+224622836171" className="btn btn-outline btn-lg" style={{borderColor:'rgba(255,255,255,0.3)', color:'white'}}>
                622 83 61 71
              </a>
            </div>
          </div>
        </div>
        {/* Stats strip */}
        <div className="absolute bottom-0 left-0 right-0 bg-white/5 border-t border-white/10">
          <div className="container-main py-4">
            <div className="grid grid-cols-3 gap-4 max-w-sm">
              {[['500+','Clients'],['8+','Marques'],['100%','Garantis']].map(([n, l]) => (
                <div key={l} className="text-center">
                  <p className="text-lg font-black text-white">{n}</p>
                  <p className="text-[9px] text-primary-400 uppercase tracking-widest mt-0.5">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST ── */}
      <section className="border-b border-primary-100">
        <div className="container-main py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {TRUST.map(t => (
              <div key={t.title} className="flex items-center gap-4">
                <div className="w-10 h-10 border border-primary-200 flex items-center justify-center flex-shrink-0 text-muted">
                  {t.icon}
                </div>
                <div>
                  <p className="text-xs font-bold text-dark uppercase tracking-wide">{t.title}</p>
                  <p className="text-[10px] text-muted mt-0.5">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED ── */}
      <section className="section bg-white">
        <div className="container-main">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted mb-2">Sélection</p>
              <h2 className="section-title">Produits vedettes</h2>
            </div>
            <Link to="/produits" className="text-[11px] font-semibold uppercase tracking-widest text-muted hover:text-dark border-b border-transparent hover:border-dark transition-all hidden sm:block">
              Voir tout →
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => <div key={i} className="bg-primary-50 aspect-[4/5] animate-pulse" />)}
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {featured.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          )}
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section className="section bg-surface">
        <div className="container-main">
          <div className="mb-8">
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted mb-2">Collections</p>
            <h2 className="section-title">Nos catégories</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { cat: 'PC Gaming', img: '/uploads/4.jpeg', desc: 'Tours RGB, GPU RTX, haute performance' },
              { cat: 'Laptop',    img: '/uploads/7.jpeg', desc: 'Ultralégers pour pros et étudiants' },
              { cat: 'PC Bureau', img: '/uploads/5.jpeg', desc: 'Postes de travail complets et fiables' },
            ].map(c => (
              <Link key={c.cat} to={`/produits?category=${encodeURIComponent(c.cat)}`}
                className="group relative overflow-hidden block border border-primary-100 hover:border-dark transition-all duration-300">
                <div className="aspect-[4/3] overflow-hidden bg-primary-100">
                  <img src={c.img} alt={c.cat} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90" />
                </div>
                <div className="p-5 bg-white border-t border-primary-100">
                  <p className="font-black text-sm uppercase tracking-widest text-dark">{c.cat}</p>
                  <p className="text-[11px] text-muted mt-1">{c.desc}</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-dark mt-3 flex items-center gap-1 group-hover:gap-2 transition-all">
                    Voir les produits
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="section bg-white border-y border-primary-100">
        <div className="container-main">
          <div className="text-center mb-12">
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted mb-2">Simple & rapide</p>
            <h2 className="section-title">Comment commander ?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { n: '01', title: 'Choisissez',  desc: 'Parcourez notre catalogue et ajoutez votre produit au panier.' },
              { n: '02', title: 'Commandez',   desc: 'Remplissez le formulaire avec votre nom et numéro de téléphone.' },
              { n: '03', title: 'Récupérez',   desc: 'Nous vous appelons pour confirmer. Venez chercher en boutique.' },
            ].map((s, i) => (
              <div key={s.n} className="text-center border border-primary-100 p-8">
                <p className="text-4xl font-black text-primary-100">{s.n}</p>
                <h3 className="text-sm font-black uppercase tracking-widest text-dark mt-4">{s.title}</h3>
                <p className="text-[11px] text-muted mt-3 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section bg-dark text-white">
        <div className="container-main text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary-400 mb-4">Bill Tech Info</p>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-5">
            Prêt à upgrader votre équipement ?
          </h2>
          <p className="text-primary-300 text-sm mb-10 max-w-md mx-auto">
            Commandez en ligne et récupérez en boutique à Nongo Carrefour Kofi, Conakry.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/produits" className="btn btn-white btn-lg">
              Explorer le catalogue
            </Link>
            <a href="tel:+224622836171" className="btn btn-lg" style={{borderColor:'rgba(255,255,255,0.3)', color:'white', background:'transparent'}}>
              Appeler maintenant
            </a>
          </div>
        </div>
      </section>

    </div>
  )
}

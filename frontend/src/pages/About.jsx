import { Link } from 'react-router-dom'

const VALUES = [
  { n: '01', title: 'Authenticité', desc: 'Tous nos produits sont 100% authentiques, vérifiés et garantis par nos soins avant la vente.' },
  { n: '02', title: 'Expertise',    desc: 'Notre équipe conseille chaque client pour trouver le matériel adapté à son usage et son budget.' },
  { n: '03', title: 'Proximité',    desc: 'Une boutique physique à Nongo Carrefour Kofi — venez nous rendre visite du lundi au samedi.' },
  { n: '04', title: 'Service',      desc: 'Disponibles 6 jours sur 7 de 8h à 18h pour répondre à toutes vos questions techniques.' },
]

const STATS = [
  { n: '500+', l: 'Clients satisfaits' },
  { n: '8+',   l: 'Marques référencées' },
  { n: '5+',   l: 'Années d\'expérience' },
  { n: '100%', l: 'Produits garantis' },
]

export default function About() {
  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="bg-dark text-white">
        <div className="container-main py-20">
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary-400 mb-4">Bill Tech Info</p>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight max-w-xl">
            La boutique tech de référence à Conakry
          </h1>
          <p className="text-primary-300 text-sm mt-6 max-w-lg leading-relaxed">
            Depuis plusieurs années, Bill Tech Info accompagne les professionnels, étudiants et passionnés de technologie en Guinée avec des équipements informatiques de qualité supérieure.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="border-b border-primary-100">
        <div className="container-main py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map(s => (
              <div key={s.l} className="text-center border border-primary-100 py-8 px-4">
                <p className="text-3xl font-black text-dark">{s.n}</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted mt-2">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Story */}
      <div className="container-main py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted mb-3">Notre histoire</p>
            <h2 className="text-2xl font-black text-dark tracking-tight mb-6">Né de la passion pour la technologie</h2>
            <div className="space-y-4 text-sm text-muted leading-relaxed">
              <p>Bill Tech Info est née d'une vision simple : rendre accessible aux Guinéens des équipements informatiques authentiques et performants, sans intermédiaires inutiles.</p>
              <p>Installée au quartier Nongo Carrefour Kofi à Conakry, notre boutique propose une sélection soigneuse de PC gaming haute performance, laptops professionnels et ordinateurs de bureau fiables.</p>
              <p>Chaque produit que nous vendons est personnellement vérifié par notre équipe avant d'être mis en vente. Notre réputation repose sur la confiance que nos clients nous accordent.</p>
            </div>
          </div>
          <div className="border border-primary-100 bg-primary-50 aspect-[4/3] overflow-hidden">
            <img src="/uploads/6.jpeg" alt="Bill Tech Info boutique" className="w-full h-full object-cover opacity-80" />
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="bg-surface py-16 border-y border-primary-100">
        <div className="container-main">
          <div className="mb-10">
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted mb-2">Ce qui nous définit</p>
            <h2 className="text-2xl font-black text-dark tracking-tight">Nos valeurs</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {VALUES.map(v => (
              <div key={v.n} className="bg-white border border-primary-100 p-7">
                <p className="text-3xl font-black text-primary-100 mb-4">{v.n}</p>
                <h3 className="text-xs font-black uppercase tracking-widest text-dark mb-3">{v.title}</h3>
                <p className="text-[11px] text-muted leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact info */}
      <div className="container-main py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted mb-3">Nous trouver</p>
            <h2 className="text-2xl font-black text-dark tracking-tight mb-8">Venez nous voir en boutique</h2>
            <div className="border border-primary-100 divide-y divide-primary-100">
              {[
                { icon: '📍', label: 'Adresse', val: 'Quartier Nongo Carrefour Kofi, Conakry, Guinée' },
                { icon: '📞', label: 'Téléphone', val: '622 83 61 71', href: 'tel:+224622836171' },
                { icon: '✉️', label: 'Email', val: 'billtechnongo@gmail.com', href: 'mailto:billtechnongo@gmail.com' },
                { icon: '🕐', label: 'Horaires', val: 'Lundi – Samedi · 8h00 – 18h00' },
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
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <Link to="/produits" className="btn btn-primary btn-lg justify-center">Explorer le catalogue</Link>
            <Link to="/contact" className="btn btn-outline btn-lg justify-center">Nous contacter</Link>
            <a href="https://wa.me/224622836171" target="_blank" rel="noopener noreferrer"
              className="btn btn-lg justify-center" style={{background:'#25d366', borderColor:'#25d366', color:'white'}}>
              WhatsApp · 622 83 61 71
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-dark text-white mt-0">
      <div className="container-main py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <img src="/logo.jpeg" alt="Bill Tech Info" className="w-10 h-10 object-cover" />
              <div>
                <p className="font-black text-sm tracking-widest uppercase leading-none">Bill Tech</p>
                <p className="font-black text-sm tracking-widest uppercase leading-none text-primary-300">Info</p>
              </div>
            </div>
            <p className="text-primary-400 text-xs leading-relaxed">
              Votre boutique informatique de confiance à Conakry. PC, laptops et accessoires authentiques.
            </p>
          </div>

          {/* Produits */}
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary-400 mb-5">Produits</h4>
            <ul className="space-y-3 text-xs">
              <li><Link to="/produits" className="text-primary-300 hover:text-white transition-colors uppercase tracking-wider">Tous les produits</Link></li>
              <li><Link to="/produits?category=PC Gaming" className="text-primary-300 hover:text-white transition-colors uppercase tracking-wider">PC Gaming</Link></li>
              <li><Link to="/produits?category=Laptop" className="text-primary-300 hover:text-white transition-colors uppercase tracking-wider">Laptops</Link></li>
              <li><Link to="/produits?category=PC Bureau" className="text-primary-300 hover:text-white transition-colors uppercase tracking-wider">PC Bureau</Link></li>
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary-400 mb-5">Informations</h4>
            <ul className="space-y-3 text-xs">
              <li><Link to="/" className="text-primary-300 hover:text-white transition-colors uppercase tracking-wider">Accueil</Link></li>
              <li><Link to="/a-propos" className="text-primary-300 hover:text-white transition-colors uppercase tracking-wider">À propos</Link></li>
              <li><Link to="/contact" className="text-primary-300 hover:text-white transition-colors uppercase tracking-wider">Contact</Link></li>
              <li><Link to="/faq" className="text-primary-300 hover:text-white transition-colors uppercase tracking-wider">FAQ</Link></li>
              <li><Link to="/suivi-commande" className="text-primary-300 hover:text-white transition-colors uppercase tracking-wider">Suivi commande</Link></li>
              <li><Link to="/favoris" className="text-primary-300 hover:text-white transition-colors uppercase tracking-wider">Mes favoris</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary-400 mb-5">Contact</h4>
            <ul className="space-y-3 text-xs text-primary-300">
              <li className="flex items-start gap-2.5">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mt-0.5 flex-shrink-0"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                <span>Quartier Nongo Carrefour Kofi, Conakry, Guinée</span>
              </li>
              <li>
                <a href="tel:+224622836171" className="flex items-center gap-2.5 hover:text-white transition-colors">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.21h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6.1 6.1l1.1-1.1a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  622 83 61 71
                </a>
              </li>
              <li>
                <a href="mailto:billtechnongo@gmail.com" className="flex items-center gap-2.5 hover:text-white transition-colors break-all">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="flex-shrink-0"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  billtechnongo@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                Lun–Sam : 8h–18h
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-primary-500 text-[10px] uppercase tracking-widest">
            © {new Date().getFullYear()} Bill Tech Info — Tous droits réservés
          </p>
          <div className="flex items-center gap-2 flex-wrap justify-center sm:justify-end">
            <span className="text-primary-500 text-[10px] uppercase tracking-wider">Paiement :</span>
            <span className="border border-primary-700 text-primary-400 text-[10px] uppercase tracking-wider px-3 py-1.5">Orange Money</span>
            <span className="border border-primary-700 text-primary-400 text-[10px] uppercase tracking-wider px-3 py-1.5">Espèces</span>
            <Link to="/admin" className="border border-primary-700 text-primary-500 text-[10px] uppercase tracking-wider px-3 py-1.5 hover:text-white hover:border-primary-400 transition-colors flex items-center gap-1.5">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="0"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

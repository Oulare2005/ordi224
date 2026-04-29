import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'

const fmt = (n) => new Intl.NumberFormat('fr-FR').format(n) + ' GNF'

const IconSearch = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.35-4.35"/></svg>
const IconBag    = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
const IconClose  = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
const IconMenu   = ({ open }) => open
  ? <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
  : <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>

const NAV = [
  { to: '/produits',                         label: 'Tous les produits' },
  { to: '/produits?category=PC Gaming',      label: 'PC Gaming' },
  { to: '/produits?category=Laptop',         label: 'Laptops' },
  { to: '/produits?category=PC Bureau',      label: 'PC Bureau' },
  { to: '/a-propos',                         label: 'À propos' },
]

const IconHeart = ({ filled }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
)

export default function Navbar() {
  const { items, count, total, removeItem, updateQuantity } = useCart()
  const { count: wishCount } = useWishlist()
  const [scrolled,   setScrolled]   = useState(false)
  const [cartOpen,   setCartOpen]   = useState(false)
  const [menuOpen,   setMenuOpen]   = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQ,    setSearchQ]    = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQ.trim()) {
      navigate(`/produits?search=${encodeURIComponent(searchQ.trim())}`)
      setSearchOpen(false); setSearchQ('')
    }
  }

  return (
    <>
      {/* Promo bar — marquee */}
      <div className="bg-dark text-white py-2 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(4)].map((_, i) => (
            <span key={i} className="text-[10px] tracking-[0.3em] uppercase font-medium mx-8">
              Bill Tech Info · PC Gaming · Laptops · PC Bureau · Nongo Carrefour Kofi, Conakry · 622 83 61 71
            </span>
          ))}
        </div>
      </div>

      <header className={`sticky top-0 z-50 bg-white transition-all duration-300 ${scrolled ? 'shadow-md' : ''}`}>
        {/* Main row */}
        <div className="container-main flex items-center justify-between h-16 border-b border-primary-100">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 flex-shrink-0">
            <img src="/logo.jpeg" alt="Bill Tech Info" className="w-9 h-9 object-cover" />
            <span className="font-black text-sm text-dark tracking-widest uppercase hidden sm:block">
              Bill Tech<span className="text-accent">Info</span>
            </span>
          </Link>

          {/* Nav desktop */}
          <nav className="hidden lg:flex items-center gap-6">
            {NAV.map(l => (
              <Link key={l.to} to={l.to}
                className="text-[11px] font-semibold text-primary-500 hover:text-dark tracking-widest uppercase transition-colors py-1 border-b border-transparent hover:border-dark">
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1">
            <button onClick={() => setSearchOpen(o => !o)}
              className="w-10 h-10 flex items-center justify-center text-primary-400 hover:text-dark transition-colors">
              <IconSearch />
            </button>

            <Link to="/favoris"
              className="relative w-10 h-10 flex items-center justify-center text-primary-400 hover:text-dark transition-colors">
              <IconHeart filled={wishCount > 0} />
              {wishCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-dark text-white text-[8px] font-black rounded-full flex items-center justify-center">
                  {wishCount > 9 ? '9+' : wishCount}
                </span>
              )}
            </Link>

            <button onClick={() => setCartOpen(true)}
              className="relative flex items-center gap-2 bg-dark hover:bg-primary-700 text-white px-3 sm:px-4 h-10 transition-colors ml-1">
              <IconBag />
              <span className="text-[11px] font-bold tracking-widest uppercase hidden sm:block">Panier</span>
              {count > 0 && (
                <span className="w-5 h-5 bg-white text-dark text-[9px] font-black rounded-full flex items-center justify-center">
                  {count > 9 ? '9+' : count}
                </span>
              )}
            </button>

            <button onClick={() => setMenuOpen(o => !o)}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-dark ml-1">
              <IconMenu open={menuOpen} />
            </button>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div className="border-b border-primary-100 bg-white px-4 py-3 animate-fadeIn">
            <form onSubmit={handleSearch} className="container-main flex gap-3">
              <input autoFocus type="text" value={searchQ} onChange={e => setSearchQ(e.target.value)}
                placeholder="Rechercher PC, laptop, ordinateur..."
                className="input flex-1 text-sm" />
              <button type="button" onClick={() => setSearchOpen(false)}
                className="px-4 text-muted hover:text-dark border border-primary-200 flex items-center justify-center">
                <IconClose />
              </button>
            </form>
          </div>
        )}

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden border-t border-primary-100 bg-white animate-fadeIn">
            <div className="container-main py-3 flex flex-col">
              {NAV.map(l => (
                <Link key={l.to} to={l.to} onClick={() => setMenuOpen(false)}
                  className="py-3 text-[11px] font-semibold text-primary-500 hover:text-dark uppercase tracking-widest border-b border-primary-50 transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Cart drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/40" onClick={() => setCartOpen(false)} />
          <div className="relative w-full max-w-md bg-white h-full flex flex-col shadow-xl animate-fadeIn">
            <div className="flex items-center justify-between px-6 py-5 border-b border-primary-100">
              <div>
                <h2 className="font-black text-base uppercase tracking-widest">Panier</h2>
                <p className="text-muted text-xs mt-0.5">{count} article(s)</p>
              </div>
              <button onClick={() => setCartOpen(false)} className="text-primary-400 hover:text-dark transition-colors">
                <IconClose />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {items.length === 0 ? (
                <div className="text-center mt-20">
                  <div className="w-16 h-16 border border-primary-200 flex items-center justify-center mx-auto mb-4">
                    <IconBag />
                  </div>
                  <p className="text-primary-400 text-sm font-medium uppercase tracking-wider">Panier vide</p>
                  <Link to="/produits" onClick={() => setCartOpen(false)}
                    className="btn btn-primary btn-sm mt-6 inline-flex">
                    Voir les produits
                  </Link>
                </div>
              ) : items.map(item => (
                <div key={item.id} className="flex gap-4 border border-primary-100 p-3">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover flex-shrink-0 bg-primary-50" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-dark uppercase tracking-wide truncate">{item.name}</p>
                    <p className="text-xs text-muted mt-0.5 font-medium">{fmt(item.price)}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-7 h-7 border border-primary-200 hover:border-dark text-xs font-bold flex items-center justify-center transition-colors">−</button>
                      <span className="text-xs font-bold w-5 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-7 h-7 border border-primary-200 hover:border-dark text-xs font-bold flex items-center justify-center transition-colors">+</button>
                    </div>
                  </div>
                  <button onClick={() => removeItem(item.id)} className="text-primary-300 hover:text-dark transition-colors self-start mt-1">
                    <IconClose />
                  </button>
                </div>
              ))}
            </div>

            {items.length > 0 && (
              <div className="p-5 border-t border-primary-100 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-muted">Total</span>
                  <span className="text-lg font-black text-dark">{fmt(total)}</span>
                </div>
                <Link to="/commande" onClick={() => setCartOpen(false)}
                  className="btn btn-primary w-full justify-center text-sm">
                  Commander
                </Link>
                <button onClick={() => setCartOpen(false)}
                  className="w-full text-center text-[11px] text-primary-400 hover:text-dark transition-colors uppercase tracking-widest py-1">
                  Continuer mes achats
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}

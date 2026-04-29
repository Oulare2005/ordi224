import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useToast } from '../context/ToastContext'

const fmt = (n) => new Intl.NumberFormat('fr-FR').format(n) + ' GNF'

const BADGES = [
  { label: 'Nouveau',   cls: 'badge-new' },
  { label: 'Populaire', cls: 'badge-premium' },
  { label: 'Top vente', cls: 'badge-new' },
  { label: 'Exclusif',  cls: 'badge-premium' },
]

export default function ProductCard({ product, index = 0 }) {
  const { addItem } = useCart()
  const { toggle, isWished } = useWishlist()
  const { addToast } = useToast()
  const badge = product.featured ? BADGES[1] : BADGES[index % BADGES.length]
  const wished = isWished(product.id)

  const handleAdd = (e) => {
    e.preventDefault()
    addItem(product)
    addToast(`${product.name} ajouté au panier`)
  }

  const handleWish = (e) => {
    e.preventDefault()
    toggle(product)
    addToast(wished ? 'Retiré des favoris' : 'Ajouté aux favoris', wished ? 'info' : 'success')
  }

  return (
    <div className="group flex flex-col bg-white border border-primary-100 hover:border-primary-300 transition-all duration-300 hover:shadow-lg">
      {/* Image */}
      <Link to={`/produits/${product.id}`} className="relative overflow-hidden block">
        <div className="aspect-[4/3] bg-primary-50 overflow-hidden">
          <img src={product.image} alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
        </div>

        <div className="absolute top-3 left-3">
          <span className={`badge ${badge.cls}`}>{badge.label}</span>
        </div>

        {product.stock > 0 && product.stock <= 3 && (
          <span className="absolute top-3 right-3 badge badge-promo">{product.stock} restant{product.stock > 1 ? 's' : ''}</span>
        )}

        {product.stock === 0 && (
          <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
            <span className="badge badge-sold border border-primary-300 px-4 py-2">Épuisé</span>
          </div>
        )}
      </Link>

      {/* Info */}
      <div className="p-3 sm:p-4 flex flex-col flex-1">
        <p className="text-[10px] font-bold text-primary-400 uppercase tracking-widest mb-1">{product.category}</p>
        <Link to={`/produits/${product.id}`}>
          <p className="text-xs sm:text-sm font-semibold text-dark mb-2 line-clamp-2 hover:text-primary-500 transition-colors leading-snug">
            {product.name}
          </p>
        </Link>
        <p className="text-[11px] text-muted line-clamp-2 leading-relaxed flex-1">{product.description}</p>

        <div className="mt-auto pt-3 border-t border-primary-50 flex items-center justify-between gap-2">
          <div>
            <p className="font-black text-sm text-dark">{fmt(product.price)}</p>
            {product.stock > 0 && (
              <p className="text-[10px] text-primary-400 uppercase tracking-wide mt-0.5">En stock</p>
            )}
          </div>
          <div className="flex gap-1">
            <button onClick={handleWish}
              className={`w-9 h-9 border flex items-center justify-center transition-colors ${
                wished ? 'bg-red-50 border-red-300 text-red-500' : 'border-primary-200 text-primary-300 hover:border-red-300 hover:text-red-400'
              }`}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill={wished ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
            <button onClick={handleAdd} disabled={product.stock === 0}
              className="w-9 h-9 bg-dark text-white flex items-center justify-center hover:bg-primary-700 transition-colors disabled:opacity-30 disabled:cursor-not-allowed">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

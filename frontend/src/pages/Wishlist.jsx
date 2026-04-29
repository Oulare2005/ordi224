import { Link } from 'react-router-dom'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'

const fmt = (n) => new Intl.NumberFormat('fr-FR').format(n) + ' GNF'

export default function Wishlist() {
  const { items, toggle } = useWishlist()
  const { addItem } = useCart()
  const { addToast } = useToast()

  const handleAdd = (product) => {
    addItem(product)
    addToast(`${product.name} ajouté au panier`)
  }

  return (
    <div className="bg-white min-h-screen">
      <div className="border-b border-primary-100 bg-surface">
        <div className="container-main py-4 flex items-center gap-2 text-[10px] uppercase tracking-widest text-muted">
          <Link to="/" className="hover:text-dark transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-dark font-semibold">Favoris</span>
        </div>
      </div>

      <div className="container-main py-14">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted mb-2">Mes favoris</p>
            <h1 className="text-2xl font-black text-dark tracking-tight">Liste de souhaits</h1>
            <p className="text-xs text-muted mt-1">{items.length} produit(s)</p>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-24 border border-primary-100">
            <svg className="w-12 h-12 mx-auto mb-4 text-primary-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            <p className="text-sm font-bold uppercase tracking-widest text-primary-400 mb-6">Aucun favori pour l'instant</p>
            <Link to="/produits" className="btn btn-primary">Découvrir les produits</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {items.map(product => (
              <div key={product.id} className="group flex flex-col bg-white border border-primary-100 hover:border-primary-300 transition-all duration-300 hover:shadow-lg">
                <Link to={`/produits/${product.id}`} className="relative overflow-hidden block">
                  <div className="aspect-[4/3] bg-primary-50 overflow-hidden">
                    <img src={product.image} alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                </Link>
                <div className="p-4 flex flex-col flex-1">
                  <p className="text-[10px] font-bold text-primary-400 uppercase tracking-widest mb-1">{product.category}</p>
                  <Link to={`/produits/${product.id}`}>
                    <p className="text-xs font-semibold text-dark mb-2 line-clamp-2 hover:text-primary-500 transition-colors">{product.name}</p>
                  </Link>
                  <div className="mt-auto pt-3 border-t border-primary-50 flex items-center justify-between gap-2">
                    <p className="font-black text-sm text-dark">{fmt(product.price)}</p>
                    <div className="flex gap-2">
                      <button onClick={() => handleAdd(product)} disabled={product.stock === 0}
                        className="w-9 h-9 bg-dark text-white flex items-center justify-center hover:bg-primary-700 transition-colors disabled:opacity-30">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                        </svg>
                      </button>
                      <button onClick={() => toggle(product)}
                        className="w-9 h-9 border border-red-200 text-red-400 flex items-center justify-center hover:bg-red-50 transition-colors">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1">
                          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

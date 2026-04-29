import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useToast } from '../context/ToastContext'
import ProductCard from '../components/ProductCard'

const fmt = (n) => new Intl.NumberFormat('fr-FR').format(n) + ' GNF'

export default function ProductDetail() {
  const { id } = useParams()
  const { addItem } = useCart()
  const { toggle, isWished } = useWishlist()
  const { addToast } = useToast()
  const [product, setProduct] = useState(null)
  const [similar, setSimilar] = useState([])
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const [zoomed, setZoomed] = useState(false)
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 })

  useEffect(() => {
    setProduct(null)
    setSimilar([])
    setQuantity(1)
    axios.get(`/api/products/${id}`).then(r => setProduct(r.data))
    axios.get(`/api/products/${id}/similar`).then(r => setSimilar(r.data))
  }, [id])

  const handleAdd = () => {
    addItem(product, quantity)
    setAdded(true)
    addToast(`${product.name} ajouté au panier`)
    setTimeout(() => setAdded(false), 2500)
  }

  const handleWish = () => {
    const wasWished = isWished(product.id)
    toggle(product)
    addToast(wasWished ? 'Retiré des favoris' : 'Ajouté aux favoris', wasWished ? 'info' : 'success')
  }

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setZoomPos({ x, y })
  }

  const shareWhatsApp = () => {
    const url = `https://wa.me/224622836171?text=${encodeURIComponent(
      `Bonjour, je suis intéressé par ce produit : ${product.name} — ${fmt(product.price)}\n${window.location.href}`
    )}`
    window.open(url, '_blank')
  }

  if (!product) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-8 h-8 border-2 border-dark border-t-transparent rounded-full animate-spin" />
    </div>
  )

  const wished = isWished(product.id)

  return (
    <div className="bg-white min-h-screen">
      {/* Breadcrumb */}
      <div className="border-b border-primary-100 bg-surface">
        <div className="container-main py-4 flex items-center gap-2 text-[10px] uppercase tracking-widest text-muted">
          <Link to="/" className="hover:text-dark transition-colors">Accueil</Link>
          <span>/</span>
          <Link to="/produits" className="hover:text-dark transition-colors">Produits</Link>
          <span>/</span>
          <span className="text-dark font-semibold truncate max-w-[200px]">{product.name}</span>
        </div>
      </div>

      <div className="container-main py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
          {/* Image with zoom */}
          <div className="relative border border-primary-100 bg-primary-50 overflow-hidden cursor-zoom-in"
            onMouseEnter={() => setZoomed(true)}
            onMouseLeave={() => setZoomed(false)}
            onMouseMove={handleMouseMove}>
            <img src={product.image} alt={product.name}
              className="w-full h-full object-cover aspect-[4/3] transition-transform duration-200"
              style={zoomed ? {
                transform: 'scale(1.8)',
                transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`
              } : {}} />
            {zoomed && (
              <div className="absolute top-3 right-3 bg-white/80 px-2 py-1 text-[9px] font-bold uppercase tracking-widest text-dark">
                Zoom actif
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted mb-3">{product.category}</p>
            <h1 className="text-2xl sm:text-3xl font-black text-dark tracking-tight leading-tight">{product.name}</h1>
            <p className="text-sm text-muted mt-5 leading-relaxed">{product.description}</p>

            <div className="border-t border-primary-100 mt-8 pt-8">
              <p className="text-3xl font-black text-dark">{fmt(product.price)}</p>
              <p className={`text-xs font-bold uppercase tracking-widest mt-2 ${product.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
                {product.stock > 0 ? `✓ En stock · ${product.stock} disponible(s)` : '✗ Rupture de stock'}
              </p>
            </div>

            {/* Quantity + Add */}
            <div className="flex items-center gap-3 mt-8">
              <div className="flex items-center border border-primary-200">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="w-10 h-11 flex items-center justify-center text-dark hover:bg-primary-50 transition-colors font-bold text-lg">−</button>
                <span className="w-10 h-11 flex items-center justify-center text-sm font-black">{quantity}</span>
                <button onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                  className="w-10 h-11 flex items-center justify-center text-dark hover:bg-primary-50 transition-colors font-bold text-lg">+</button>
              </div>
              <button onClick={handleAdd} disabled={product.stock === 0}
                className={`flex-1 h-11 text-[11px] font-bold uppercase tracking-widest transition-all border ${
                  added ? 'bg-green-600 text-white border-green-600'
                  : product.stock === 0 ? 'bg-primary-100 text-primary-300 border-primary-100 cursor-not-allowed'
                  : 'bg-dark text-white border-dark hover:bg-primary-700'
                }`}>
                {added ? '✓ Ajouté au panier' : 'Ajouter au panier'}
              </button>
            </div>

            {/* Wishlist + Share */}
            <div className="flex gap-3 mt-3">
              <button onClick={handleWish}
                className={`flex-1 h-10 text-[10px] font-bold uppercase tracking-widest border flex items-center justify-center gap-2 transition-colors ${
                  wished ? 'bg-red-50 border-red-300 text-red-500' : 'border-primary-200 text-muted hover:border-red-300 hover:text-red-400'
                }`}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill={wished ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
                {wished ? 'Dans vos favoris' : 'Ajouter aux favoris'}
              </button>
              <button onClick={shareWhatsApp}
                className="flex-1 h-10 text-[10px] font-bold uppercase tracking-widest border border-[#25d366] text-[#25d366] flex items-center justify-center gap-2 hover:bg-[#25d366] hover:text-white transition-colors">
                <svg width="13" height="13" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Partager via WhatsApp
              </button>
            </div>

            {/* Info box */}
            <div className="border border-primary-100 mt-8 divide-y divide-primary-100">
              {[
                { icon: '📍', label: 'Retrait en boutique', val: 'Nongo Carrefour Kofi, Conakry' },
                { icon: '📞', label: 'Téléphone', val: '622 83 61 71', href: 'tel:+224622836171' },
                { icon: '✉️', label: 'Email', val: 'billtechnongo@gmail.com', href: 'mailto:billtechnongo@gmail.com' },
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
        </div>

        {/* Similar products */}
        {similar.length > 0 && (
          <div className="mt-20 border-t border-primary-100 pt-14">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted mb-2">Même catégorie</p>
                <h2 className="text-xl font-black text-dark tracking-tight">Produits similaires</h2>
              </div>
              <Link to={`/produits?category=${encodeURIComponent(product.category)}`}
                className="text-[11px] font-semibold uppercase tracking-widest text-muted hover:text-dark border-b border-transparent hover:border-dark transition-all hidden sm:block">
                Voir tout →
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {similar.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

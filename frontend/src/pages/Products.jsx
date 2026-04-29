import { useState, useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import axios from 'axios'
import ProductCard from '../components/ProductCard'

const CATEGORIES = ['Tous', 'PC Gaming', 'Laptop', 'PC Bureau']
const SORTS = [
  { value: '', label: 'Plus récents' },
  { value: 'price_asc', label: 'Prix croissant' },
  { value: 'price_desc', label: 'Prix décroissant' },
  { value: 'name_asc', label: 'Nom A–Z' },
]

export default function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchParams, setSearchParams] = useSearchParams()
  const [category, setCategory] = useState(searchParams.get('category') || 'Tous')
  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [sort, setSort] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const debounceRef = useRef(null)

  useEffect(() => {
    setCategory(searchParams.get('category') || 'Tous')
    setSearch(searchParams.get('search') || '')
  }, [searchParams])

  useEffect(() => {
    clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      fetchProducts()
    }, 300)
    return () => clearTimeout(debounceRef.current)
  }, [category, search, sort, minPrice, maxPrice])

  const fetchProducts = () => {
    setLoading(true)
    const params = {}
    if (category !== 'Tous') params.category = category
    if (search) params.search = search
    if (sort) params.sort = sort
    if (minPrice) params.minPrice = minPrice
    if (maxPrice) params.maxPrice = maxPrice
    axios.get('/api/products', { params }).then(r => setProducts(r.data)).finally(() => setLoading(false))
  }

  const handleCategory = (cat) => {
    const params = {}
    if (cat !== 'Tous') params.category = cat
    if (search) params.search = search
    setSearchParams(params)
  }

  const handleSearch = (e) => {
    e.preventDefault()
    const params = {}
    if (category !== 'Tous') params.category = category
    if (search.trim()) params.search = search.trim()
    setSearchParams(params)
  }

  const handleSearchChange = (e) => {
    setSearch(e.target.value)
    const params = {}
    if (category !== 'Tous') params.category = category
    if (e.target.value.trim()) params.search = e.target.value.trim()
    setSearchParams(params, { replace: true })
  }

  const resetFilters = () => {
    setSort('')
    setMinPrice('')
    setMaxPrice('')
  }

  const hasActiveFilters = sort || minPrice || maxPrice

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="border-b border-primary-100 bg-surface">
        <div className="container-main py-10">
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted mb-2">Bill Tech Info</p>
          <h1 className="section-title">Catalogue</h1>
        </div>
      </div>

      <div className="container-main py-10">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-3 mb-6 pb-6 border-b border-primary-100">
          {/* Live search */}
          <form onSubmit={handleSearch} className="flex border border-primary-200 focus-within:border-dark transition-colors">
            <input type="text" placeholder="Rechercher…" value={search} onChange={handleSearchChange}
              className="px-4 py-2.5 text-sm outline-none bg-white w-52 text-dark placeholder-primary-300" />
            <button type="submit" className="px-4 bg-dark hover:bg-primary-700 transition-colors flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.35-4.35"/></svg>
            </button>
          </form>

          {/* Category filters */}
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => handleCategory(cat)}
                className={`px-4 py-2.5 text-[11px] font-bold uppercase tracking-widest transition-all border ${
                  category === cat ? 'bg-dark text-white border-dark' : 'bg-white text-primary-500 border-primary-200 hover:border-dark hover:text-dark'
                }`}>
                {cat}
              </button>
            ))}
          </div>

          {/* Sort + Advanced filters toggle */}
          <div className="flex gap-2 ml-auto">
            <select value={sort} onChange={e => setSort(e.target.value)}
              className="border border-primary-200 px-3 py-2.5 text-[11px] font-bold uppercase tracking-widest text-dark bg-white focus:outline-none focus:border-dark transition-colors">
              {SORTS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
            <button onClick={() => setShowFilters(o => !o)}
              className={`px-4 py-2.5 text-[11px] font-bold uppercase tracking-widest transition-all border flex items-center gap-2 ${
                showFilters || hasActiveFilters ? 'bg-dark text-white border-dark' : 'bg-white text-primary-500 border-primary-200 hover:border-dark hover:text-dark'
              }`}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="11" y1="18" x2="13" y2="18"/></svg>
              Filtres{hasActiveFilters ? ' •' : ''}
            </button>
          </div>

          {!loading && (
            <span className="text-[10px] text-muted uppercase tracking-wider w-full">{products.length} produit(s)</span>
          )}
        </div>

        {/* Advanced filters panel */}
        {showFilters && (
          <div className="bg-surface border border-primary-100 p-5 mb-6 animate-fadeIn">
            <div className="flex flex-wrap items-end gap-5">
              <div>
                <label className="label">Prix min (GNF)</label>
                <input type="number" value={minPrice} onChange={e => setMinPrice(e.target.value)}
                  placeholder="0" className="input w-36" />
              </div>
              <div>
                <label className="label">Prix max (GNF)</label>
                <input type="number" value={maxPrice} onChange={e => setMaxPrice(e.target.value)}
                  placeholder="Sans limite" className="input w-36" />
              </div>
              {hasActiveFilters && (
                <button onClick={resetFilters}
                  className="text-[10px] font-bold uppercase tracking-widest text-red-500 hover:text-red-700 border border-red-200 px-4 py-3 transition-colors">
                  Réinitialiser
                </button>
              )}
            </div>
          </div>
        )}

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => <div key={i} className="bg-primary-50 aspect-[4/5] animate-pulse" />)}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-24 text-primary-400">
            <svg className="w-12 h-12 mx-auto mb-4 opacity-30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <p className="text-sm font-bold uppercase tracking-widest">Aucun produit trouvé</p>
            <button onClick={resetFilters} className="btn btn-outline btn-sm mt-6">Effacer les filtres</button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        )}
      </div>
    </div>
  )
}

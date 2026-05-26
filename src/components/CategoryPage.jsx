import { useState, useMemo } from 'react'
import {
  ShoppingCart, Star, ArrowLeft, SlidersHorizontal,
  ChevronDown, Search, X, Package, Truck
} from 'lucide-react'
import { PRODUCTS, CATEGORY_MAP } from '../data/products'

/* ─────────────────────────────────────────────
   CONSTANTS
───────────────────────────────────────────── */
const SORT_OPTIONS = [
  { value: 'featured',   label: 'Featured' },
  { value: 'price-asc',  label: 'Price: Low → High' },
  { value: 'price-desc', label: 'Price: High → Low' },
  { value: 'rating',     label: 'Top Rated' },
  { value: 'newest',     label: 'Newest First' },
]

const BADGE_FILTERS = ['ALL', 'NEW', 'SALE', 'BEST SELLER', 'TOP RATED', 'PREMIUM', 'POPULAR']

/* ─────────────────────────────────────────────
   HELPERS
───────────────────────────────────────────── */
function StarRow({ rating, reviews }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex gap-[2px]">
        {[1,2,3,4,5].map((s) => (
          <Star key={s} size={10}
            fill={s <= Math.round(rating) ? '#caff00' : 'transparent'}
            stroke={s <= Math.round(rating) ? '#caff00' : '#3a3a3a'}
          />
        ))}
      </div>
      <span style={{ fontSize: 11, color: '#555', fontFamily: 'Inter, sans-serif' }}>
        {rating} <span style={{ color: '#333' }}>({reviews.toLocaleString()})</span>
      </span>
    </div>
  )
}

function BadgeChip({ text }) {
  return (
    <span
      className="text-[9px] font-black px-1.5 py-0.5 rounded-sm tracking-widest"
      style={{ background: '#caff00', color: '#000', fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '0.1em' }}
    >
      {text}
    </span>
  )
}

/* ─────────────────────────────────────────────
   PRODUCT CARD — Premium SaaS
───────────────────────────────────────────── */
function ProductCard({ product, index, onAddToCart }) {
  const [hovered, setHovered]   = useState(false)
  const [added, setAdded]       = useState(false)
  const [imgLoaded, setImgLoaded] = useState(false)
  const [size, setSize]         = useState(null)
  const [sizeError, setSizeError] = useState(false)

  const discount = Math.round((1 - product.price / product.originalPrice) * 100)
  const isSportswear = product.categorySlug === 'sportswear'

  function handleAdd(e) {
    e.stopPropagation()
    if (isSportswear && !size) {
      setSizeError(true)
      setTimeout(() => setSizeError(false), 800)
      return
    }
    onAddToCart?.(product, size)
    setAdded(true)
    setTimeout(() => setAdded(false), 1600)
  }

  const buttonText = added
    ? '✓  ADDED TO CART'
    : (isSportswear && !size)
      ? 'CHOOSE SIZE'
      : 'ADD TO CART'

  return (
    <article
      id={`card-${product.id}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex flex-col overflow-hidden"
      style={{
        background: '#0f0f0f',
        borderRadius: 16,
        border: hovered ? '1px solid rgba(202,255,0,0.5)' : '1px solid rgba(255,255,255,0.06)',
        boxShadow: hovered
          ? '0 0 0 1px rgba(202,255,0,0.15), 0 20px 50px rgba(0,0,0,0.6)'
          : '0 1px 0 rgba(255,255,255,0.03)',
        transform: hovered ? 'translateY(-5px)' : 'translateY(0)',
        transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
        animationDelay: `${index * 60}ms`,
      }}
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-[#111]" style={{ aspectRatio: '1/1' }}>
        {/* Skeleton shimmer */}
        {!imgLoaded && (
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(90deg, #111 25%, #1a1a1a 50%, #111 75%)',
            backgroundSize: '200% 100%',
            animation: 'shimmer 1.5s infinite',
          }} />
        )}

        <img
          src={product.image}
          alt={product.name}
          onLoad={() => setImgLoaded(true)}
          className="w-full h-full object-cover"
          style={{
            transform: hovered ? 'scale(1.06)' : 'scale(1)',
            transition: 'transform 0.5s cubic-bezier(0.4,0,0.2,1)',
            opacity: imgLoaded ? 1 : 0,
          }}
          loading="lazy"
        />

        {/* Bottom gradient */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 55%)' }}
        />

        {/* Badges row */}
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
          <BadgeChip text={product.badge} />
          {discount > 0 && (
            <span className="text-[9px] font-black px-1.5 py-0.5 rounded-sm"
              style={{ background: 'rgba(0,0,0,0.75)', color: '#caff00', border: '1px solid rgba(202,255,0,0.25)', fontFamily: 'Barlow Condensed, sans-serif' }}>
              -{discount}%
            </span>
          )}
        </div>

        {/* Quick add — slides up on hover */}
        <div className="absolute bottom-0 inset-x-0 p-2.5 transition-all duration-300"
          style={{ opacity: hovered ? 1 : 0, transform: hovered ? 'translateY(0)' : 'translateY(8px)' }}>
          <button
            id={`quick-${product.id}`}
            onClick={handleAdd}
            className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-black tracking-widest active:scale-95 transition-transform"
            style={{ background: '#caff00', color: '#000', fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '0.12em' }}
          >
            <ShoppingCart size={12} strokeWidth={2.5} />
            {isSportswear && !size ? 'CHOOSE SIZE' : 'QUICK ADD'}
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-3.5 gap-2.5">
        <StarRow rating={product.rating} reviews={product.reviews} />

        <div className="flex-1">
          <h3 className="font-black text-white leading-tight uppercase text-sm"
            style={{ fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '0.05em' }}>
            {product.name}
          </h3>
          <p className="text-xs mt-0.5" style={{ color: '#444', fontFamily: 'Inter, sans-serif' }}>
            {product.subtitle}
          </p>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-1.5">
          <span className="text-lg font-black" style={{ color: '#caff00', fontFamily: 'Barlow Condensed, sans-serif' }}>
            ${product.price.toFixed(2)}
          </span>
          <span className="text-xs line-through" style={{ color: '#333' }}>
            ${product.originalPrice.toFixed(2)}
          </span>
        </div>

        {/* Size Selection for Sportswear */}
        {isSportswear && (
          <div
            className="flex flex-col gap-1.5 my-1 transition-all duration-200"
            style={{
              padding: sizeError ? '4px' : '0px',
              border: sizeError ? '1px solid #ff3333' : '1px solid transparent',
              borderRadius: 8,
              background: sizeError ? 'rgba(255,51,51,0.05)' : 'transparent',
            }}
          >
            <span className="text-[10px] tracking-wider font-semibold" style={{ color: sizeError ? '#ff3333' : '#666' }}>
              {sizeError ? '⚠️ SELECT SIZE FIRST:' : 'SELECT SIZE:'}
            </span>
            <div className="flex gap-1.5">
              {['S', 'M', 'L', 'XL'].map((sz) => (
                <button
                  key={sz}
                  onClick={(e) => {
                    e.stopPropagation()
                    setSize(sz)
                    setSizeError(false)
                  }}
                  className="w-7 h-7 rounded text-[11px] font-bold transition-all duration-200"
                  style={{
                    background: size === sz ? '#caff00' : 'rgba(255,255,255,0.03)',
                    color: size === sz ? '#000' : '#888',
                    border: size === sz ? '1px solid #caff00' : '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* CTA Button */}
        <button
          id={`atc-${product.id}`}
          onClick={handleAdd}
          className="w-full py-2.5 rounded-xl text-xs font-black tracking-widest uppercase transition-all duration-200 active:scale-95"
          style={{
            fontFamily: 'Barlow Condensed, sans-serif',
            letterSpacing: '0.12em',
            background: added ? '#caff00' : 'transparent',
            color: added ? '#000' : '#caff00',
            border: added ? '1px solid #caff00' : '1px solid rgba(202,255,0,0.4)',
          }}
          onMouseEnter={(e) => { if (!added) { e.currentTarget.style.background='#caff00'; e.currentTarget.style.color='#000'; e.currentTarget.style.border='1px solid #caff00' } }}
          onMouseLeave={(e) => { if (!added) { e.currentTarget.style.background='transparent'; e.currentTarget.style.color='#caff00'; e.currentTarget.style.border='1px solid rgba(202,255,0,0.4)' } }}
        >
          {buttonText}
        </button>
      </div>
    </article>
  )
}

/* ─────────────────────────────────────────────
   SORT DROPDOWN
───────────────────────────────────────────── */
function SortDropdown({ value, onChange }) {
  const [open, setOpen] = useState(false)
  const current = SORT_OPTIONS.find((o) => o.value === value)

  return (
    <div className="relative">
      <button id="sort-btn" onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium text-gray-400 hover:text-white transition-all duration-200"
        style={{ background: '#111', border: '1px solid rgba(255,255,255,0.08)', fontFamily: 'Inter, sans-serif' }}>
        <SlidersHorizontal size={13} />
        {current?.label}
        <ChevronDown size={13} style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 mt-1.5 w-48 rounded-2xl overflow-hidden z-20"
            style={{ background: '#111', border: '1px solid rgba(255,255,255,0.08)', boxShadow: '0 20px 60px rgba(0,0,0,0.8)' }}>
            {SORT_OPTIONS.map((opt) => (
              <button key={opt.value} id={`sort-${opt.value}`}
                onClick={() => { onChange(opt.value); setOpen(false) }}
                className="w-full text-left px-4 py-3 text-sm transition-all duration-150 flex items-center gap-2"
                style={{ fontFamily: 'Inter, sans-serif', color: opt.value === value ? '#caff00' : '#666',
                  background: opt.value === value ? 'rgba(202,255,0,0.06)' : 'transparent' }}
                onMouseEnter={(e) => { if (opt.value !== value) e.currentTarget.style.background='rgba(255,255,255,0.03)'; e.currentTarget.style.color='#fff' }}
                onMouseLeave={(e) => { e.currentTarget.style.background = opt.value === value ? 'rgba(202,255,0,0.06)' : 'transparent'; e.currentTarget.style.color = opt.value === value ? '#caff00' : '#666' }}
              >
                {opt.value === value && <span style={{ color: '#caff00' }}>✓</span>}
                {opt.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

/* ─────────────────────────────────────────────
   MAIN — CategoryPage
───────────────────────────────────────────── */
/**
 * @param {string}   categorySlug  — one of: supplements | sportswear-man | sportswear-woman | equipment | accessoire
 * @param {function} onBack        — navigate back to homepage
 * @param {function} onAddToCart   — cart handler
 */
export default function CategoryPage({ categorySlug, onBack, onAddToCart }) {
  const [sortBy, setSortBy]         = useState('featured')
  const [activeFilter, setFilter]   = useState('ALL')
  const [search, setSearch]         = useState('')
  const [cartToast, setCartToast]   = useState(null)
  const [activeGender, setGender]   = useState('All') // 'All', 'Men', 'Women'

  const meta = categorySlug === 'all'
    ? {
        label: 'All Products',
        description: 'Explore our complete elite collection of supplements, sportswear, equipment, and accessories.',
        heroImage: '/Supplements/WhatsApp Image 2026-05-26 at 15.37.38.jpeg'
      }
    : (CATEGORY_MAP[categorySlug] ?? { label: categorySlug, description: '', heroImage: null })

  /* Filter + sort + search */
  const products = useMemo(() => {
    let list = categorySlug === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.categorySlug === categorySlug)

    if (categorySlug === 'sportswear' && activeGender !== 'All') {
      list = list.filter((p) => p.gender === activeGender)
    }

    if (activeFilter !== 'ALL') {
      list = list.filter((p) => p.badge.toUpperCase() === activeFilter)
    }
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter((p) =>
        p.name.toLowerCase().includes(q) || p.subtitle.toLowerCase().includes(q)
      )
    }

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc')  return a.price - b.price
      if (sortBy === 'price-desc') return b.price - a.price
      if (sortBy === 'rating')     return b.rating - a.rating
      if (sortBy === 'newest')     return b.id.localeCompare(a.id)
      return 0
    })
  }, [categorySlug, sortBy, activeFilter, search, activeGender])

  /* Available badge filters for this category */
  const availableFilters = useMemo(() => {
    const all = PRODUCTS.filter((p) => {
      if (categorySlug !== 'all' && p.categorySlug !== categorySlug) return false
      if (categorySlug === 'sportswear' && activeGender !== 'All') return p.gender === activeGender
      return true
    }).map((p) => p.badge.toUpperCase())
    return BADGE_FILTERS.filter((f) => f === 'ALL' || all.includes(f))
  }, [categorySlug, activeGender])

  function handleAddToCart(product) {
    setCartToast(product.name)
    onAddToCart?.(product)
    setTimeout(() => setCartToast(null), 2200)
  }

  const totalCount = PRODUCTS.filter((p) => {
    if (categorySlug !== 'all' && p.categorySlug !== categorySlug) return false
    if (categorySlug === 'sportswear' && activeGender !== 'All') return p.gender === activeGender
    return true
  }).length

  return (
    <div className="min-h-screen pt-[72px]" style={{ background: '#080808', color: '#fff' }}>

      {/* ─────── HERO BANNER ─────── */}
      <div className="relative overflow-hidden" style={{ height: 220 }}>
        {/* BG image */}
        {meta.heroImage && (
          <img src={meta.heroImage} alt={meta.label}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ filter: 'brightness(0.25) saturate(1.2)' }}
          />
        )}
        {/* Gradient overlay */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(8,8,8,0.95) 0%, rgba(8,8,8,0.6) 60%, rgba(8,8,8,0.2) 100%)' }} />

        {/* Neon accent glow */}
        <div className="absolute -left-20 top-1/2 -translate-y-1/2 rounded-full pointer-events-none"
          style={{ width: 400, height: 400, background: 'radial-gradient(circle, rgba(202,255,0,0.07) 0%, transparent 65%)' }}
        />

        {/* Content */}
        <div className="relative z-10 h-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col justify-between py-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs" style={{ color: '#555', fontFamily: 'Inter, sans-serif' }}>
            <button id="back-btn" onClick={onBack}
              className="flex items-center gap-1.5 hover:text-white transition-colors duration-200">
              <ArrowLeft size={13} />
              Home
            </button>
            <span style={{ color: '#2a2a2a' }}>/</span>
            <span style={{ color: '#caff00' }}>{meta.label}</span>
          </div>

          {/* Title area */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="h-px w-8" style={{ background: '#caff00' }} />
              <span className="text-xs font-semibold tracking-widest" style={{ color: '#caff00', fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '0.18em' }}>
                {totalCount} PRODUCTS
              </span>
            </div>
            <h1 className="font-black uppercase leading-none"
              style={{ fontFamily: 'Barlow Condensed, sans-serif', fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', letterSpacing: '0.04em' }}>
              {meta.label}
            </h1>
            <p className="mt-1.5 text-sm" style={{ color: '#555', fontFamily: 'Inter, sans-serif' }}>
              {meta.description}
            </p>
          </div>
        </div>
      </div>

      {/* ─────── STICKY TOOLBAR ─────── */}
      <div className="sticky top-0 z-30"
        style={{ background: 'rgba(8,8,8,0.94)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-3">

          {/* GENDER TABS (Only for sportswear) */}
          {categorySlug === 'sportswear' && (
            <div className="flex items-center gap-1 mb-4 p-1 rounded-xl w-fit" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
              {['All', 'Men', 'Women'].map((g) => (
                <button
                  key={g}
                  onClick={() => setGender(g)}
                  className="px-6 py-1.5 rounded-lg text-xs font-bold uppercase tracking-widest transition-all duration-200"
                  style={{
                    fontFamily: 'Barlow Condensed, sans-serif',
                    background: activeGender === g ? '#caff00' : 'transparent',
                    color: activeGender === g ? '#000' : '#888',
                    boxShadow: activeGender === g ? '0 2px 10px rgba(202,255,0,0.2)' : 'none',
                  }}
                >
                  {g}
                </button>
              ))}
            </div>
          )}

          {/* Row 1: Search + Sort */}
          <div className="flex items-center gap-3 mb-3">
            {/* Search */}
            <div className="relative flex-1 max-w-xs">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#444' }} />
              <input
                id="category-search"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-9 pr-8 py-2 text-sm rounded-xl outline-none transition-all duration-200"
                style={{
                  background: '#111', border: '1px solid rgba(255,255,255,0.07)',
                  color: '#fff', fontFamily: 'Inter, sans-serif', fontSize: 13,
                }}
                onFocus={(e) => e.currentTarget.style.borderColor = 'rgba(202,255,0,0.4)'}
                onBlur={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'}
              />
              {search && (
                <button onClick={() => setSearch('')} className="absolute right-2.5 top-1/2 -translate-y-1/2" style={{ color: '#444' }}>
                  <X size={13} />
                </button>
              )}
            </div>

            <div className="ml-auto flex items-center gap-2">
              {/* Result count */}
              <span className="hidden sm:block text-xs" style={{ color: '#444', fontFamily: 'Inter, sans-serif' }}>
                {products.length} result{products.length !== 1 ? 's' : ''}
              </span>
              <SortDropdown value={sortBy} onChange={setSortBy} />
            </div>
          </div>

          {/* Row 2: Filter pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-0.5" style={{ scrollbarWidth: 'none' }}>
            {availableFilters.map((f) => (
              <button
                key={f}
                id={`filter-${f.toLowerCase().replace(/ /g,'-')}`}
                onClick={() => setFilter(f)}
                className="flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 active:scale-95"
                style={{
                  fontFamily: 'Inter, sans-serif',
                  background: activeFilter === f ? '#caff00' : 'rgba(255,255,255,0.04)',
                  color: activeFilter === f ? '#000' : '#666',
                  border: activeFilter === f ? '1px solid #caff00' : '1px solid rgba(255,255,255,0.06)',
                  boxShadow: activeFilter === f ? '0 0 12px rgba(202,255,0,0.2)' : 'none',
                }}
              >
                {f === 'ALL' ? `All (${totalCount})` : f}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ─────── PRODUCT GRID ─────── */}
      <main className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-8">
        
        {/* PRO EQUIPMENT BANNER */}
        {categorySlug === 'equipment' && (
          <div className="mb-8 p-4 rounded-2xl flex items-center gap-4 transition-transform hover:scale-[1.01] cursor-pointer" 
            style={{ 
              background: 'linear-gradient(135deg, rgba(202,255,0,0.12) 0%, rgba(202,255,0,0.02) 100%)', 
              border: '1px solid rgba(202,255,0,0.25)',
              boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
            }}>
             <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: '#caff00', color: '#000' }}>
                <Truck size={22} strokeWidth={2.5} />
             </div>
             <div>
               <h4 className="font-black uppercase tracking-widest text-sm" style={{ fontFamily: 'Barlow Condensed, sans-serif', color: '#caff00', letterSpacing: '0.1em' }}>
                 Heavy Freight Delivery
               </h4>
               <p className="text-xs mt-1" style={{ color: '#aaa', fontFamily: 'Inter, sans-serif' }}>
                 Free nationwide shipping on all gym equipment over $100. Includes white-glove inside delivery and installation on premium items.
               </p>
             </div>
          </div>
        )}

        {products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-28 gap-5">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center"
              style={{ background: 'rgba(202,255,0,0.05)', border: '1px solid rgba(202,255,0,0.1)' }}>
              <Package size={28} style={{ color: '#caff00', opacity: 0.5 }} />
            </div>
            <div className="text-center">
              <p className="font-black text-xl uppercase" style={{ fontFamily: 'Barlow Condensed, sans-serif', color: '#333', letterSpacing: '0.1em' }}>
                No Results Found
              </p>
              <p className="text-sm mt-1" style={{ color: '#2a2a2a', fontFamily: 'Inter, sans-serif' }}>
                Try a different filter or search term
              </p>
            </div>
            <button onClick={() => { setFilter('ALL'); setSearch('') }}
              className="px-5 py-2 rounded-xl text-sm font-semibold transition-colors"
              style={{ background: 'rgba(202,255,0,0.08)', color: '#caff00', border: '1px solid rgba(202,255,0,0.2)', fontFamily: 'Inter, sans-serif' }}>
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
            {products.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} onAddToCart={handleAddToCart} />
            ))}
          </div>
        )}
      </main>

      {/* ─────── CART TOAST ─────── */}
      {cartToast && (
        <div key={cartToast + Date.now()}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold"
          style={{
            background: '#caff00', color: '#000',
            boxShadow: '0 0 40px rgba(202,255,0,0.4), 0 10px 30px rgba(0,0,0,0.5)',
            animation: 'fadeInUp 0.3s ease',
            maxWidth: 280,
            fontFamily: 'Inter, sans-serif',
          }}>
          <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(0,0,0,0.15)' }}>
            <ShoppingCart size={14} strokeWidth={2.5} />
          </div>
          <div>
            <p className="font-bold text-xs leading-tight" style={{ fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '0.08em' }}>
              ADDED TO CART
            </p>
            <p className="text-xs opacity-70 mt-0.5 truncate">{cartToast}</p>
          </div>
        </div>
      )}

      {/* ─────── SHIMMER KEYFRAME ─────── */}
      <style>{`
        @keyframes shimmer {
          0%   { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
    </div>
  )
}

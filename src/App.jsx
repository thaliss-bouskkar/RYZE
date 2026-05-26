import { useState, useEffect } from 'react'
import CategoryPage from './components/CategoryPage'
import CartDrawer from './components/CartDrawer'
import InfoPage from './components/InfoPage'
import { PRODUCTS as CATALOG_PRODUCTS } from './data/products'
import {
  ShoppingCart,
  User,
  Menu,
  X,
  Star,
  Zap,
  Shield,
  Truck,
  ChevronRight,
  Plus,
  ArrowRight,
  Globe,
  MessageSquare,
  PlayCircle,
  Mail,
} from 'lucide-react'

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const NAV_LINKS = [
  { label: 'Supplements',       href: '#supplements', slug: 'supplements' },
  { label: 'Sportswear',        href: '#sportswear',  slug: 'sportswear' },
  { label: 'Fitness Equipment', href: '#equipment',   slug: 'equipment' },
  { label: 'Gym Accessories',   href: '#accessories', slug: 'accessoire' },
]

const PRODUCTS = [
  {
    id: 1,
    category: 'Supplements',
    name: 'RYZE WHEY PROTEIN',
    subtitle: 'Chocolate Fudge · 2kg',
    price: 89.99,
    originalPrice: 109.99,
    rating: 4.9,
    reviews: 2341,
    badge: 'BEST SELLER',
    image:
      'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=600&q=80&auto=format&fit=crop',
  },
  {
    id: 2,
    category: 'Sportswear',
    name: 'ELITE TRAINING TEE',
    subtitle: 'Dry-Fit · 4 Colors',
    price: 49.99,
    originalPrice: 69.99,
    rating: 4.7,
    reviews: 876,
    badge: 'NEW DROP',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80&auto=format&fit=crop',
  },
  {
    id: 3,
    category: 'Fitness Equipment',
    name: 'PRO RESISTANCE BANDS',
    subtitle: 'Set of 5 · Heavy Duty',
    price: 34.99,
    originalPrice: 49.99,
    rating: 4.8,
    reviews: 1204,
    badge: 'TOP RATED',
    image:
      'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=600&q=80&auto=format&fit=crop',
  },
  {
    id: 4,
    category: 'Gym Accessories',
    name: 'LIFTING STRAPS PRO',
    subtitle: 'Neoprene · Wrist Support',
    price: 24.99,
    originalPrice: 39.99,
    rating: 4.6,
    reviews: 543,
    badge: 'SALE',
    image:
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80&auto=format&fit=crop',
  },
]

const TICKER_ITEMS = [
  '🏋️ FREE SHIPPING ON ORDERS OVER $75',
  '⚡ NEW ARRIVALS EVERY MONDAY',
  '💪 USE CODE RYZE20 FOR 20% OFF',
  '🔥 OVER 50,000 ATHLETES TRUST RYZE HUB',
  '🏆 PREMIUM QUALITY GUARANTEED',
  '🚀 FAST 2-DAY DELIVERY',
]

const PERKS = [
  { icon: Truck, title: 'FREE SHIPPING', desc: 'On all orders over $75' },
  { icon: Shield, title: 'SECURE PAYMENT', desc: '100% encrypted checkout' },
  { icon: Zap, title: 'FAST DISPATCH', desc: 'Ships within 24 hours' },
  { icon: Star, title: 'ELITE QUALITY', desc: 'Trusted by 50K+ athletes' },
]

const CATEGORIES = [
  {
    label: 'Supplements',
    href: '#supplements',
    slug: 'supplements',
    image:
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80&auto=format&fit=crop',
  },
  {
    label: 'Sportswear',
    href: '#sportswear',
    slug: 'sportswear',
    image:
      'https://images.unsplash.com/photo-1483721310020-03333e577078?w=800&q=80&auto=format&fit=crop',
  },
  {
    label: 'Equipment',
    href: '#equipment',
    slug: 'equipment',
    image:
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80&auto=format&fit=crop',
  },
  {
    label: 'Accessories',
    href: '#accessories',
    slug: 'accessoire',
    image:
      'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&q=80&auto=format&fit=crop',
  },
]

/* ─────────────────────────────────────────────
   SUB-COMPONENTS
───────────────────────────────────────────── */

/** Animated neon "RYZE HUB" logo */
function Logo({ onClick }) {
  return (
    <a
      href="#"
      id="logo-link"
      onClick={(e) => {
        if (onClick) {
          e.preventDefault()
          onClick()
        }
      }}
      className="flex items-center select-none cursor-pointer"
    >
      <img
        src="/logo.png"
        alt="RYZE HUB"
        className="h-20 w-auto max-w-[180px] object-contain"
        draggable={false}
      />
    </a>
  )
}

/** Neon badge chip */
function Badge({ text }) {
  return (
    <span
      className="font-headline font-bold text-xs px-2 py-0.5 rounded tracking-widest"
      style={{ background: '#caff00', color: '#000', letterSpacing: '0.12em' }}
    >
      {text}
    </span>
  )
}

/** Star rating row */
function StarRow({ rating, reviews }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex">
        {[1, 2, 3, 4, 5].map((s) => (
          <Star
            key={s}
            size={12}
            fill={s <= Math.round(rating) ? '#caff00' : 'transparent'}
            stroke={s <= Math.round(rating) ? '#caff00' : '#555'}
          />
        ))}
      </div>
      <span className="text-xs text-gray-400">
        {rating} ({reviews.toLocaleString()})
      </span>
    </div>
  )
}

/** Product Card */
function ProductCard({ product, onAddToCart }) {
  const [hovered, setHovered] = useState(false)
  const [added, setAdded] = useState(false)
  const [size, setSize] = useState(null)
  const [sizeError, setSizeError] = useState(false)

  const isSportswear = product.category === 'Sportswear' || product.categorySlug === 'sportswear'

  function handleAdd() {
    if (isSportswear && !size) {
      setSizeError(true)
      setTimeout(() => setSizeError(false), 800)
      return
    }
    onAddToCart(product, size)
    setAdded(true)
    setTimeout(() => setAdded(false), 1400)
  }

  const buttonText = added
    ? '✓ ADDED TO CART'
    : (isSportswear && !size)
      ? 'CHOOSE SIZE'
      : 'ADD TO CART'

  return (
    <article
      id={`product-card-${product.id}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex flex-col rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer"
      style={{
        background: 'linear-gradient(145deg, #111 0%, #0d0d0d 100%)',
        border: hovered ? '1.5px solid #caff00' : '1.5px solid #222',
        boxShadow: hovered
          ? '0 0 30px rgba(202,255,0,0.12), 0 20px 40px rgba(0,0,0,0.6)'
          : '0 4px 20px rgba(0,0,0,0.4)',
        transform: hovered ? 'translateY(-6px) scale(1.01)' : 'translateY(0) scale(1)',
      }}
    >
      {/* Image container */}
      <div className="relative overflow-hidden" style={{ height: 240 }}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500"
          style={{ transform: hovered ? 'scale(1.08)' : 'scale(1)' }}
          loading="lazy"
        />
        {/* dark overlay on hover */}
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            background: 'linear-gradient(to top, #000 0%, transparent 55%)',
            opacity: hovered ? 0.75 : 0.5,
          }}
        />
        {/* Badge */}
        <div className="absolute top-3 left-3">
          <Badge text={product.badge} />
        </div>
        {/* Category chip */}
        <div className="absolute top-3 right-3">
          <span className="text-xs px-2 py-0.5 rounded-full font-medium tracking-wide"
            style={{ background: 'rgba(0,0,0,0.6)', color: '#9ca3af', border: '1px solid #333' }}>
            {product.category}
          </span>
        </div>
        {/* Quick-add overlay button */}
        <div
          className="absolute bottom-3 left-0 right-0 flex justify-center transition-all duration-300"
          style={{ opacity: hovered ? 1 : 0, transform: hovered ? 'translateY(0)' : 'translateY(10px)' }}
        >
          <button
            id={`quick-add-${product.id}`}
            onClick={handleAdd}
            className="flex items-center gap-2 px-6 py-2 rounded-full text-xs font-bold tracking-widest transition-all duration-200 active:scale-95"
            style={{
              background: '#caff00',
              color: '#000',
              fontFamily: 'Barlow Condensed, sans-serif',
              letterSpacing: '0.15em',
            }}
          >
            <Plus size={14} strokeWidth={3} />
            {isSportswear && !size ? 'CHOOSE SIZE' : 'QUICK ADD'}
          </button>
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-col gap-3 p-5 flex-1">
        <div>
          <StarRow rating={product.rating} reviews={product.reviews} />
          <h3
            className="font-headline font-black text-xl mt-1 text-white tracking-wider leading-tight uppercase"
            style={{ fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '0.08em' }}
          >
            {product.name}
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">{product.subtitle}</p>
        </div>

        {/* Price row */}
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-black" style={{ color: '#caff00', fontFamily: 'Barlow Condensed, sans-serif' }}>
            ${product.price.toFixed(2)}
          </span>
          <span className="text-sm text-gray-600 line-through">${product.originalPrice.toFixed(2)}</span>
          <span className="text-xs font-bold" style={{ color: '#caff00' }}>
            -{Math.round((1 - product.price / product.originalPrice) * 100)}%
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

        {/* Add to Cart button */}
        <button
          id={`add-to-cart-${product.id}`}
          onClick={handleAdd}
          className="mt-auto w-full py-3 rounded-xl font-bold text-sm tracking-widest transition-all duration-200 active:scale-95"
          style={{
            fontFamily: 'Barlow Condensed, sans-serif',
            letterSpacing: '0.15em',
            background: added ? '#000' : '#caff00',
            color: added ? '#caff00' : '#000',
            border: added ? '1.5px solid #caff00' : '1.5px solid transparent',
          }}
        >
          {buttonText}
        </button>
      </div>
    </article>
  )
}

/** Marquee / ticker strip */
function TickerStrip() {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS]
  return (
    <div
      className="overflow-hidden py-2.5"
      style={{ background: '#caff00' }}
      aria-hidden="true"
    >
      <div
        className="flex whitespace-nowrap animate-ticker"
        style={{ width: 'max-content' }}
      >
        {repeated.map((item, i) => (
          <span
            key={i}
            className="font-headline font-bold text-sm tracking-widest mr-12"
            style={{ color: '#000', fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '0.12em' }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

/** Category card */
function CategoryCard({ cat, onClick }) {
  const [hovered, setHovered] = useState(false)
  const count = CATALOG_PRODUCTS.filter((p) => p.categorySlug === cat.slug).length
  return (
    <a
      href={cat.href}
      id={`category-${cat.label.toLowerCase()}`}
      onClick={(e) => {
        e.preventDefault()
        if (onClick) onClick()
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative rounded-2xl overflow-hidden block cursor-pointer"
      style={{ height: 280 }}
    >
      <img
        src={cat.image}
        alt={cat.label}
        className="w-full h-full object-cover transition-transform duration-500"
        style={{ transform: hovered ? 'scale(1.1)' : 'scale(1)' }}
        loading="lazy"
      />
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)',
          opacity: hovered ? 1 : 0.7,
        }}
      />
      {/* Border frame on hover */}
      <div
        className="absolute inset-0 rounded-2xl transition-all duration-300 pointer-events-none"
        style={{ border: hovered ? '2px solid #caff00' : '2px solid transparent' }}
      />
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <p className="text-xs font-medium tracking-widest mb-1" style={{ color: '#caff00', fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '0.14em' }}>
          {count} Product{count !== 1 ? 's' : ''}
        </p>
        <div className="flex items-center justify-between">
          <h3 className="font-headline font-black text-2xl text-white uppercase tracking-wider"
            style={{ fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '0.1em' }}>
            {cat.label}
          </h3>
          <div
            className="flex items-center justify-center rounded-full w-9 h-9 transition-all duration-300"
            style={{
              background: hovered ? '#caff00' : 'rgba(255,255,255,0.1)',
              color: hovered ? '#000' : '#fff',
            }}
          >
            <ChevronRight size={18} />
          </div>
        </div>
      </div>
    </a>
  )
}

/* ─────────────────────────────────────────────
   MAIN APP
───────────────────────────────────────────── */
export default function App() {
  const [cartItems, setCartItems] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [currentCategory, setCurrentCategory] = useState(null) // null = homepage
  const [currentInfoPage, setCurrentInfoPage] = useState(null)
  const [promoEmail, setPromoEmail] = useState('')
  const [promoSuccess, setPromoSuccess] = useState(false)

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function addToCart(product, size = null) {
    const cartItemId = product.id + (size ? '-' + size : '')
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === cartItemId)
      if (existing) {
        return prev.map((item) =>
          item.id === cartItemId ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...prev, { ...product, id: cartItemId, originalProductId: product.id, size, quantity: 1 }]
    })
  }

  function updateCartQuantity(id, quantity) {
    if (quantity <= 0) {
      removeFromCart(id)
      return
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    )
  }

  function removeFromCart(id) {
    setCartItems((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <div className="min-h-screen" style={{ background: '#000', color: '#fff' }}>

      {/* ── NAVBAR ── */}
      <header
        id="navbar"
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? 'rgba(5,5,5,0.88)' : 'transparent',
          backdropFilter: scrolled ? 'blur(24px) saturate(180%)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(24px) saturate(180%)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.07)' : '1px solid transparent',
        }}
      >
        {/* ── Announcement bar (hidden on scroll) ── */}
        {!scrolled && (
          <div
            className="flex items-center justify-center py-2 text-xs font-semibold tracking-widest"
            style={{ background: '#caff00', color: '#000', fontFamily: 'Inter, sans-serif', letterSpacing: '0.08em' }}
          >
            🔥 Use code <strong className="mx-1.5">RYZE20</strong> for 20% off — Free shipping over $75
          </div>
        )}

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="relative flex items-center justify-between" style={{ height: 72 }}>

            {/* ── LEFT: Logo ── */}
            <div className="flex-shrink-0 z-10">
              <Logo onClick={() => { setCurrentCategory(null); setCurrentInfoPage(null) }} />
            </div>

            {/* ── CENTER: Nav links perfectly centered ── */}
            <nav
              className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center gap-1"
              aria-label="Main navigation"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  id={`nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={(e) => {
                    e.preventDefault()
                    setCurrentInfoPage(null)
                    setCurrentCategory(link.slug)
                  }}
                  className="group relative px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-all duration-200 rounded-lg hover:bg-white/[0.05] cursor-pointer"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {link.label}
                  <span
                    className="absolute bottom-1.5 left-4 right-4 h-[1.5px] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full"
                    style={{ background: '#caff00' }}
                  />
                </a>
              ))}
            </nav>

            {/* ── RIGHT: Actions ── */}
            <div className="flex items-center gap-1.5 z-10">

              {/* Cart */}
              <button
                id="cart-icon-btn"
                onClick={() => setCartOpen(true)}
                aria-label={`Shopping cart, ${cartCount} items`}
                className="relative flex items-center justify-center w-9 h-9 rounded-xl text-gray-500 hover:text-white hover:bg-white/[0.06] transition-all duration-200"
              >
                <ShoppingCart size={17} />
                {cartCount > 0 && (
                  <span
                    className="absolute -top-1 -right-1 w-[18px] h-[18px] rounded-full flex items-center justify-center font-black animate-pulse-neon"
                    style={{ background: '#caff00', color: '#000', fontSize: 9 }}
                  >
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Divider */}
              <div className="hidden lg:block w-px h-5 mx-1" style={{ background: 'rgba(255,255,255,0.1)' }} />

              {/* Shop Now CTA */}
              <a
                href="#products"
                id="nav-cta-btn"
                className="hidden lg:flex items-center gap-1.5 px-5 py-2 rounded-xl font-semibold text-sm transition-all duration-200 hover:scale-105 active:scale-95"
                style={{
                  background: '#caff00',
                  color: '#000',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.875rem',
                  boxShadow: '0 0 20px rgba(202,255,0,0.2)',
                }}
              >
                Shop Now
                <ArrowRight size={14} strokeWidth={2.5} />
              </a>

              {/* Mobile hamburger */}
              <button
                id="mobile-menu-btn"
                aria-label="Toggle mobile menu"
                className="lg:hidden flex items-center justify-center w-9 h-9 rounded-xl text-gray-400 hover:text-white hover:bg-white/[0.06] transition-all duration-200"
                onClick={() => setMobileMenuOpen((o) => !o)}
              >
                {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>

        {/* ── Mobile menu drawer ── */}
        <div
          className="lg:hidden overflow-hidden transition-all duration-300"
          style={{
            maxHeight: mobileMenuOpen ? 420 : 0,
            background: 'rgba(5,5,5,0.98)',
            borderTop: mobileMenuOpen ? '1px solid rgba(255,255,255,0.07)' : 'none',
          }}
        >
          <nav className="flex flex-col px-5 py-4 gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  setCurrentInfoPage(null)
                  setCurrentCategory(link.slug)
                  setMobileMenuOpen(false)
                }}
                className="flex items-center justify-between px-3 py-3.5 rounded-xl text-sm font-medium text-gray-300 hover:text-white hover:bg-white/[0.05] transition-all duration-200 cursor-pointer"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {link.label}
                <ChevronRight size={14} className="text-gray-600" />
              </a>
            ))}
            <div className="mt-3 pt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
              <a
                href="#products"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-sm"
                style={{ background: '#caff00', color: '#000', fontFamily: 'Inter, sans-serif' }}
              >
                Shop Now <ArrowRight size={14} />
              </a>
            </div>
          </nav>
        </div>
      </header>

      {currentInfoPage ? (
        <InfoPage
          pageKey={currentInfoPage}
          onBack={() => setCurrentInfoPage(null)}
        />
      ) : !currentCategory ? (
        <>
          {/* ── HERO SECTION ── */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center overflow-hidden"
      >
        {/* BG Image */}
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80&auto=format&fit=crop"
          alt="Gym background"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(0,0,0,0.94) 0%, rgba(0,0,0,0.75) 50%, rgba(0,0,0,0.4) 100%)',
          }}
        />
        {/* Neon glow orb */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
          style={{
            width: 600,
            height: 600,
            background: 'radial-gradient(circle, rgba(202,255,0,0.06) 0%, transparent 70%)',
          }}
        />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-24 lg:pt-28 lg:pb-16">
          <div className="max-w-3xl">
            {/* Eyebrow */}
            <div className="animate-fade-in-up flex items-center gap-3 mb-6">
              <div className="h-px w-12" style={{ background: '#caff00' }} />
              <span
                className="text-xs font-bold tracking-widest uppercase"
                style={{ color: '#caff00', fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '0.2em' }}
              >
                Premium Fitness Store
              </span>
            </div>

            {/* Headline */}
            <h1
              className="animate-fade-in-up font-headline font-black leading-none uppercase mb-6"
              style={{
                fontFamily: 'Barlow Condensed, sans-serif',
                fontSize: 'clamp(3.5rem, 10vw, 7.5rem)',
                letterSpacing: '0.04em',
                lineHeight: 0.92,
              }}
            >
              BUILD YOUR
              <br />
              <span style={{ color: '#caff00' }}>DREAM</span>
              <br />
              BODY
            </h1>

            {/* Sub-headline */}
            <p
              className="animate-fade-in-up-delay-1 text-gray-400 text-base lg:text-lg leading-relaxed mb-10 max-w-lg"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Elite supplements, sportswear, and equipment trusted by 50,000+ athletes.
              Fuel your ambition — gear up with the best.
            </p>

            {/* CTA Buttons */}
            <div className="animate-fade-in-up-delay-2 flex flex-wrap items-center gap-4">
              <a
                href="#products"
                id="hero-cta-primary"
                className="group flex items-center gap-2.5 px-8 py-4 rounded-full font-bold text-sm tracking-widest uppercase transition-all duration-200 hover:scale-105 active:scale-95"
                style={{
                  background: '#caff00',
                  color: '#000',
                  fontFamily: 'Barlow Condensed, sans-serif',
                  letterSpacing: '0.16em',
                  boxShadow: '0 0 30px rgba(202,255,0,0.35)',
                }}
              >
                SHOP NOW
                <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <a
                href="#categories"
                id="hero-cta-secondary"
                className="flex items-center gap-2.5 px-8 py-4 rounded-full font-bold text-sm tracking-widest uppercase transition-all duration-200 hover:scale-105 active:scale-95 hover:bg-white hover:text-black"
                style={{
                  border: '1.5px solid rgba(255,255,255,0.35)',
                  color: '#fff',
                  fontFamily: 'Barlow Condensed, sans-serif',
                  letterSpacing: '0.16em',
                }}
              >
                EXPLORE CATEGORIES
              </a>
            </div>

             {/* Stats row */}
             <div className="animate-fade-in-up-delay-3 flex flex-wrap gap-8 mt-4 pt-5"
               style={{ borderTop: '1px solid #1f1f1f' }}>
              {[
                { value: '50K+', label: 'Athletes' },
                { value: '500+', label: 'Products' },
                { value: '4.9★', label: 'Avg Rating' },
                { value: '2-Day', label: 'Delivery' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p
                    className="font-black text-2xl"
                    style={{ color: '#caff00', fontFamily: 'Barlow Condensed, sans-serif' }}
                  >
                    {stat.value}
                  </p>
                  <p className="text-xs text-gray-500 tracking-widest uppercase mt-0.5"
                    style={{ fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '0.14em' }}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 animate-bounce z-20">
          <span className="text-[10px] text-gray-600 tracking-widest uppercase"
            style={{ fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '0.16em' }}>
            Scroll
          </span>
          <div className="w-px h-6" style={{ background: 'linear-gradient(to bottom, #caff00, transparent)' }} />
        </div>
      </section>

      {/* ── TICKER STRIP ── */}
      <TickerStrip />

      {/* ── PERKS BAR ── */}
      <section className="py-12 px-4" style={{ background: '#080808', borderBottom: '1px solid #111' }}>
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {PERKS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-center gap-4 group">
              <div
                className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                style={{ background: 'rgba(202,255,0,0.1)', border: '1px solid rgba(202,255,0,0.2)' }}
              >
                <Icon size={22} style={{ color: '#caff00' }} />
              </div>
              <div>
                <p className="font-black text-sm text-white tracking-widest uppercase"
                  style={{ fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '0.1em' }}>
                  {title}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CATEGORIES GRID ── */}
      <section id="categories" className="py-20 px-4" style={{ background: '#050505' }}>
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs font-bold tracking-widest uppercase mb-2"
                style={{ color: '#caff00', fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '0.18em' }}>
                Shop by Category
              </p>
              <h2
                className="font-black text-4xl lg:text-5xl uppercase tracking-wider text-white"
                style={{ fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '0.06em' }}
              >
                FIND YOUR
                <br />
                <span style={{ color: '#caff00' }}>WEAPON</span>
              </h2>
            </div>
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); setCurrentCategory('all') }}
              className="hidden sm:flex items-center gap-2 text-sm font-bold tracking-widest uppercase text-gray-400 hover:text-white transition-colors group cursor-pointer"
              style={{ fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '0.12em' }}
            >
              VIEW ALL
              <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          {/* 2×2 grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CATEGORIES.map((cat) => (
              <CategoryCard
                key={cat.label}
                cat={cat}
                onClick={() => setCurrentCategory(cat.slug)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section id="products" className="py-20 px-4" style={{ background: '#000' }}>
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs font-bold tracking-widest uppercase mb-2"
                style={{ color: '#caff00', fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '0.18em' }}>
                Featured Products
              </p>
              <h2
                className="font-black text-4xl lg:text-5xl uppercase tracking-wider text-white"
                style={{ fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '0.06em' }}
              >
                TOP PICKS
                <br />
                <span style={{ color: '#caff00' }}>THIS WEEK</span>
              </h2>
            </div>
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); setCurrentCategory('all') }}
              className="hidden sm:flex items-center gap-2 text-sm font-bold tracking-widest uppercase text-gray-400 hover:text-white transition-colors group cursor-pointer"
              style={{ fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '0.12em' }}
            >
              ALL PRODUCTS
              <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          {/* Product grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
            ))}
          </div>
        </div>
      </section>

      {/* ── PROMO BANNER ── */}
      <section
        className="py-20 px-4 relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #0d0d0d 0%, #111 50%, #0d0d0d 100%)',
        }}
      >
        {/* Decorative neon lines */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #caff00, transparent)' }} />
          <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #caff00, transparent)' }} />
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <p className="text-xs font-bold tracking-widest uppercase mb-4"
            style={{ color: '#caff00', fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '0.2em' }}>
            Limited Time Offer
          </p>
          <h2
            className="font-black text-5xl lg:text-7xl uppercase text-white mb-6"
            style={{ fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '0.04em', lineHeight: 0.95 }}
          >
            GET 20% OFF
            <br />
            <span style={{ color: '#caff00' }}>YOUR FIRST ORDER</span>
          </h2>
          <p className="text-gray-400 text-base mb-10 max-w-md mx-auto">
            Use code <strong style={{ color: '#caff00' }}>RYZE20</strong> at checkout. Valid on all products sitewide.
          </p>
          {/* Email form */}
          {promoSuccess ? (
            <div className="animate-fade-in py-4 flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(202,255,0,0.1)', border: '1px solid #caff00' }}>
                <span className="text-[#caff00] font-black text-xl">✓</span>
              </div>
              <p className="font-headline font-black text-xl uppercase tracking-widest text-[#caff00]"
                style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>
                DISCOUNT APPLIED!
              </p>
              <p className="text-sm text-gray-400">
                Check your inbox at <strong className="text-white">{promoEmail}</strong> for your 20% OFF code.
              </p>
            </div>
          ) : (
            <form
              id="promo-form"
              onSubmit={(e) => {
                e.preventDefault()
                if (promoEmail.trim()) {
                  setPromoSuccess(true)
                }
              }}
              className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto"
            >
              <input
                id="promo-email"
                type="email"
                required
                value={promoEmail}
                onChange={(e) => setPromoEmail(e.target.value)}
                placeholder="Enter your email..."
                className="flex-1 px-5 py-3.5 rounded-xl text-sm text-white placeholder-gray-600 outline-none transition-all duration-200"
                style={{
                  background: '#111',
                  border: '1.5px solid #222',
                  fontFamily: 'Inter, sans-serif',
                }}
                onFocus={(e) => (e.target.style.borderColor = '#caff00')}
                onBlur={(e) => (e.target.style.borderColor = '#222')}
              />
              <button
                id="promo-submit"
                type="submit"
                className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm tracking-widest uppercase transition-all duration-200 hover:scale-105 active:scale-95 whitespace-nowrap"
                style={{
                  background: '#caff00',
                  color: '#000',
                  fontFamily: 'Barlow Condensed, sans-serif',
                  letterSpacing: '0.14em',
                  boxShadow: '0 0 20px rgba(202,255,0,0.3)',
                }}
              >
                <Mail size={15} />
                CLAIM DISCOUNT
              </button>
            </form>
          )}
        </div>
      </section>
        </>
      ) : (
        <CategoryPage
          categorySlug={currentCategory}
          onBack={() => setCurrentCategory(null)}
          onAddToCart={addToCart}
        />
      )}

      {/* ── FOOTER ── */}
      <footer
        id="footer"
        className="py-12 px-4"
        style={{ background: '#050505', borderTop: '1px solid #111' }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            {/* Brand col */}
            <div className="md:col-span-1">
              <Logo onClick={() => { setCurrentCategory(null); setCurrentInfoPage(null) }} />
              <p className="text-xs text-gray-600 mt-3 leading-relaxed max-w-xs">
                Premium fitness products for serious athletes. Elevate your performance, one rep at a time.
              </p>
              {/* Social icons */}
              <div className="flex gap-3 mt-5">
                {[
                  { icon: Globe, id: 'social-instagram', label: 'Instagram' },
                  { icon: MessageSquare, id: 'social-twitter', label: 'Twitter' },
                  { icon: PlayCircle, id: 'social-youtube', label: 'YouTube' },
                ].map(({ icon: Icon, id, label }) => (
                  <a
                    key={id}
                    id={id}
                    href="#"
                    aria-label={label}
                    className="w-9 h-9 rounded-full flex items-center justify-center text-gray-500 hover:text-black transition-all duration-200 hover:scale-110"
                    style={{ background: '#111', border: '1px solid #222' }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#caff00'
                      e.currentTarget.style.borderColor = '#caff00'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = '#111'
                      e.currentTarget.style.borderColor = '#222'
                    }}
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>

            {/* Link columns */}
            {[
              {
                title: 'Shop',
                links: ['Supplements', 'Sportswear', 'Equipment', 'Accessories', 'New Arrivals', 'Sale'],
              },
              {
                title: 'Support',
                links: ['FAQ', 'Shipping & Returns', 'Size Guide', 'Track Order', 'Contact Us'],
              },
              {
                title: 'Company',
                links: ['About RYZE HUB', 'Careers', 'Press', 'Affiliates', 'Privacy Policy'],
              },
            ].map((col) => (
              <div key={col.title}>
                <h4
                  className="font-black text-sm text-white tracking-widest uppercase mb-4"
                  style={{ fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '0.14em' }}
                >
                  {col.title}
                </h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        onClick={(e) => {
                          e.preventDefault()
                          const lowerLink = link.toLowerCase()
                          if (lowerLink === 'supplements') {
                            setCurrentInfoPage(null)
                            setCurrentCategory('supplements')
                            window.scrollTo({ top: 0, behavior: 'smooth' })
                            return
                          }
                          if (lowerLink === 'sportswear') {
                            setCurrentInfoPage(null)
                            setCurrentCategory('sportswear')
                            window.scrollTo({ top: 0, behavior: 'smooth' })
                            return
                          }
                          if (lowerLink === 'equipment') {
                            setCurrentInfoPage(null)
                            setCurrentCategory('equipment')
                            window.scrollTo({ top: 0, behavior: 'smooth' })
                            return
                          }
                          if (lowerLink === 'accessories') {
                            setCurrentInfoPage(null)
                            setCurrentCategory('accessoire')
                            window.scrollTo({ top: 0, behavior: 'smooth' })
                            return
                          }
                          if (lowerLink === 'new arrivals' || lowerLink === 'sale') {
                            setCurrentInfoPage(null)
                            setCurrentCategory('all')
                            window.scrollTo({ top: 0, behavior: 'smooth' })
                            return
                          }
                          setCurrentCategory(null)
                          setCurrentInfoPage(lowerLink.replace(/\s+/g, '-'))
                          window.scrollTo({ top: 0, behavior: 'smooth' })
                        }}
                        className="text-xs text-gray-600 hover:text-white transition-colors duration-200 cursor-pointer"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div
            className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6"
            style={{ borderTop: '1px solid #111' }}
          >
            <p className="text-xs text-gray-700">
              © 2026 RYZE HUB. All rights reserved.
            </p>
            <div className="flex items-center gap-2">
              {['VISA', 'MC', 'PAYPAL', 'AMEX'].map((card) => (
                <span
                  key={card}
                  className="px-2.5 py-1 rounded text-xs font-bold text-gray-600"
                  style={{ background: '#111', border: '1px solid #1a1a1a' }}
                >
                  {card}
                </span>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={updateCartQuantity}
        onRemove={removeFromCart}
        onClearCart={() => setCartItems([])}
      />
    </div>
  )
}

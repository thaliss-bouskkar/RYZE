import { useEffect, useState } from 'react'
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react'

export default function CartDrawer({ isOpen, onClose, items, onUpdateQuantity, onRemove, onClearCart }) {
  const [isRendered, setIsRendered] = useState(false)
  const [slideIn, setSlideIn] = useState(false)

  // Manage mount/unmount slide transitions
  useEffect(() => {
    if (isOpen) {
      setIsRendered(true)
      const timer = setTimeout(() => setSlideIn(true), 50)
      return () => clearTimeout(timer)
    } else {
      setSlideIn(false)
      const timer = setTimeout(() => setIsRendered(false), 300)
      return () => clearTimeout(timer)
    }
  }, [isOpen])

  // Prevent scroll when cart is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  if (!isRendered) return null

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shippingThreshold = 75
  const shippingCost = 15
  const isFreeShipping = subtotal >= shippingThreshold
  const amountToFreeShipping = shippingThreshold - subtotal
  const total = subtotal + (isFreeShipping || subtotal === 0 ? 0 : shippingCost)

  function handleWhatsAppCheckout() {
    let message = `⚡ NEW ORDER - RYZE HUB ⚡\n\n`
    items.forEach((item, index) => {
      const sizeStr = item.size ? ` (Size: ${item.size})` : ''
      message += `${index + 1}. ${item.name}${sizeStr} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}\n`
    })
    message += `\nSubtotal: $${subtotal.toFixed(2)}`
    message += `\nShipping: ${isFreeShipping ? 'FREE' : `$${shippingCost.toFixed(2)}`}`
    message += `\nTotal: $${total.toFixed(2)}\n\nThank you for choosing RYZE HUB!`

    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/212762595703?text=${encodedMessage}`, '_blank')
    if (onClearCart) onClearCart()
    if (onClose) onClose()
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex justify-end"
      aria-labelledby="cart-title"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop overlay */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
        style={{ opacity: slideIn ? 1 : 0 }}
        onClick={onClose}
      />

      {/* Cart Panel */}
      <div
        className="relative w-full max-w-md h-full flex flex-col transition-transform duration-300 ease-out"
        style={{
          background: 'linear-gradient(180deg, #0d0d0d 0%, #050505 100%)',
          borderLeft: '1px solid rgba(255,255,255,0.06)',
          transform: slideIn ? 'translateX(0)' : 'translateX(100%)',
          boxShadow: '-10px 0 40px rgba(0,0,0,0.8)',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.06]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag size={20} style={{ color: '#caff00' }} />
            <h2
              id="cart-title"
              className="font-headline font-black text-xl text-white tracking-widest uppercase"
              style={{ fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '0.08em' }}
            >
              YOUR WEAPONS
            </h2>
            <span
              className="text-xs px-2 py-0.5 rounded-full font-bold"
              style={{ background: 'rgba(202,255,0,0.1)', color: '#caff00' }}
            >
              {items.reduce((sum, item) => sum + item.quantity, 0)}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-xl text-gray-500 hover:text-white hover:bg-white/[0.05] transition-all duration-200"
            aria-label="Close cart"
          >
            <X size={20} />
          </button>
        </div>

        {/* Free Shipping Progress */}
        {items.length > 0 && (
          <div className="px-6 py-4 bg-white/[0.02] border-b border-white/[0.04]">
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-gray-400">
                {isFreeShipping ? (
                  <span className="font-bold text-white flex items-center gap-1">
                    🎉 YOU QUALIFY FOR FREE SHIPPING
                  </span>
                ) : (
                  <span>
                    Add <strong style={{ color: '#caff00' }}>${amountToFreeShipping.toFixed(2)}</strong> more for free shipping
                  </span>
                )}
              </span>
              <span className="font-semibold" style={{ color: isFreeShipping ? '#caff00' : '#888' }}>
                {isFreeShipping ? '100%' : `${Math.min(100, Math.round((subtotal / shippingThreshold) * 100))}%`}
              </span>
            </div>
            <div className="w-full h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${Math.min(100, (subtotal / shippingThreshold) * 100)}%`,
                  background: '#caff00',
                  boxShadow: '0 0 10px rgba(202,255,0,0.4)',
                }}
              />
            </div>
          </div>
        )}

        {/* Scrollable Items Container */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 custom-scrollbar">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-4 opacity-60">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)' }}
              >
                <ShoppingBag size={28} className="text-gray-600" />
              </div>
              <div>
                <p
                  className="font-headline font-black text-lg text-white uppercase tracking-wider"
                  style={{ fontFamily: 'Barlow Condensed, sans-serif' }}
                >
                  YOUR ARMORY IS EMPTY
                </p>
                <p className="text-xs text-gray-500 mt-1 max-w-[240px] mx-auto leading-relaxed">
                  Choose your equipment and boost your training today.
                </p>
              </div>
              <button
                onClick={() => {
                  onClose()
                  setTimeout(() => {
                    const el = document.getElementById('categories') || document.getElementById('products')
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth' })
                    }
                  }, 300)
                }}
                className="mt-2 px-6 py-2.5 rounded-xl text-xs font-bold tracking-widest uppercase transition-all duration-200 active:scale-95"
                style={{
                  background: 'transparent',
                  color: '#caff00',
                  border: '1px solid rgba(202,255,0,0.3)',
                  fontFamily: 'Barlow Condensed, sans-serif',
                }}
              >
                START SHOPPING
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 p-3 rounded-xl border border-white/[0.04] transition-colors"
                style={{ background: 'rgba(255,255,255,0.01)' }}
              >
                {/* Product Image */}
                <div
                  className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-neutral-900 border border-white/[0.05]"
                >
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between py-0.5">
                  <div>
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <h4
                          className="font-headline font-bold text-white text-sm uppercase truncate max-w-[180px]"
                          style={{ fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '0.04em' }}
                        >
                          {item.name}
                        </h4>
                        {item.size && (
                          <span className="inline-block text-[9px] px-1.5 py-0.5 rounded-sm font-black text-black mt-1"
                            style={{ background: '#caff00', fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '0.08em' }}>
                            SIZE: {item.size}
                          </span>
                        )}
                      </div>
                      <button
                        onClick={() => onRemove(item.id)}
                        className="text-gray-600 hover:text-red-500 transition-colors"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <p className="text-[11px] text-gray-500 mt-0.5 truncate">{item.subtitle}</p>
                  </div>

                  {/* Quantity & Price */}
                  <div className="flex justify-between items-end mt-2">
                    <div
                      className="flex items-center rounded-lg overflow-hidden border border-white/[0.08]"
                      style={{ background: 'rgba(0,0,0,0.3)' }}
                    >
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        className="p-1 px-2 text-gray-500 hover:text-white transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={11} strokeWidth={2.5} />
                      </button>
                      <span className="text-xs font-bold px-2 text-white min-w-[20px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="p-1 px-2 text-gray-500 hover:text-white transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus size={11} strokeWidth={2.5} />
                      </button>
                    </div>

                    <div className="text-right">
                      <span
                        className="font-headline font-black text-sm text-[#caff00]"
                        style={{ fontFamily: 'Barlow Condensed, sans-serif' }}
                      >
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary & Checkout */}
        {items.length > 0 && (
          <div className="p-6 border-t border-white/[0.06] bg-black/40 space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-gray-400">
                <span>Subtotal</span>
                <span className="font-semibold text-white">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xs text-gray-400">
                <span>Shipping</span>
                <span>
                  {isFreeShipping ? (
                    <span style={{ color: '#caff00' }}>FREE</span>
                  ) : (
                    `$${shippingCost.toFixed(2)}`
                  )}
                </span>
              </div>
              <div className="h-px bg-white/[0.04] my-2" />
              <div className="flex justify-between text-sm">
                <span className="font-bold text-white uppercase tracking-wider">Total</span>
                <span
                  className="font-headline font-black text-lg text-[#caff00]"
                  style={{ fontFamily: 'Barlow Condensed, sans-serif' }}
                >
                  ${total.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={handleWhatsAppCheckout}
              className="w-full bg-[#caff00] text-black font-black uppercase py-4 rounded-md transition-all duration-200 active:scale-[0.98]"
              style={{
                fontFamily: 'Barlow Condensed, sans-serif',
                letterSpacing: '0.15em',
                boxShadow: '0 0 25px rgba(202,255,0,0.2)',
              }}
            >
              PROCEED TO SECURE CHECKOUT ➔
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

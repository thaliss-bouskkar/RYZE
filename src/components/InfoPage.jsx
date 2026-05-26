import { useState } from 'react'
import { ArrowLeft, Mail, Phone, MapPin, Search, CheckCircle, Briefcase, ChevronDown, ChevronUp } from 'lucide-react'

export default function InfoPage({ pageKey, onBack }) {
  const [activeFaq, setActiveFaq] = useState(null)
  const [trackId, setTrackId] = useState('')
  const [trackResult, setTrackResult] = useState(null)
  const [contactSubmitted, setContactSubmitted] = useState(false)

  function handleTrack(e) {
    e.preventDefault()
    if (trackId.trim()) {
      setTrackResult({
        id: trackId,
        status: 'In Transit',
        eta: 'May 28, 2026',
        carrier: 'DHL Express',
        steps: [
          { name: 'Order Placed', done: true, date: 'May 25, 2026' },
          { name: 'Processing', done: true, date: 'May 25, 2026' },
          { name: 'Shipped', done: true, date: 'May 26, 2026' },
          { name: 'Out for Delivery', done: false, date: 'Pending' },
        ]
      })
    }
  }

  // MOCK CONTENT SELECTOR
  function renderContent() {
    switch (pageKey) {
      case 'faq':
        const faqs = [
          { q: 'How long does shipping take?', a: 'Standard shipping takes 3-5 business days. Express shipping takes 1-2 business days. Free shipping is automatically applied to orders over $75.' },
          { q: 'What is your return policy?', a: 'We offer a 30-day money-back guarantee. Items must be unopened, in original packaging, and in brand new condition. Sportswear must have original tags attached.' },
          { q: 'Are RYZE HUB supplements certified?', a: 'Yes. All our supplements are manufactured in CGMP-certified facilities, third-party tested for purity and heavy metals, and 100% compliant with FDA standards.' },
          { q: 'How do I change or cancel my order?', a: 'Please contact our support team immediately at support@ryzehub.com. Orders are processed quickly, but we will do our best to assist you before dispatch.' }
        ]
        return (
          <div className="space-y-4 max-w-2xl mx-auto">
            <h3 className="font-headline font-black text-2xl mb-6 uppercase tracking-wider text-[#caff00]">Frequently Asked Questions</h3>
            {faqs.map((faq, i) => (
              <div key={i} className="border border-white/[0.06] rounded-xl overflow-hidden bg-white/[0.01]">
                <button
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left font-semibold text-white hover:bg-white/[0.02] transition-colors"
                >
                  <span>{faq.q}</span>
                  {activeFaq === i ? <ChevronUp size={16} className="text-[#caff00]" /> : <ChevronDown size={16} />}
                </button>
                {activeFaq === i && (
                  <div className="p-5 pt-0 text-sm text-gray-400 border-t border-white/[0.04] bg-black/20 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        )

      case 'shipping-&-returns':
        return (
          <div className="space-y-6 max-w-2xl mx-auto text-gray-400 text-sm leading-relaxed">
            <h3 className="font-headline font-black text-2xl mb-4 uppercase tracking-wider text-white">Shipping & Returns policy</h3>
            <div className="space-y-4">
              <h4 className="font-black text-[#caff00] uppercase tracking-wider">1. Domestic Shipping</h4>
              <p>We process orders Monday through Friday (excluding holidays). All orders ship within 24 hours. Standard delivery is free for orders over $75, otherwise costing a flat rate of $15.</p>
              <h4 className="font-black text-[#caff00] uppercase tracking-wider">2. International Shipping</h4>
              <p>We ship worldwide via DHL Express. Rates are calculated at checkout based on weight and destination country. Delivery generally takes 4-7 business days.</p>
              <h4 className="font-black text-[#caff00] uppercase tracking-wider">3. Hassle-Free Returns</h4>
              <p>If you are not completely satisfied, you may return eligible items within 30 days of delivery. Returns are processed within 5-7 business days of receiving the package back at our warehouse.</p>
            </div>
          </div>
        )

      case 'size-guide':
        return (
          <div className="space-y-8 max-w-2xl mx-auto">
            <h3 className="font-headline font-black text-2xl uppercase tracking-wider text-white text-center">Apparel Size Chart</h3>
            <div className="space-y-4">
              <h4 className="font-black text-[#caff00] text-sm uppercase tracking-widest">Men's Tops & Tees (Inches)</h4>
              <table className="w-full text-left text-xs border border-white/[0.08] rounded-xl overflow-hidden">
                <thead>
                  <tr className="bg-white/[0.03] text-white font-bold border-b border-white/[0.08]">
                    <th className="p-3.5">Size</th>
                    <th className="p-3.5">Chest</th>
                    <th className="p-3.5">Waist</th>
                  </tr>
                </thead>
                <tbody className="text-gray-400">
                  <tr className="border-b border-white/[0.04]"><td className="p-3.5 font-bold text-white">S</td><td className="p-3.5">34 - 36</td><td className="p-3.5">28 - 30</td></tr>
                  <tr className="border-b border-white/[0.04]"><td className="p-3.5 font-bold text-white">M</td><td className="p-3.5">38 - 40</td><td className="p-3.5">32 - 34</td></tr>
                  <tr className="border-b border-white/[0.04]"><td className="p-3.5 font-bold text-white">L</td><td className="p-3.5">42 - 44</td><td className="p-3.5">36 - 38</td></tr>
                  <tr className="border-b border-white/[0.04]"><td className="p-3.5 font-bold text-white">XL</td><td className="p-3.5">46 - 48</td><td className="p-3.5">40 - 42</td></tr>
                </tbody>
              </table>
            </div>
            <div className="space-y-4">
              <h4 className="font-black text-[#caff00] text-sm uppercase tracking-widest">Women's Tops & Leggings (Inches)</h4>
              <table className="w-full text-left text-xs border border-white/[0.08] rounded-xl overflow-hidden">
                <thead>
                  <tr className="bg-white/[0.03] text-white font-bold border-b border-white/[0.08]">
                    <th className="p-3.5">Size</th>
                    <th className="p-3.5">Bust</th>
                    <th className="p-3.5">Waist</th>
                  </tr>
                </thead>
                <tbody className="text-gray-400">
                  <tr className="border-b border-white/[0.04]"><td className="p-3.5 font-bold text-white">S</td><td className="p-3.5">32 - 34</td><td className="p-3.5">25 - 27</td></tr>
                  <tr className="border-b border-white/[0.04]"><td className="p-3.5 font-bold text-white">M</td><td className="p-3.5">35 - 37</td><td className="p-3.5">28 - 30</td></tr>
                  <tr className="border-b border-white/[0.04]"><td className="p-3.5 font-bold text-white">L</td><td className="p-3.5">38 - 40</td><td className="p-3.5">31 - 33</td></tr>
                  <tr className="border-b border-white/[0.04]"><td className="p-3.5 font-bold text-white">XL</td><td className="p-3.5">41 - 43</td><td className="p-3.5">34 - 36</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        )

      case 'track-order':
        return (
          <div className="space-y-6 max-w-md mx-auto">
            <h3 className="font-headline font-black text-2xl uppercase tracking-wider text-white text-center">Track your shipment</h3>
            <form onSubmit={handleTrack} className="flex gap-2">
              <input
                type="text"
                required
                value={trackId}
                onChange={(e) => setTrackId(e.target.value)}
                placeholder="Enter tracking ID (e.g. RYZE-1029)..."
                className="flex-1 px-4 py-3 rounded-xl text-sm bg-neutral-900 border border-white/[0.08] text-white placeholder-gray-600 outline-none focus:border-[#caff00] transition-colors"
              />
              <button type="submit" className="px-5 py-3 rounded-xl bg-[#caff00] text-black font-black text-sm tracking-wider uppercase active:scale-95 transition-transform">
                TRACK
              </button>
            </form>

            {trackResult && (
              <div className="mt-8 p-5 rounded-xl border border-white/[0.06] bg-white/[0.01] space-y-5 animate-fade-in">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-500">Order ID: <strong className="text-white">{trackResult.id}</strong></span>
                  <span className="px-2 py-0.5 rounded font-bold bg-[#caff00]/10 text-[#caff00]">{trackResult.status}</span>
                </div>
                <div className="text-sm">
                  <span className="text-gray-400">Carrier:</span> <strong className="text-white">{trackResult.carrier}</strong>
                  <br />
                  <span className="text-gray-400">Est. Delivery:</span> <strong className="text-white">{trackResult.eta}</strong>
                </div>

                <div className="space-y-4 pt-3 border-t border-white/[0.04]">
                  {trackResult.steps.map((s, idx) => (
                    <div key={idx} className="flex gap-3 items-start">
                      <div className="mt-1 flex-shrink-0">
                        {s.done ? (
                          <CheckCircle size={14} className="text-[#caff00]" />
                        ) : (
                          <div className="w-3.5 h-3.5 rounded-full border-2 border-neutral-700" />
                        )}
                      </div>
                      <div className="text-xs">
                        <p className={s.done ? "text-white font-bold" : "text-gray-600"}>{s.name}</p>
                        <p className="text-[10px] text-gray-500">{s.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )

      case 'contact-us':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
            {/* Contact info */}
            <div className="space-y-6">
              <h3 className="font-headline font-black text-3xl uppercase tracking-wider text-white">GET IN TOUCH</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Have questions about our gear, sizing, or shipment status? Send us a message and our elite support team will respond within 12 hours.
              </p>
              <div className="space-y-4 pt-4 text-sm">
                <div className="flex items-center gap-3 text-gray-300">
                  <Mail size={16} className="text-[#caff00]" />
                  <span>support@ryzehub.com</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <Phone size={16} className="text-[#caff00]" />
                  <span>+212 762-595703</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <MapPin size={16} className="text-[#caff00]" />
                  <span>Fkih Ben Salah Ouled Sidi Chennane</span>
                </div>
              </div>
            </div>

            {/* Contact form */}
            <div className="p-6 rounded-2xl border border-white/[0.06] bg-white/[0.01]">
              {contactSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center gap-3 py-10 animate-fade-in">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center bg-[#caff00]/10 border border-[#caff00]">
                    <CheckCircle size={22} className="text-[#caff00]" />
                  </div>
                  <h4 className="font-headline font-black text-xl text-white uppercase tracking-wider">MESSAGE SENT!</h4>
                  <p className="text-xs text-gray-500">We will reach out to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setContactSubmitted(true) }} className="space-y-4">
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    className="w-full px-4 py-3 rounded-xl text-xs bg-neutral-900 border border-white/[0.08] text-white placeholder-gray-600 outline-none focus:border-[#caff00] transition-colors"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    className="w-full px-4 py-3 rounded-xl text-xs bg-neutral-900 border border-white/[0.08] text-white placeholder-gray-600 outline-none focus:border-[#caff00] transition-colors"
                  />
                  <textarea
                    rows={4}
                    required
                    placeholder="Your Message..."
                    className="w-full px-4 py-3 rounded-xl text-xs bg-neutral-900 border border-white/[0.08] text-white placeholder-gray-600 outline-none focus:border-[#caff00] transition-colors resize-none"
                  />
                  <button type="submit" className="w-full py-3.5 rounded-xl bg-[#caff00] text-black font-black text-xs tracking-widest uppercase active:scale-95 transition-transform"
                    style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>
                    SEND MESSAGE
                  </button>
                </form>
              )}
            </div>
          </div>
        )

      case 'about-ryze-hub':
        return (
          <div className="space-y-6 max-w-2xl mx-auto text-gray-400 text-sm leading-relaxed">
            <h3 className="font-headline font-black text-2xl mb-4 uppercase tracking-wider text-white">ABOUT RYZE HUB</h3>
            <p>Founded in 2026, RYZE HUB represents the peak of fitness technology and style. We cater to elite athletes and beginners alike, providing products that help individuals surpass their physical boundaries.</p>
            <p>Our supplements are formulated with pure, scientifically-proven ingredients to accelerate muscle growth and cellular recovery. Our sportswear features Dry-Fit technology to provide absolute comfort during intense movements. Our equipment is heavy-duty and engineered to endure years of strain.</p>
            <p className="border-l-2 border-[#caff00] pl-4 italic text-white my-6">"We do not just build bodies — we fuel ambition, one rep at a time."</p>
          </div>
        )

      case 'careers':
        const positions = [
          { title: 'Supplement Formulation Chemist', location: 'Las Vegas, NV · Full-time', dept: 'R&D' },
          { title: 'Lead Sportswear Apparel Designer', location: 'Remote / Global · Full-time', dept: 'Apparel' },
          { title: 'Global Supply Chain Coordinator', location: 'Las Vegas, NV · Full-time', dept: 'Operations' },
        ]
        return (
          <div className="space-y-6 max-w-2xl mx-auto">
            <h3 className="font-headline font-black text-2xl uppercase tracking-wider text-white">CAREER OPPORTUNITIES</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">Want to shape the future of sports science and fitness apparel? Join our fast-growing elite team.</p>
            <div className="space-y-4">
              {positions.map((pos, i) => (
                <div key={i} className="flex justify-between items-center p-4 rounded-xl border border-white/[0.05] bg-white/[0.01]">
                  <div>
                    <h4 className="text-white font-bold text-sm flex items-center gap-2">
                      <Briefcase size={14} className="text-[#caff00]" />
                      {pos.title}
                    </h4>
                    <p className="text-[11px] text-gray-500 mt-1">{pos.location} · {pos.dept}</p>
                  </div>
                  <button
                    onClick={() => {
                      const message = `Hello RYZE HUB, I would like to apply for the position of "${pos.title}" (${pos.location}). Please let me know the application process.`
                      window.open(`https://wa.me/212762595703?text=${encodeURIComponent(message)}`, '_blank')
                    }}
                    className="px-4 py-2 rounded-lg bg-[#caff00] text-black font-black text-xs tracking-wider uppercase active:scale-95 transition-transform"
                  >
                    APPLY
                  </button>
                </div>
              ))}
            </div>
          </div>
        )

      case 'press':
        return (
          <div className="space-y-6 max-w-2xl mx-auto">
            <h3 className="font-headline font-black text-2xl uppercase tracking-wider text-white">PRESS & NEWSROOM</h3>
            <div className="space-y-6 text-sm text-gray-400 leading-relaxed">
              <div>
                <span className="text-[10px] text-[#caff00] font-black uppercase">May 15, 2026</span>
                <h4 className="text-white font-bold text-base mt-1">RYZE HUB partners with elite national athletes for the 2026 fitness campaign.</h4>
                <p className="mt-2">RYZE HUB is proud to announce its partnership with 12 world-class athletes across gymnastics, weightlifting, and athletics to promote high-performance sportswear.</p>
              </div>
              <div className="h-px bg-white/[0.04]" />
              <div>
                <span className="text-[10px] text-[#caff00] font-black uppercase">April 2, 2026</span>
                <h4 className="text-white font-bold text-base mt-1">Announcing the release of the RYZE Whey Protein formula updates.</h4>
                <p className="mt-2">RYZE HUB has revised its protein blend to include micro-filtered grass-fed whey with improved enzyme bio-availability, ensuring quicker muscle recovery.</p>
              </div>
            </div>
          </div>
        )

      case 'affiliates':
        return (
          <div className="space-y-6 max-w-2xl mx-auto text-gray-400 text-sm leading-relaxed text-center">
            <h3 className="font-headline font-black text-3xl uppercase tracking-wider text-white">ATHLETE AFFILIATE PROGRAM</h3>
            <p className="max-w-md mx-auto mt-3">Represent the absolute best brand in the fitness space. Earn 10% commission on every order processed using your code.</p>
            <div className="py-6">
              <button
                onClick={() => {
                  const message = 'Hello RYZE HUB, I would like to join the Athlete Affiliate Program! Please let me know the details.'
                  window.open(`https://wa.me/212762595703?text=${encodeURIComponent(message)}`, '_blank')
                }}
                className="px-8 py-3.5 rounded-xl bg-[#caff00] text-black font-black text-sm tracking-widest uppercase active:scale-95 transition-transform"
                style={{ fontFamily: 'Barlow Condensed, sans-serif' }}
              >
                APPLY TO JOIN THE TEAM
              </button>
            </div>
            <p className="text-xs text-gray-600">Open to athletes, content creators, and gym coaches globally.</p>
          </div>
        )

      case 'privacy-policy':
        return (
          <div className="space-y-6 max-w-2xl mx-auto text-gray-400 text-xs leading-relaxed">
            <h3 className="font-headline font-black text-2xl uppercase tracking-wider text-white text-center">PRIVACY POLICY</h3>
            <p>Your privacy is critical to us. RYZE HUB collects only necessary user information (such as shipping details and checkout contacts) during transaction processes.</p>
            <p>We do not sell, rent, or distribute any user data to third-party marketing companies. All checkout transactions are secured using 100% encrypted SSL systems.</p>
            <p>For inquiries, please contact privacy@ryzehub.com.</p>
          </div>
        )

      default:
        return <p className="text-center text-gray-400">Page not found.</p>
    }
  }

  return (
    <div className="min-h-screen pt-28 pb-20 px-5 sm:px-10 bg-[#080808]">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-[#caff00] hover:text-white transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          BACK TO STORE
        </button>
        <div className="border border-white/[0.05] rounded-3xl p-8 sm:p-12" style={{ background: '#0c0c0c' }}>
          {renderContent()}
        </div>
      </div>
    </div>
  )
}

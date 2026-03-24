import { Heart, Mail, Phone, Globe, ArrowRight } from 'lucide-react'

const partners = [
  { who: 'Krankenkassen', offer: 'Koordinierte Versorgung, Qualitätssicherung', seek: 'Direktverträge & Abrechnungspartnerschaft' },
  { who: 'Stiftungen', offer: 'Wirkungsmessung, gesellschaftl. Sichtbarkeit', seek: 'Anschubfinanzierung & Hilfsfonds' },
  { who: 'Unternehmen', offer: 'CSR-Sichtbarkeit, Mitarbeiterprojekte', seek: 'Sachspenden & Sponsoring' },
  { who: 'Kommunen', offer: 'Entlastung kommunaler Sozialdienste', seek: 'Kooperationsvereinbarungen' },
]

export default function Footer() {
  return (
    <>
      {/* Partnership section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block text-primary font-semibold text-sm tracking-widest uppercase mb-4">Partnerschaft</span>
            <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">
              Was wir suchen — was wir bieten.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto mb-8">
            {partners.map(({ who, offer, seek }) => (
              <div key={who} className="bg-offwhite rounded-2xl p-6 hover:shadow-md transition-shadow">
                <h4 className="text-lg font-bold text-navy mb-3">{who}</h4>
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <span className="text-accent font-bold text-sm mt-0.5 flex-shrink-0">Wir bieten:</span>
                    <span className="text-gray-600 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>{offer}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-primary font-bold text-sm mt-0.5 flex-shrink-0">Wir suchen:</span>
                    <span className="text-gray-600 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>{seek}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / CTA section */}
      <section id="kontakt" className="py-24" style={{ background: 'linear-gradient(135deg, #1E2761 0%, #028090 100%)' }}>
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Gemeinsam.
            </h2>
            <p className="text-xl text-white/80 mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>
              Unser Ziel: <strong className="text-accent">500 Familien in 3 Jahren</strong> aktiv begleiten.
            </p>
            <p className="text-white/60" style={{ fontFamily: "'Inter', sans-serif" }}>
              Wir beweisen, dass ganzheitliche Entlastung möglich, finanzierbar und skalierbar ist.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-8 text-center">Kontakt aufnehmen</h3>
            <form className="space-y-5" onSubmit={e => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">Name</label>
                  <input type="text" placeholder="Ihr Name" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors" />
                </div>
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">E-Mail</label>
                  <input type="email" placeholder="ihre@email.de" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors" />
                </div>
              </div>
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">Organisation</label>
                <input type="text" placeholder="Ihre Organisation (optional)" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors" />
              </div>
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">Nachricht</label>
                <textarea rows={4} placeholder="Wie können wir zusammenarbeiten?" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors resize-none" />
              </div>
              <button type="submit" className="w-full bg-accent text-navy font-bold py-4 rounded-xl hover:bg-accent/90 transition-colors flex items-center justify-center gap-2 text-lg shadow-lg">
                Nachricht senden <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer bar */}
      <footer className="bg-navy py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-white/60 text-sm">
            <Heart className="w-4 h-4 fill-primary text-primary" />
            <span>&copy; 2026 Dachorganisation. Alle Rechte vorbehalten.</span>
          </div>
          <div className="flex items-center gap-6 text-white/40 text-sm">
            <a href="#" className="hover:text-white/70 transition-colors flex items-center gap-1"><Mail className="w-3.5 h-3.5" /> Kontakt</a>
            <a href="#" className="hover:text-white/70 transition-colors flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> Telefon</a>
            <a href="#" className="hover:text-white/70 transition-colors flex items-center gap-1"><Globe className="w-3.5 h-3.5" /> Website</a>
          </div>
        </div>
      </footer>
    </>
  )
}

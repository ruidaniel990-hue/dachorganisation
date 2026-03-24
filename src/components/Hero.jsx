import { ArrowDown, Shield, Smartphone, Users } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ background: 'linear-gradient(135deg, #1E2761 0%, #028090 60%, #00A896 100%)' }}>
      {/* Decorative circles */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-24">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-5 py-2 mb-8 border border-white/20">
          <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
          <span className="text-white/90 text-sm font-medium">Für Familien mit mehrfachbehinderten Kindern</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
          Familien entlasten.
          <br />
          <span className="text-accent">Sofort. Vollständig.</span>
        </h1>

        <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto mb-12 leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
          Eine Dachorganisation, die Case-Management, digitale Plattform und Sofortversorgung vereint — damit Familien sich auf das Wichtigste konzentrieren können.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <a href="#kontakt" className="bg-white text-navy px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition-colors shadow-lg shadow-black/20">
            Kontakt aufnehmen
          </a>
          <a href="#problem" className="border-2 border-white/30 text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-white/10 transition-colors">
            Mehr erfahren
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto mb-12">
          {[
            { icon: Users, label: 'Case-Management', desc: 'Persönlicher Ansprechpartner' },
            { icon: Smartphone, label: 'Digitale Plattform', desc: 'Alle Leistungen auf einen Blick' },
            { icon: Shield, label: 'Sofortversorgung', desc: 'Familie wartet nie' },
          ].map(({ icon: Icon, label, desc }) => (
            <div key={label} className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/10">
              <Icon className="w-8 h-8 text-accent mx-auto mb-3" />
              <div className="text-white font-semibold text-sm">{label}</div>
              <div className="text-white/60 text-xs mt-1">{desc}</div>
            </div>
          ))}
        </div>

        <a href="#problem" className="inline-block animate-bounce">
          <ArrowDown className="w-6 h-6 text-white/50" />
        </a>
      </div>
    </section>
  )
}

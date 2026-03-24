import { TrendingUp, Landmark, Wifi, Network } from 'lucide-react'

const reasons = [
  { icon: TrendingUp, title: '214.000 schwerbehinderte Kinder', desc: 'In Deutschland — mehr Kinder überleben dank medizinischem Fortschritt, viele mit Beeinträchtigungen.' },
  { icon: Landmark, title: 'UN-BRK & BTHG-Reform', desc: 'Politischer Handlungsdruck für Inklusion schafft Raum für neue Versorgungsmodelle.' },
  { icon: Wifi, title: 'Digitalisierung als Hebel', desc: 'Erstmals ist eine echte Plattform-Bündelung technisch realisierbar.' },
  { icon: Network, title: 'Netzwerk vorhanden', desc: 'Direkte Kontakte zu Kassen, Förderstellen & Leistungsanbietern bereits geknüpft.' },
]

export default function WhyNow() {
  return (
    <section className="py-24 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1E2761 0%, #028090 100%)' }}>
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block text-accent font-semibold text-sm tracking-widest uppercase mb-4">Warum jetzt</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Der Moment ist jetzt.
          </h2>
          <p className="text-white/70 text-lg max-w-xl mx-auto" style={{ fontFamily: "'Inter', sans-serif" }}>
            Alles kommt zusammen — Bedarf, Technologie, politischer Wille und ein bestehendes Netzwerk.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {reasons.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:bg-white/15 transition-colors">
              <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center mb-4">
                <Icon className="w-6 h-6 text-accent" />
              </div>
              <h4 className="text-xl font-bold text-white mb-2">{title}</h4>
              <p className="text-white/70 leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>{desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-3 bg-white/10 rounded-full px-8 py-4 border border-white/20">
            <span className="text-accent font-bold text-lg">Marktlücke belegt:</span>
            <span className="text-white/90" style={{ fontFamily: "'Inter', sans-serif" }}>Kein Anbieter kombiniert Sofortversorgung + Plattform + Case-Management</span>
          </div>
        </div>
      </div>
    </section>
  )
}

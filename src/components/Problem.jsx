import { Clock, Building2, HeartCrack, Hourglass, Quote } from 'lucide-react'

const stats = [
  { icon: Clock, value: 'Stunden', unit: 'pro Woche', desc: 'verlieren Eltern für Anträge, Recherche & Koordination' },
  { icon: Building2, value: '7+', unit: 'Behörden', desc: 'müssen Familien gleichzeitig navigieren' },
  { icon: HeartCrack, value: '214.000', unit: 'Kinder betroffen', desc: 'schwerbehinderte Kinder & Jugendliche in Deutschland (Destatis 2024)' },
  { icon: Hourglass, value: 'Monate', unit: 'Wartezeit', desc: 'auf Hilfsmittel, Therapien & Entscheidungen' },
]

export default function Problem() {
  return (
    <section id="problem" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block text-primary font-semibold text-sm tracking-widest uppercase mb-4">Das Problem</span>
          <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">
            Familien kämpfen alleine.
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto" style={{ fontFamily: "'Inter', sans-serif" }}>
            Ein behindertes Kind bedeutet nicht nur tägliche Fürsorge — es bedeutet endlose Bürokratie, zersplitterte Systeme und kein Ende in Sicht.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map(({ icon: Icon, value, unit, desc }) => (
            <div key={value} className="bg-offwhite rounded-2xl p-8 text-center group hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-primary/20 transition-colors">
                <Icon className="w-7 h-7 text-primary" />
              </div>
              <div className="text-4xl font-bold text-navy mb-1">{value}</div>
              <div className="text-primary font-semibold text-sm mb-3">{unit}</div>
              <p className="text-gray-500 text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>{desc}</p>
            </div>
          ))}
        </div>

        <div className="relative max-w-3xl mx-auto bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl p-10 text-center">
          <Quote className="w-10 h-10 text-primary/20 mx-auto mb-4" />
          <blockquote className="text-xl md:text-2xl text-navy font-medium italic leading-relaxed mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            „Die Zeit, die ich für Anträge brauche, fehlt meinem Kind."
          </blockquote>
          <cite className="text-gray-500 text-sm not-italic" style={{ fontFamily: "'Inter', sans-serif" }}>
            — Mutter eines 7-jährigen Kindes mit Mehrfachbehinderung
          </cite>
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-3 bg-navy/5 rounded-full px-6 py-3">
            <span className="text-3xl font-bold text-navy">214.000</span>
            <span className="text-gray-600 text-sm text-left leading-tight" style={{ fontFamily: "'Inter', sans-serif" }}>schwerbehinderte Kinder<br />in Deutschland (Destatis 2024)</span>
          </div>
        </div>
      </div>
    </section>
  )
}

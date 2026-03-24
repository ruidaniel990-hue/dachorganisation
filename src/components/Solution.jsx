import { Users, Smartphone, Shield, ArrowRight } from 'lucide-react'

const pillars = [
  {
    icon: Users,
    title: 'Case-Management',
    desc: 'Jede Familie bekommt einen persönlichen Ansprechpartner, der koordiniert, begleitet und entlastet.',
    color: 'from-primary to-primary-dark',
    iconBg: 'bg-primary',
  },
  {
    icon: Smartphone,
    title: 'Digitale Plattform',
    desc: 'Alle Leistungen auf einen Blick — buchbar, koordinierbar und dokumentiert in Web und App.',
    color: 'from-secondary to-primary',
    iconBg: 'bg-secondary',
  },
  {
    icon: Shield,
    title: 'Sofortversorgung',
    desc: 'Familie wartet nie — wir tragen das Risiko vor und rechnen im Hintergrund mit Kassen und Ämtern ab.',
    color: 'from-accent to-secondary',
    iconBg: 'bg-accent',
  },
]

export default function Solution() {
  return (
    <section id="loesung" className="py-24 bg-offwhite">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block text-primary font-semibold text-sm tracking-widest uppercase mb-4">Unsere Lösung</span>
          <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">
            Eine Dachorganisation.
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto" style={{ fontFamily: "'Inter', sans-serif" }}>
            Alles gebündelt. Jederzeit buchbar. Drei Säulen, ein Ziel.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map(({ icon: Icon, title, desc, iconBg }, i) => (
            <div key={title} className="relative bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 group overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-secondary to-accent opacity-0 group-hover:opacity-100 transition-opacity rounded-t-3xl" />
              <div className={`w-16 h-16 ${iconBg} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}>
                <Icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-navy mb-3" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{title}</h3>
              <p className="text-gray-500 leading-relaxed mb-6" style={{ fontFamily: "'Inter', sans-serif" }}>{desc}</p>
              <a href="#plattform" className="inline-flex items-center gap-2 text-primary font-semibold text-sm group-hover:gap-3 transition-all">
                Mehr erfahren <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

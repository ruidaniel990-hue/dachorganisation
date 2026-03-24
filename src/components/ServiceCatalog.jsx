import { Activity, HeartHandshake, GraduationCap, Palmtree, BedDouble, Accessibility, Scale, Users } from 'lucide-react'

const services = [
  { icon: Activity, title: 'Therapien', desc: 'Ergo, Logo, Physio, ABA', color: 'bg-primary' },
  { icon: HeartHandshake, title: 'Pflege', desc: 'Intensiv, Assistenz, Nacht', color: 'bg-secondary' },
  { icon: GraduationCap, title: 'Kita & Schule', desc: 'Schulbegleitung, Förder-Kita', color: 'bg-accent' },
  { icon: Palmtree, title: 'Ferien', desc: 'Inklusive Familienreisen', color: 'bg-primary' },
  { icon: BedDouble, title: 'Kurzzeitpflege', desc: 'Entlastung für Eltern', color: 'bg-secondary' },
  { icon: Accessibility, title: 'Hilfsmittel', desc: 'Rollstuhl, Komm.-Hilfen', color: 'bg-accent' },
  { icon: Scale, title: 'Beratung', desc: 'Recht, Krise, Soziales', color: 'bg-primary' },
  { icon: Users, title: 'Gemeinschaft', desc: 'Elterngruppen, Events', color: 'bg-secondary' },
]

export default function ServiceCatalog() {
  return (
    <section id="leistungen" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block text-primary font-semibold text-sm tracking-widest uppercase mb-4">Leistungskatalog</span>
          <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">
            Alles gebündelt.
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto" style={{ fontFamily: "'Inter', sans-serif" }}>
            Auf einer Plattform — von Therapie über Pflege bis Gemeinschaft.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {services.map(({ icon: Icon, title, desc, color }) => (
            <div key={title} className="bg-offwhite rounded-2xl p-6 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
              <div className={`w-14 h-14 ${color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md group-hover:scale-110 transition-transform`}>
                <Icon className="w-7 h-7 text-white" />
              </div>
              <h4 className="text-lg font-bold text-navy mb-1">{title}</h4>
              <p className="text-gray-500 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

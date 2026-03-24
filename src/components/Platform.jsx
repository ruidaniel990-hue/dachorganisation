import { CalendarCheck, Newspaper, LayoutDashboard, FileText, MessageCircle, UsersRound } from 'lucide-react'

const features = [
  { icon: CalendarCheck, title: 'Buchung', desc: 'Therapie, Pflege, Ferien direkt buchen', color: 'bg-primary' },
  { icon: Newspaper, title: 'Information', desc: 'Nur relevante Neuigkeiten & Angebote', color: 'bg-secondary' },
  { icon: LayoutDashboard, title: 'Koordination', desc: 'Alle Termine & Leistungen im Überblick', color: 'bg-accent' },
  { icon: FileText, title: 'Dokumente', desc: 'Bescheide & Berichte digital gespeichert', color: 'bg-primary' },
  { icon: MessageCircle, title: 'Case-Manager', desc: 'Direkter Chat mit dem persönlichen Betreuer', color: 'bg-secondary' },
  { icon: UsersRound, title: 'Gemeinschaft', desc: 'Vernetzung mit anderen betroffenen Familien', color: 'bg-accent' },
]

export default function Platform() {
  return (
    <section id="plattform" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block text-primary font-semibold text-sm tracking-widest uppercase mb-4">Digitale Plattform</span>
            <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">
              Eine App. Alles drin.
            </h2>
            <p className="text-gray-500 text-lg mb-8 leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
              Die zentrale Plattform für alle Leistungen, Dokumente und Kontakte — übersichtlich, einfach und immer erreichbar.
            </p>

            {/* Phone mockup */}
            <div className="relative w-64 h-[480px] mx-auto lg:mx-0 bg-navy rounded-[3rem] p-3 shadow-2xl">
              <div className="w-full h-full bg-gradient-to-b from-primary to-secondary rounded-[2.4rem] flex flex-col items-center justify-center p-6">
                <div className="w-12 h-1.5 bg-white/30 rounded-full mb-8" />
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-4">
                  <LayoutDashboard className="w-8 h-8 text-white" />
                </div>
                <div className="text-white font-bold text-lg mb-1">Dashboard</div>
                <div className="text-white/60 text-xs mb-6">Alle Leistungen im Blick</div>
                <div className="w-full space-y-2">
                  {['Nächster Termin: Ergotherapie', 'Neue Nachricht vom Case-Manager', '2 Dokumente bereit'].map(t => (
                    <div key={t} className="bg-white/15 rounded-xl px-4 py-3 text-white/90 text-xs">
                      {t}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {features.map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="bg-offwhite rounded-2xl p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-300 group">
                <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-lg font-bold text-navy mb-1">{title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

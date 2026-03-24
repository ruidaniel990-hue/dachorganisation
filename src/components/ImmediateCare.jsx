import { ClipboardList, Search, Zap, Receipt, LifeBuoy, RefreshCw } from 'lucide-react'

const steps = [
  { num: 1, icon: ClipboardList, title: 'Bedarf', desc: 'Familie meldet über App', color: 'bg-primary' },
  { num: 2, icon: Search, title: 'Prüfung', desc: 'Intern, schnell, fachlich', color: 'bg-primary-dark' },
  { num: 3, icon: Zap, title: 'Sofort', desc: 'Mittel wird bereitgestellt', color: 'bg-secondary' },
  { num: 4, icon: Receipt, title: 'Abrechnung', desc: 'Wir rechnen mit Kasse/Amt ab', color: 'bg-accent' },
  { num: 5, icon: LifeBuoy, title: 'Fallback', desc: 'Kasse ablehnt? Stiftungsfonds', color: 'bg-primary' },
]

export default function ImmediateCare() {
  return (
    <section className="py-24 bg-offwhite">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block text-primary font-semibold text-sm tracking-widest uppercase mb-4">Sofortversorgung</span>
          <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">
            Familie wartet nie.
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto" style={{ fontFamily: "'Inter', sans-serif" }}>
            Vom Bedarf bis zur Versorgung — in Stunden statt Monaten.
          </p>
        </div>

        {/* Desktop: horizontal stepper */}
        <div className="hidden lg:block mb-16">
          <div className="relative flex items-start justify-between max-w-5xl mx-auto">
            {/* Connecting line */}
            <div className="absolute top-8 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-primary via-secondary to-accent" />

            {steps.map(({ num, icon: Icon, title, desc, color }) => (
              <div key={num} className="relative flex flex-col items-center text-center w-1/5">
                <div className={`relative z-10 w-16 h-16 ${color} rounded-2xl flex items-center justify-center shadow-lg mb-4`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <span className="text-xs font-bold text-primary mb-1">Schritt {num}</span>
                <h4 className="text-lg font-bold text-navy mb-1">{title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile: vertical stepper */}
        <div className="lg:hidden space-y-6 mb-16">
          {steps.map(({ num, icon: Icon, title, desc, color }, i) => (
            <div key={num} className="flex items-start gap-4">
              <div className="flex flex-col items-center">
                <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center shadow-md`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                {i < steps.length - 1 && <div className="w-0.5 h-8 bg-gradient-to-b from-primary to-accent mt-2" />}
              </div>
              <div className="pt-1">
                <span className="text-xs font-bold text-primary">Schritt {num}</span>
                <h4 className="text-lg font-bold text-navy">{title}</h4>
                <p className="text-gray-500 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Cycle note */}
        <div className="max-w-2xl mx-auto bg-white rounded-2xl p-6 flex items-center gap-4 shadow-sm">
          <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
            <RefreshCw className="w-6 h-6 text-accent" />
          </div>
          <p className="text-gray-600 text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
            <strong className="text-navy">Kreislauf:</strong> Rückerstattungen durch Kassen & Förderstellen fließen zurück in den Hilfsfonds — der Kreislauf trägt sich selbst.
          </p>
        </div>
      </div>
    </section>
  )
}

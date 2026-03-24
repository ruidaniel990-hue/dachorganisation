import { useState } from 'react'
import { Menu, X, Heart } from 'lucide-react'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const links = [
    { href: '#problem', label: 'Problem' },
    { href: '#loesung', label: 'Lösung' },
    { href: '#plattform', label: 'Plattform' },
    { href: '#leistungen', label: 'Leistungen' },
    { href: '#kontakt', label: 'Kontakt' },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 text-primary font-bold text-xl">
          <Heart className="w-6 h-6 fill-primary text-primary" />
          <span style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Dachorganisation für Menschen mit Behinderung</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">
              {l.label}
            </a>
          ))}
          <a href="#kontakt" className="bg-primary text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-primary-dark transition-colors">
            Kontakt aufnehmen
          </a>
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden text-gray-700">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-3">
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block text-gray-600 hover:text-primary font-medium">
              {l.label}
            </a>
          ))}
          <a href="#kontakt" onClick={() => setOpen(false)} className="block bg-primary text-white text-center px-5 py-2.5 rounded-full font-semibold mt-2">
            Kontakt aufnehmen
          </a>
        </div>
      )}
    </nav>
  )
}

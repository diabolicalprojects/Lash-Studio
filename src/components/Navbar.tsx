import { useState, useEffect } from 'react'
import { Menu, X, Sparkles } from 'lucide-react'

const navLinks = [
  { label: 'Inicio', href: '#hero' },
  { label: 'Servicios', href: '#services' },
  { label: 'Galería', href: '#gallery' },
  { label: 'Sobre mí', href: '#about' },
]

const CTA_URL = 'https://demo.diabolicalservices.tech/'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      id="navbar"
      className={`fixed top-4 left-4 right-4 z-50 rounded-2xl transition-all duration-300 ${
        scrolled
          ? 'glass-card shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-6xl flex items-center justify-between px-6 py-3">
        {/* Logo */}
        <a
          href="#hero"
          className="flex items-center gap-2 cursor-pointer group"
        >
          <Sparkles className="w-5 h-5 text-blush-500 transition-transform duration-300 group-hover:rotate-12" />
          <span className="font-display text-xl font-semibold tracking-tight text-blush-900">
            Lash Studio
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-blush-800 hover:text-blush-500 transition-colors duration-200 cursor-pointer"
            >
              {link.label}
            </a>
          ))}
          <a
            href={CTA_URL}
            target="_blank"
            rel="noopener noreferrer"
            id="nav-cta"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-blush-500 to-lavender-500 text-white text-sm font-semibold shadow-md hover:shadow-lg hover:scale-[1.03] transition-all duration-200 cursor-pointer"
          >
            Agendar Cita
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-xl text-blush-700 hover:bg-blush-100 transition-colors duration-200 cursor-pointer"
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass-card mx-2 mb-2 rounded-xl animate-scale-in">
          <div className="flex flex-col p-4 gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-base font-medium text-blush-800 hover:text-blush-500 py-2 px-3 rounded-lg hover:bg-blush-50 transition-colors duration-200 cursor-pointer"
              >
                {link.label}
              </a>
            ))}
            <a
              href={CTA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 text-center px-5 py-3 rounded-full bg-gradient-to-r from-blush-500 to-lavender-500 text-white font-semibold shadow-md cursor-pointer"
            >
              Agendar Cita
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}

import { Sparkles, Camera, Heart } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative bg-blush-900 text-white/70">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-blush-300" />
            <span className="font-display text-lg font-semibold text-white">
              Lash Studio
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm">
            <a href="#hero" className="hover:text-white transition-colors duration-200 cursor-pointer">
              Inicio
            </a>
            <a href="#services" className="hover:text-white transition-colors duration-200 cursor-pointer">
              Servicios
            </a>
            <a href="#gallery" className="hover:text-white transition-colors duration-200 cursor-pointer">
              Galería
            </a>
            <a href="#about" className="hover:text-white transition-colors duration-200 cursor-pointer">
              Sobre mí
            </a>
          </div>

          {/* Social */}
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 hover:border-white/40 hover:bg-white/5 transition-all duration-200 cursor-pointer text-sm"
            aria-label="Sígueme en Instagram"
          >
            <Camera className="w-4 h-4" />
            Instagram
          </a>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>© {year} Lash Studio. Todos los derechos reservados.</p>
          <p className="flex items-center gap-1">
            Hecho con <Heart className="w-3 h-3 fill-blush-400 text-blush-400" /> y dedicación
          </p>
        </div>
      </div>
    </footer>
  )
}

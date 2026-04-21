import { ArrowRight, Star } from 'lucide-react'
import { heroImage } from '../data/images'

const CTA_URL = 'https://demo.diabolicalservices.tech/'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blush-50 via-surface to-lavender-50" />

      {/* Decorative Blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-blush-200/30 blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-lavender-200/20 blur-3xl animate-float delay-300" />

      <div className="relative mx-auto max-w-6xl px-6 py-32 md:py-40 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Text Content */}
        <div className="flex flex-col gap-6 animate-fade-up">
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blush-100/80 border border-blush-200/50 w-fit">
            <div className="flex -space-x-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-blush-400 text-blush-400" />
              ))}
            </div>
            <span className="text-xs font-medium text-blush-700">
              +200 clientas felices
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-blush-900">
            Realza tu mirada
            <span className="block mt-1 bg-gradient-to-r from-blush-500 to-lavender-500 bg-clip-text text-transparent">
              con arte y precisión
            </span>
          </h1>

          <p className="text-lg text-blush-700/80 max-w-md leading-relaxed font-light">
            Extensiones de pestañas personalizadas, lifting y diseño que resaltan tu belleza natural con técnicas profesionales.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-2">
            <a
              href={CTA_URL}
              target="_blank"
              rel="noopener noreferrer"
              id="hero-cta"
              className="cta-glow inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-blush-500 to-lavender-500 text-white font-semibold text-base shadow-lg hover:shadow-xl hover:scale-[1.03] transition-all duration-200 cursor-pointer"
            >
              Agendar Cita
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#gallery"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 border-blush-200 text-blush-700 font-semibold text-base hover:border-blush-400 hover:bg-blush-50 transition-all duration-200 cursor-pointer"
            >
              Ver Trabajos
            </a>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative animate-fade-up delay-200">
          <div className="relative rounded-3xl overflow-hidden soft-shadow-lg aspect-[3/4] lg:aspect-[4/5]">
            <img
              src={heroImage}
              alt="Lash artist profesional en su estudio"
              className="w-full h-full object-cover object-center"
              loading="eager"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-blush-900/20 via-transparent to-transparent" />
          </div>

          {/* Floating badge */}
          <div className="absolute -bottom-4 -left-4 sm:bottom-6 sm:-left-6 glass-card rounded-2xl px-5 py-3 animate-float delay-500">
            <p className="text-xs font-medium text-blush-600">Certificada</p>
            <p className="text-sm font-bold text-blush-900">Lash Artist Pro</p>
          </div>
        </div>
      </div>
    </section>
  )
}

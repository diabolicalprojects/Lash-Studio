import { Feather, Sparkles, Eye, Clock } from 'lucide-react'
import { useInView } from '../hooks/useInView'

interface ServiceCard {
  icon: typeof Feather
  title: string
  description: string
  accent: string
}

const services: ServiceCard[] = [
  {
    icon: Feather,
    title: 'Clásicas',
    description: 'Una extensión por pestaña natural para un look sutil y elegante que realza tu mirada de forma discreta.',
    accent: 'from-blush-400 to-blush-500',
  },
  {
    icon: Sparkles,
    title: 'Volumen',
    description: 'Abanicos de múltiples fibras ultraligeras para una mirada dramática, espesa y llena de impacto.',
    accent: 'from-lavender-400 to-lavender-500',
  },
  {
    icon: Eye,
    title: 'Híbridas',
    description: 'La combinación perfecta de clásicas y volumen para un efecto texturizado y naturalmente glamuroso.',
    accent: 'from-blush-400 to-lavender-400',
  },
  {
    icon: Clock,
    title: 'Lifting & Tinte',
    description: 'Rizo y color para tus pestañas naturales. Un look impactante sin necesidad de extensiones.',
    accent: 'from-nude-200 to-blush-300',
  },
]

export default function Services() {
  const [ref, isInView] = useInView<HTMLElement>()

  return (
    <section
      id="services"
      ref={ref}
      className="relative py-24 md:py-32 bg-gradient-to-b from-surface to-blush-50/50"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div
          className={`text-center max-w-2xl mx-auto mb-16 ${
            isInView ? 'animate-fade-up' : 'opacity-0'
          }`}
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-blush-500 mb-3">
            Servicios
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-blush-900">
            Encuentra tu estilo{' '}
            <span className="bg-gradient-to-r from-blush-500 to-lavender-500 bg-clip-text text-transparent">
              perfecto
            </span>
          </h2>
          <p className="mt-4 text-blush-700/70 leading-relaxed">
            Cada set es diseñado a la medida de tu forma de ojo, estilo de vida y preferencia estética.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`group glass-card rounded-2xl p-6 hover:shadow-lg transition-all duration-300 cursor-pointer ${
                isInView ? `animate-fade-up delay-${(i + 1) * 100}` : 'opacity-0'
              }`}
            >
              {/* Icon */}
              <div
                className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${service.accent} text-white mb-5 group-hover:scale-110 transition-transform duration-200`}
              >
                <service.icon className="w-5 h-5" />
              </div>

              <h3 className="font-display text-lg font-semibold text-blush-900 mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-blush-700/70 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

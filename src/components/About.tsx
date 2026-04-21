import { Heart, Award, Shield } from 'lucide-react'
import { aboutImage } from '../data/images'
import { useInView } from '../hooks/useInView'

const highlights = [
  { icon: Heart, label: '+200 clientas', description: 'Satisfechas con sus resultados' },
  { icon: Award, label: 'Certificada', description: 'Técnicas internacionales' },
  { icon: Shield, label: 'Productos premium', description: 'Adhesivos y fibras de alta gama' },
]

export default function About() {
  const [ref, isInView] = useInView<HTMLElement>()

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-24 md:py-32 bg-gradient-to-b from-surface to-lavender-50/30"
    >
      <div className="mx-auto max-w-6xl px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Image */}
        <div
          className={`relative ${isInView ? 'animate-fade-up' : 'opacity-0'}`}
        >
          <div className="rounded-3xl overflow-hidden soft-shadow-lg aspect-[3/4]">
            <img
              src={aboutImage}
              alt="Mirada con extensiones de pestañas volumen"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>

          {/* Accent Blob */}
          <div className="absolute -z-10 -bottom-8 -right-8 w-48 h-48 rounded-full bg-blush-200/40 blur-2xl" />
        </div>

        {/* Text */}
        <div className={isInView ? 'animate-fade-up delay-200' : 'opacity-0'}>
          <p className="text-sm font-semibold uppercase tracking-widest text-lavender-500 mb-3">
            Sobre mí
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-blush-900 mb-6">
            Tu mirada en las{' '}
            <span className="bg-gradient-to-r from-blush-500 to-lavender-500 bg-clip-text text-transparent">
              mejores manos
            </span>
          </h2>
          <p className="text-blush-700/80 leading-relaxed mb-4">
            Soy lash artist certificada con pasión por realzar la belleza natural de cada mujer. 
            Cada set que diseño es único — porque tus ojos son únicos.
          </p>
          <p className="text-blush-700/80 leading-relaxed mb-8">
            Utilizo exclusivamente productos premium y técnicas de aplicación internacional 
            para garantizar comodidad, durabilidad y un resultado impecable.
          </p>

          {/* Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {highlights.map((item, i) => (
              <div
                key={item.label}
                className={`glass-card rounded-xl p-4 text-center ${
                  isInView ? `animate-fade-up delay-${(i + 3) * 100}` : 'opacity-0'
                }`}
              >
                <item.icon className="w-5 h-5 text-blush-500 mx-auto mb-2" />
                <p className="text-sm font-bold text-blush-900">{item.label}</p>
                <p className="text-xs text-blush-600/70 mt-1">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

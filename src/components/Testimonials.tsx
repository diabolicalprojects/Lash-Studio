import { Star } from 'lucide-react'
import { useInView } from '../hooks/useInView'

interface Testimonial {
  name: string
  text: string
  rating: number
}

const testimonials: Testimonial[] = [
  {
    name: 'Carolina M.',
    text: 'Las mejores pestañas que he tenido. Se ven súper naturales y duran muchísimo. ¡No puedo dejar de verme al espejo!',
    rating: 5,
  },
  {
    name: 'Daniela R.',
    text: 'El ambiente del estudio es increíble, te sientes como en un spa. El resultado superó mis expectativas.',
    rating: 5,
  },
  {
    name: 'Valentina P.',
    text: 'Llevo más de un año con ella y no la cambio. Siempre entiende exactamente lo que quiero.',
    rating: 5,
  },
]

export default function Testimonials() {
  const [ref, isInView] = useInView<HTMLElement>()

  return (
    <section
      ref={ref}
      className="relative py-24 md:py-32 bg-gradient-to-b from-lavender-50/30 to-blush-50/30"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div
          className={`text-center max-w-2xl mx-auto mb-16 ${
            isInView ? 'animate-fade-up' : 'opacity-0'
          }`}
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-blush-500 mb-3">
            Testimonios
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-blush-900">
            Lo que dicen{' '}
            <span className="bg-gradient-to-r from-blush-500 to-lavender-500 bg-clip-text text-transparent">
              mis clientas
            </span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`glass-card rounded-2xl p-6 flex flex-col gap-4 ${
                isInView ? `animate-fade-up delay-${(i + 1) * 100}` : 'opacity-0'
              }`}
            >
              {/* Stars */}
              <div className="flex gap-0.5">
                {[...Array(t.rating)].map((_, j) => (
                  <Star
                    key={j}
                    className="w-4 h-4 fill-blush-400 text-blush-400"
                  />
                ))}
              </div>

              <p className="text-sm text-blush-800/80 leading-relaxed italic">
                "{t.text}"
              </p>

              <div className="mt-auto pt-4 border-t border-blush-100">
                <p className="text-sm font-semibold text-blush-900">{t.name}</p>
                <p className="text-xs text-blush-500">Clienta verificada</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { ArrowRight, CalendarCheck } from 'lucide-react'
import { useInView } from '../hooks/useInView'

const CTA_URL = 'https://demo.diabolicalservices.tech/'

export default function CTA() {
  const [ref, isInView] = useInView<HTMLElement>()

  return (
    <section
      ref={ref}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blush-500 via-blush-400 to-lavender-500" />

      {/* Decorative shapes */}
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-white/5 blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-white/5 blur-3xl translate-x-1/3 translate-y-1/3" />

      <div
        className={`relative mx-auto max-w-3xl px-6 text-center ${
          isInView ? 'animate-fade-up' : 'opacity-0'
        }`}
      >
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-sm mb-8">
          <CalendarCheck className="w-8 h-8 text-white" />
        </div>

        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
          ¿Lista para transformar
          <br />
          tu mirada?
        </h2>

        <p className="text-lg text-white/80 max-w-lg mx-auto mb-10 leading-relaxed font-light">
          Agenda tu cita hoy y déjame crear el set perfecto para ti. 
          Tu primera consulta incluye diseño personalizado.
        </p>

        <a
          href={CTA_URL}
          target="_blank"
          rel="noopener noreferrer"
          id="cta-main"
          className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-white text-blush-600 font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-[1.03] transition-all duration-200 cursor-pointer"
        >
          Agendar Mi Cita
          <ArrowRight className="w-5 h-5" />
        </a>
      </div>
    </section>
  )
}

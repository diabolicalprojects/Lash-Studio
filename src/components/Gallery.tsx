import { useState } from 'react'
import { X } from 'lucide-react'
import { galleryImages, type GalleryImage } from '../data/images'
import { useInView } from '../hooks/useInView'

export default function Gallery() {
  const [ref, isInView] = useInView<HTMLElement>()
  const [lightbox, setLightbox] = useState<GalleryImage | null>(null)

  return (
    <>
      <section
        id="gallery"
        ref={ref}
        className="relative py-24 md:py-32 bg-gradient-to-b from-blush-50/50 to-surface"
      >
        <div className="mx-auto max-w-6xl px-6">
          {/* Section Header */}
          <div
            className={`text-center max-w-2xl mx-auto mb-16 ${
              isInView ? 'animate-fade-up' : 'opacity-0'
            }`}
          >
            <p className="text-sm font-semibold uppercase tracking-widest text-lavender-500 mb-3">
              Portafolio
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-blush-900">
              Cada mirada,{' '}
              <span className="bg-gradient-to-r from-lavender-500 to-blush-500 bg-clip-text text-transparent">
                una obra de arte
              </span>
            </h2>
            <p className="mt-4 text-blush-700/70 leading-relaxed">
              Resultados reales de clientas reales. Sin filtros, solo técnica profesional.
            </p>
          </div>

          {/* Masonry Grid */}
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {galleryImages.map((image, i) => (
              <div
                key={image.src}
                className={`break-inside-avoid group cursor-pointer ${
                  isInView ? `animate-fade-up delay-${((i % 4) + 1) * 100}` : 'opacity-0'
                }`}
                onClick={() => setLightbox(image)}
              >
                <div className="relative rounded-2xl overflow-hidden soft-shadow hover:soft-shadow-lg transition-shadow duration-300">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-blush-900/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <span className="text-white text-sm font-medium">
                      {image.label}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in cursor-pointer"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors duration-200 cursor-pointer"
            aria-label="Cerrar lightbox"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl animate-scale-in object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  )
}

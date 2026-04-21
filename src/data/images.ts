/* ─── Image Manifest ───
   All images from ./src/assets/imgs/ imported statically
   for Vite's asset pipeline (hashing, optimization).
   ────────────────────── */

import img1 from '../assets/imgs/15c70f423d9a5168c98cb67f7c4553c6.jpg'
import img2 from '../assets/imgs/1d47bb15da0e349cb9e350b2f2aa3aaa.jpg'
import img3 from '../assets/imgs/2be7d63a41cba181b19618bffc4427f0.jpg'
import img4 from '../assets/imgs/5abce98a7ebb256b50bd29da65f10c1f.jpg'
import img5 from '../assets/imgs/85086f8330565e03ad32c1802f11d0c4.jpg'
import img6 from '../assets/imgs/8648e676d1767dcdf736e430ff1a0492.jpg'
import img7 from '../assets/imgs/973c7d7dd4ae8b0f84b4971390238ee5.jpg'
import img8 from '../assets/imgs/e8d7017b10449f1d97e0394bc2c4833e.jpg'

export interface GalleryImage {
  src: string
  alt: string
  label: string
}

export const galleryImages: GalleryImage[] = [
  { src: img1, alt: 'Extensiones de pestañas efecto natural', label: 'Natural' },
  { src: img2, alt: 'Estudio de lash artist profesional', label: 'Studio' },
  { src: img3, alt: 'Mirada con pestañas de volumen', label: 'Volumen' },
  { src: img4, alt: 'Aplicación de extensiones de pestañas', label: 'Proceso' },
  { src: img5, alt: 'Resultado de lifting de pestañas', label: 'Lifting' },
  { src: img6, alt: 'Diseño personalizado de pestañas', label: 'Diseño' },
  { src: img7, alt: 'Pestañas clásicas elegantes', label: 'Clásicas' },
  { src: img8, alt: 'Resultado final de lash extensions', label: 'Resultado' },
]

// Hero image (the studio/artist shot)
export const heroImage = img2

// About image (close-up face shot)
export const aboutImage = img3

'use client'

import { motion } from 'framer-motion'
import { fadeInUp } from '@/lib/animations'
import SectionHeader from '@/components/ui/SectionHeader'
import { CircularGallery, GalleryItem } from '@/components/ui/circular-gallery'
import InteractiveNeuralVortex from '@/components/ui/interactive-neural-vortex-background'

// Produções reais da Medrix. Vídeos hospedados em /public/works (9:16).
const WORKS: GalleryItem[] = [
  {
    title: 'Audiovisual de Marca',
    subtitle: 'Produção cinematográfica',
    video: '/works/DWXelx9DV1m.mp4',
    poster: '/works/DWXelx9DV1m.jpg',
  },
  {
    title: 'Transformação Capilar',
    subtitle: 'Transplante · Autoestima',
    video: '/works/DY4ys-9IkXW.mp4',
    poster: '/works/DY4ys-9IkXW.jpg',
  },
  {
    title: 'Filme Institucional',
    subtitle: 'World Pax · Marca',
    video: '/works/DS7sOKXkh5L.mp4',
    poster: '/works/DS7sOKXkh5L.jpg',
  },
  {
    title: 'Conteúdo de Autoridade',
    subtitle: 'Análise de performance',
    video: '/works/DZ-5pvUJy11.mp4',
    poster: '/works/DZ-5pvUJy11.jpg',
  },
  {
    title: 'Case de Paciente',
    subtitle: 'Depoimento real',
    video: '/works/DW4bm1Rj3yl.mp4',
    poster: '/works/DW4bm1Rj3yl.jpg',
  },
  {
    title: 'Série Educativa',
    subtitle: 'Café com seu tricologista',
    video: '/works/DW1v8R9DY5z.mp4',
    poster: '/works/DW1v8R9DY5z.jpg',
  },
  {
    title: 'Minidocumentário',
    subtitle: 'Histórias reais · Bastidores',
    video: '/works/DZ5rycxJgJN.mp4',
    poster: '/works/DZ5rycxJgJN.jpg',
  },
  {
    title: 'Filme de Evento',
    subtitle: 'Chá revelação · Emocional',
    video: '/works/DN1c9R_YqCU.mp4',
    poster: '/works/DN1c9R_YqCU.jpg',
  },
  {
    title: 'Campanha Emocional',
    subtitle: 'Reconexão · Autoestima',
    video: '/works/DZLDAouNVJL.mp4',
    poster: '/works/DZLDAouNVJL.jpg',
  },
  {
    title: 'Dica de Especialista',
    subtitle: 'Saúde capilar',
    video: '/works/DZU421KorT7.mp4',
    poster: '/works/DZU421KorT7.jpg',
  },
  {
    title: 'Resultado em Destaque',
    subtitle: 'Antes e depois',
    video: '/works/DZlRgXLRm_3.mp4',
    poster: '/works/DZlRgXLRm_3.jpg',
  },
]

export default function Works() {
  return (
    <section data-viewport-section="works" id="trabalhos" className="relative py-20 lg:py-32 bg-surface overflow-hidden">
      <InteractiveNeuralVortex />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <SectionHeader
            eyebrow="Cases em Destaque"
            title="Conteúdo com propósito,"
            titleAccent="resultados que aparecem."
            subtitle="Arraste para girar a galeria. Produções reais dos nossos projetos."
            className="mb-0"
          />
        </motion.div>
      </div>

      <div data-gallery-stage className="relative z-10 w-full mt-10" style={{ height: '520px' }}>
        <CircularGallery items={WORKS} radius={410} autoRotateSpeed={0.018} className="w-full h-full" />
      </div>
    </section>
  )
}

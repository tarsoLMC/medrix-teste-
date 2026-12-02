'use client'

import Image from 'next/image'
import Reveal from '@/components/ui/Reveal'
import SectionHeader from '@/components/ui/SectionHeader'
import { DIFFERENTIALS } from '@/lib/constants'

const DIFF_ICON_MAP: Record<string, string> = {
  integrate: '/images/icons/conexões.png',
  target: '/images/icons/alvo.png',
  direction: '/images/icons/foguete.png',
  partner: '/images/icons/xadrex.png',
}

export default function WhyMedrix() {
  return (
    <section data-viewport-section="whymedrix" className="py-20 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Por que a Medrix"
          title="A diferença entre aparecer e"
          titleAccent="ser escolhido."
          className="mb-14"
        />

        <div
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {DIFFERENTIALS.map((item) => (
            <Reveal
              key={item.title}
              className="group flex gap-5 items-start bg-surface border border-border hover:border-accent/50 rounded-xl p-6 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10"
            >
              {/* Naked icon with glow halo */}
              <div className="relative flex-shrink-0 w-fit">
                <div className="absolute -inset-2 rounded-full bg-accent/25 blur-xl group-hover:bg-accent/40 transition-all duration-500" />
                <Image
                  src={DIFF_ICON_MAP[item.icon]}
                  alt={item.title}
                  width={68}
                  height={68}
                  className="relative object-contain drop-shadow-[0_4px_18px_rgba(139,92,246,0.45)] group-hover:scale-110 transition-transform duration-300 ease-out"
                />
              </div>

              {/* Text */}
              <div className="pt-1">
                <h3 className="font-heading font-bold text-white mb-1 group-hover:text-accent-light transition-colors duration-200">
                  {item.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

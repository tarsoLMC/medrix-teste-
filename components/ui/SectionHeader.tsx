'use client'

import Reveal from './Reveal'

interface SectionHeaderProps {
  eyebrow?: string
  title: string
  titleAccent?: string
  subtitle?: string
  centered?: boolean
  className?: string
}

export default function SectionHeader({
  eyebrow,
  title,
  titleAccent,
  subtitle,
  centered = false,
  className = '',
}: SectionHeaderProps) {
  return (
    <Reveal
      className={`${centered ? 'text-center' : ''} ${className}`}
    >
      {eyebrow && (
        <p
          className="text-xs font-heading font-bold tracking-[0.2em] text-accent uppercase mb-4"
        >
          {eyebrow}
        </p>
      )}
      <h2
        className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white leading-tight"
      >
        {title}{' '}
        {titleAccent && (
          <span className="text-accent-light">{titleAccent}</span>
        )}
      </h2>
      {subtitle && (
        <p
          className="mt-4 text-text-secondary text-lg leading-relaxed max-w-2xl"
        >
          {subtitle}
        </p>
      )}
      <div
        className={`mt-6 h-px bg-gradient-to-r from-accent/50 to-transparent ${centered ? 'mx-auto w-24' : 'w-24'}`}
      />
    </Reveal>
  )
}

'use client'

import { useEffect, useRef, useState } from 'react'
import InteractiveNeuralVortex from '@/components/ui/interactive-neural-vortex-background'
import styles from './AboutEnergy.module.css'

/** Independent background: never transforms the film, layout or count-up elements. */
export default function AboutEnergy() {
  const layer = useRef<HTMLDivElement>(null)
  const manual = useRef(false)
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const section = layer.current?.closest('section')
    if (!section) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onPreference = () => { if (!manual.current) setEnabled(!preference.matches) }
    onPreference()
    let intersecting = false
    const update = () => setVisible(intersecting && !document.hidden)
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(([entry]) => {
      intersecting = entry.isIntersecting
      update()
    }, { threshold: .05 }) : null
    if (observer) observer.observe(section)
    else { intersecting = true; update() }
    preference.addEventListener('change', onPreference)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer?.disconnect()
      preference.removeEventListener('change', onPreference)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  const active = enabled && visible
  return <>
    <div ref={layer} className={styles.energy} data-about-energy data-active={String(active)} aria-hidden="true">
      <div className={styles.aurora} />
      <div className={styles.afterglow} />
      <div className={styles.field}>{active && <InteractiveNeuralVortex pixelRatioLimit={1.25} respectReducedMotion={false} />}</div>
      <svg className={styles.rays} viewBox="0 0 1600 800" preserveAspectRatio="none">
        <g fill="none" strokeLinecap="round">
          <path className={styles.halo} pathLength="1000" d="M-120 640 C170 580 120 90 420 210 S980 870 1720 390" stroke="#b06bfa" strokeWidth="12" />
          <path className={styles.core} pathLength="1000" d="M-120 640 C170 580 120 90 420 210 S980 870 1720 390" stroke="#ecd5ff" strokeWidth="1.6" />
          <path className={styles.second} pathLength="1000" d="M-120 180 C440 -90 600 830 1060 650 S1490 150 1720 190" stroke="#c68cf9" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
    <button type="button" className={styles.control} aria-label={enabled ? 'Pausar animação do fundo de Quem somos' : 'Animar fundo de Quem somos'} title={enabled ? 'Pausar fundo' : 'Animar fundo'} aria-pressed={enabled} onClick={() => { manual.current = true; setEnabled(value => !value) }}>
      <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        {enabled ? <path d="M4 3h3v10H4zm5 0h3v10H9z" /> : <path d="M4 2.5v11L13 8z" />}
      </svg>
    </button>
  </>
}

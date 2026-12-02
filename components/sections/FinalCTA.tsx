'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { buildWhatsAppUrl } from '@/lib/constants'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon'
import InteractiveNeuralVortex from '@/components/ui/interactive-neural-vortex-background'
import { CTA_READING_GROUPS, CTA_WORD_FADE_MS } from '@/lib/cta-reading'
import styles from './FinalCTA.module.css'

const message = 'Olá! Vim pelo site da Medrix e quero uma estratégia para minha marca. Gostaria de conversar sobre audiovisual, posicionamento e tráfego.'
const particles = Array.from({ length: 22 }, (_, i) => ({
  left: `${(i * 43 + 7) % 100}%`, top: `${(i * 31 + 13) % 88}%`,
  '--delay': `${-i * 1.7}s`, '--duration': `${9 + i % 7}s`,
}))

function readingWords(group: number, curved = false, start = 0, end = CTA_READING_GROUPS[group].length) {
  return CTA_READING_GROUPS[group].slice(start, end).map((word, index) => {
    const props = {
      className: `${styles.revealWord} ${word.highlight ? styles.keyword : ''}`,
      style: { '--word-delay': `${word.delay}ms`, '--word-fade': `${CTA_WORD_FADE_MS}ms` } as CSSProperties,
      'data-reading-word': word.text,
    }
    const text = word.text + (index < end - start - 1 ? ' ' : '')
    const key = `${group}-${start + index}`
    return curved ? <tspan key={key} {...props}>{text}</tspan> : <span key={key} {...props}>{text}</span>
  })
}

export default function FinalCTA() {
  const section = useRef<HTMLElement>(null)
  const [motionOn, setMotionOn] = useState(false)
  const [inView, setInView] = useState(false)
  const manualMotion = useRef(false)

  useEffect(() => {
    const element = section.current
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!element || preference.matches || !('IntersectionObserver' in window)) return
    element.dataset.reading = 'pending'
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return
      element.dataset.reading = 'running'
      observer.disconnect()
    }, { threshold: .12 })
    const finish = () => {
      if (preference.matches) { element.dataset.reading = 'complete'; observer.disconnect() }
    }
    observer.observe(element)
    preference.addEventListener('change', finish)
    return () => {
      observer.disconnect()
      preference.removeEventListener('change', finish)
      element.dataset.reading = 'complete'
    }
  }, [])

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => { if (!manualMotion.current) setMotionOn(!preference.matches) }
    update()
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const element = section.current
    if (!element || !('IntersectionObserver' in window)) return
    let visible = false
    const update = () => {
      const active = visible && !document.hidden
      element.dataset.active = String(active)
      setInView(active)
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update() }, { threshold: .05 })
    observer.observe(element)
    document.addEventListener('visibilitychange', update)
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', update) }
  }, [])

  return (
    <section ref={section} id="proximo-passo" data-viewport-section="finalcta" data-cinematic-cta data-active="false" data-motion={motionOn ? 'on' : 'off'} className={styles.section} aria-labelledby="next-step-title">
      <div className={styles.environment} aria-hidden="true">
        <div className={styles.haze} />
        <div className={styles.vortex}>{motionOn && inView && <InteractiveNeuralVortex pixelRatioLimit={1.25} respectReducedMotion={false} />}</div>
        <div className={`${styles.optic} ${styles.opticLeft}`} />
        <div className={`${styles.optic} ${styles.opticRight}`} />
        <svg className={styles.trails} viewBox="0 0 1600 900" preserveAspectRatio="none">
          <defs>
            <linearGradient id="cta-trail"><stop stopColor="#a65bff" stopOpacity="0"/><stop offset=".25" stopColor="#ba77ff"/><stop offset=".5" stopColor="#deb4ff" stopOpacity=".06"/><stop offset=".8" stopColor="#d8a3ff"/><stop offset="1" stopColor="#a65bff" stopOpacity="0"/></linearGradient>
          </defs>
          <g fill="none" stroke="url(#cta-trail)">
            <path d="M-80 110 C130 730 150 590 420 650 S1300 860 1680 390" strokeWidth="9" opacity=".18" className={styles.softTrail}/>
            <path d="M-80 110 C130 730 150 590 420 650 S1300 860 1680 390" strokeWidth="1.3"/>
            <path d="M-60 640 C260 460 280 820 610 700 M1070 690 C1370 590 1490 460 1670 170" strokeWidth="1" opacity=".65"/>
          </g>
          <g fill="none" strokeLinecap="round">
            <path className={`${styles.ray} ${styles.rayBloom}`} pathLength="1000" d="M-80 110 C130 730 150 590 420 650 S1300 860 1680 390" stroke="#b36bff" strokeWidth="14" />
            <path className={`${styles.ray} ${styles.rayCore}`} pathLength="1000" d="M-80 110 C130 730 150 590 420 650 S1300 860 1680 390" stroke="#f1d9ff" strokeWidth="2" />
            <path className={`${styles.ray} ${styles.raySecond}`} pathLength="1000" d="M-60 640 C260 460 280 820 610 700 M1070 690 C1370 590 1490 460 1670 170" stroke="#ce91ff" strokeWidth="2" />
          </g>
        </svg>
        <div className={styles.floor} />
        <div className={styles.dust}>{particles.map((style, i) => <i key={i} style={style as CSSProperties} />)}</div>
      </div>
      <button type="button" className={styles.motionControl} aria-label={motionOn ? 'Pausar animação do fundo' : 'Animar fundo'} title={motionOn ? 'Pausar animação do fundo' : 'Animar fundo'} aria-pressed={motionOn} onClick={() => { manualMotion.current = true; setMotionOn(value => !value) }}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          {motionOn ? <path d="M4 3h3v10H4zm5 0h3v10H9z" /> : <path d="M4 2.5v11L13 8z" />}
        </svg>
      </button>
      <div className={styles.content}>
        <p className={styles.eyebrow}>O próximo passo é seu</p>
        <h2 id="next-step-title" className={styles.title}>
          <span className={styles.accessible}>Sua marca aparece. Mas faz o cliente escolher você?</span>
          <svg className={styles.arcDesktop} viewBox="0 0 1280 280" aria-hidden="true">
            <defs>
              <path id="cta-first-arc" d="M200 112 Q640 -5 1080 112"/>
              <path id="cta-second-arc" d="M28 248 Q640 18 1252 248"/>
            </defs>
            <text className={styles.arcFirst}><textPath href="#cta-first-arc" startOffset="50%" textAnchor="middle">{readingWords(0, true)}</textPath></text>
            <text className={styles.arcQuestion}><textPath href="#cta-second-arc" startOffset="50%" textAnchor="middle">{readingWords(1, true)}</textPath></text>
          </svg>
          <svg className={styles.arcMobile} viewBox="0 0 420 240" aria-hidden="true">
            <defs>
              <path id="cta-mobile-first" d="M12 76 Q210 10 408 76"/>
              <path id="cta-mobile-second" d="M12 146 Q210 80 408 146"/>
              <path id="cta-mobile-third" d="M12 220 Q210 148 408 220"/>
            </defs>
            <text className={styles.mobileFirst}><textPath href="#cta-mobile-first" startOffset="50%" textAnchor="middle">{readingWords(0, true)}</textPath></text>
            <text className={styles.mobileSecond}><textPath href="#cta-mobile-second" startOffset="50%" textAnchor="middle">{readingWords(1, true, 0, 4)}</textPath></text>
            <text className={styles.mobileThird}><textPath href="#cta-mobile-third" startOffset="50%" textAnchor="middle">{readingWords(1, true, 4)}</textPath></text>
          </svg>
        </h2>
        <p className={styles.description}>{readingWords(2)}</p>
        <p className={styles.closing}>{readingWords(3)}{' '}<strong>{readingWords(4)}</strong></p>
        <a className={styles.button} href={buildWhatsAppUrl(message)} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon width={28} height={28} />
          <span>Quero crescer com a Medrix</span>
        </a>
        <p className={styles.caption}>Converse pelo WhatsApp. Sem compromisso.</p>
      </div>
    </section>
  )
}

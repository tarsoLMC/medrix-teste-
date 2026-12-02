'use client'

import { useEffect, useRef } from 'react'

/** Progressive enhancement: server copy stays readable without JavaScript. */
export default function AboutMotion() {
  const marker = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const section = marker.current?.closest('section')
    if (!section || !('IntersectionObserver' in window)) return
    const elements = Array.from(section.querySelectorAll<HTMLElement>('[data-about-reveal]'))
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const frames = new Set<number>()
    let disposed = false

    const finish = () => {
      frames.forEach(cancelAnimationFrame)
      frames.clear()
      elements.forEach(element => { element.dataset.aboutReveal = 'visible' })
      section.querySelectorAll<HTMLElement>('[data-about-count]').forEach(element => {
        element.textContent = `${element.dataset.countPrefix ?? ''}${element.dataset.aboutCount}`
      })
    }

    const count = (element: HTMLElement) => {
      const number = element.querySelector<HTMLElement>('[data-about-count]')
      if (!number) return
      const target = Number(number.dataset.aboutCount)
      const prefix = number.dataset.countPrefix ?? ''
      const delay = parseFloat(getComputedStyle(element).transitionDelay) * 1000 || 0
      const start = performance.now() + delay
      number.textContent = `${prefix}0`
      const tick = (now: number) => {
        if (disposed || preference.matches) return
        const progress = Math.max(0, Math.min(1, (now - start) / 1450))
        const value = Math.floor(target * (1 - Math.pow(1 - progress, 3)))
        number.textContent = `${prefix}${progress === 1 ? target : value}`
        if (progress < 1) schedule(tick)
      }
      schedule(tick)
    }

    const schedule = (callback: FrameRequestCallback) => {
      const id = requestAnimationFrame(time => { frames.delete(id); callback(time) })
      frames.add(id)
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return
        const element = entry.target as HTMLElement
        element.dataset.aboutReveal = 'visible'
        count(element)
        observer.unobserve(element)
      })
    }, { threshold: .15 })

    const onPreference = () => { if (preference.matches) { observer.disconnect(); finish() } }
    if (preference.matches) finish()
    else elements.forEach(element => {
      element.dataset.aboutReveal = 'pending'
      observer.observe(element)
    })
    preference.addEventListener('change', onPreference)
    return () => {
      disposed = true
      observer.disconnect()
      preference.removeEventListener('change', onPreference)
      finish()
    }
  }, [])

  return <span ref={marker} hidden aria-hidden="true" />
}

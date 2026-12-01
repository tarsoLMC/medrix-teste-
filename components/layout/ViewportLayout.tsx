
'use client'

import { useEffect } from 'react'

/** Measure usable browser space without overriding pinch zoom or keyboard focus. */
export default function ViewportLayout() {
  useEffect(() => {
    const root = document.documentElement
    const bar = document.querySelector<HTMLElement>('[data-navbar-bar]')
    const viewport = window.visualViewport
    let frame = 0
    let previousWidth = 0
    let previousHeight = 0
    const update = () => {
      frame = 0
      if (viewport && Math.abs(viewport.scale - 1) > .02) return
      const width = root.clientWidth
      const height = Math.round(viewport?.height ?? window.innerHeight)
      const typing = document.activeElement?.matches('input,textarea,select,[contenteditable="true"]')
      if (typing && Math.abs(width - previousWidth) < 10 && height < previousHeight - 120) return
      const header = Math.max(width <= 704 ? 88 : 96, (bar?.parentElement?.offsetHeight ?? 74) + 12)
      root.style.setProperty('--screen-height', `${height}px`)
      root.style.setProperty('--viewport-unit', `${height / 100}px`)
      root.style.setProperty('--header-offset', `${header}px`)
      root.dataset.viewportShape = width / height > 1.65 ? 'wide' : width / height < .85 ? 'tall' : 'balanced'
      root.dataset.viewportDensity = height - header < 580 ? 'compact' : 'comfortable'
      previousWidth = width
      previousHeight = height
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    const observer = new ResizeObserver(schedule)
    if (bar) observer.observe(bar)
    update()
    window.addEventListener('resize', schedule, { passive: true })
    window.addEventListener('orientationchange', schedule, { passive: true })
    viewport?.addEventListener('resize', schedule, { passive: true })
    document.addEventListener('focusout', schedule)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('resize', schedule)
      window.removeEventListener('orientationchange', schedule)
      viewport?.removeEventListener('resize', schedule)
      document.removeEventListener('focusout', schedule)
    }
  }, [])
  return null
}

'use client'

import { useEffect, useRef, type HTMLAttributes } from 'react'
import styles from './Reveal.module.css'

/** Content is readable even before hydration or if observation is unavailable. */
export default function Reveal({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const element = root.current
    if (!element || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      element.dataset.revealed = 'true'
      observer.disconnect()
    }, { threshold: .08 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return <div ref={root} className={`${styles.reveal} ${className}`} {...props} />
}

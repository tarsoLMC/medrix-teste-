'use client'

import { useSiteReducedMotion, setMotionEnabled } from '@/lib/site-motion'

import { useState, useEffect, useLayoutEffect, useRef } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { NAV_LINKS, buildWhatsAppUrl, WHATSAPP_DEFAULT_MESSAGE } from '@/lib/constants'
import styles from './Navbar.module.css'

const pillTransition = { type: 'spring', stiffness: 340, damping: 25, mass: 0.65 } as const

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeHref, setActiveHref] = useState<string>()
  const [hoveredHref, setHoveredHref] = useState<string>()
  const [focusedHref, setFocusedHref] = useState<string>()
  const [pillBounds, setPillBounds] = useState({ x: 0, width: 0 })
  const headerRef = useRef<HTMLElement>(null)
  const desktopNavRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const highlightedHref = hoveredHref ?? focusedHref ?? activeHref
  const reduceMotion = useSiteReducedMotion()

  useLayoutEffect(() => {
    const nav = desktopNavRef.current
    const link = nav?.querySelector<HTMLAnchorElement>(`a[href="${highlightedHref}"]`)
    if (!nav || !link) return

    const measurePill = () => {
      setPillBounds({ x: link.offsetLeft, width: link.offsetWidth })
    }
    measurePill()
    const observer = new ResizeObserver(measurePill)
    observer.observe(nav)
    observer.observe(link)
    return () => observer.disconnect()
  }, [highlightedHref])

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll(NAV_LINKS.map(({ href }) => href).join(','))).reverse()
    const updateNavigation = () => {
      setScrolled(window.scrollY > 20)
      const sectionThreshold = Math.max(headerRef.current?.offsetHeight ?? 0, window.innerHeight / 3)
      const activeSection = sections.find((section) => section.getBoundingClientRect().top <= sectionThreshold)
      setActiveHref(activeSection ? `#${activeSection.id}` : undefined)
    }
    updateNavigation()
    window.addEventListener('scroll', updateNavigation, { passive: true })
    window.addEventListener('resize', updateNavigation)
    return () => {
      window.removeEventListener('scroll', updateNavigation)
      window.removeEventListener('resize', updateNavigation)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) {
      setHoveredHref(undefined)
      setFocusedHref(undefined)
    }
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return

    const desktop = window.matchMedia('(min-width: 768px)')
    const closeOnDesktop = () => { if (desktop.matches) setMenuOpen(false) }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      menuButtonRef.current?.focus()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    desktop.addEventListener('change', closeOnDesktop)
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      desktop.removeEventListener('change', closeOnDesktop)
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [menuOpen])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) {
      const headerBottom = headerRef.current?.getBoundingClientRect().bottom ?? 0
      const top = el.getBoundingClientRect().top + window.scrollY - headerBottom - 12
      window.scrollTo({ top, behavior: 'auto' })
    }
  }

  return (
    <>
      <motion.header
        ref={headerRef}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={styles.header}
      >
        <div className={`${styles.glass} ${styles.bar}`} data-navbar-bar data-compact={scrolled}>
          {/* Logo */}
          <a
            href="/"
            onClick={(e) => { e.preventDefault(); setMenuOpen(false); window.scrollTo({ top: 0, behavior: 'auto' }) }}
            aria-label="Medrix — página inicial"
            className="inline-flex shrink-0 items-center justify-self-start rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-light"
          >
            <Image
              src="/images/logo/logo-navbar.png"
              alt=""
              width={270}
              height={195}
              className="h-auto w-[54px] lg:w-[58px]"
              priority
            />
          </a>

          {/* Desktop Nav */}
          <nav ref={desktopNavRef} aria-label="Navegação principal" className="relative isolate hidden md:flex items-center gap-1 lg:gap-2" onPointerLeave={() => setHoveredHref(undefined)}>
            <motion.span
              aria-hidden="true"
              className={`${styles.pill} ${styles.desktopPill}`}
              initial={false}
              animate={{ ...pillBounds, opacity: highlightedHref ? 1 : 0 }}
              transition={reduceMotion ? { duration: 0 } : { ...pillTransition, opacity: { duration: 0.15 } }}
            />
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                onPointerEnter={(event) => { if (event.pointerType !== 'touch') setHoveredHref(link.href) }}
                onFocus={(event) => { if (event.currentTarget.matches(':focus-visible')) setFocusedHref(link.href) }}
                onBlur={() => setFocusedHref(undefined)}
                aria-current={activeHref === link.href ? 'location' : undefined}
                className={styles.navLink}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center justify-self-end gap-2">
            <button type="button" className={styles.motionButton}
              onClick={() => setMotionEnabled(reduceMotion)}>
              <svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true">
                {reduceMotion ? <path d="M4 2v12l9-6z" /> : <path d="M3 2h3v12H3zm7 0h3v12h-3z" />}
              </svg>
              {reduceMotion ? 'Ativar animações' : 'Pausar animações'}
            </button>
            <a
              href={buildWhatsAppUrl(WHATSAPP_DEFAULT_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden md:inline-flex ${styles.contactButton}`}
            >
              Falar com a Medrix
            </a>

            {/* Hamburger */}
            <button
              type="button"
              ref={menuButtonRef}
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex h-11 w-11 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-light md:hidden"
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={menuOpen}
              aria-controls={menuOpen ? 'medrix-mobile-nav' : undefined}
            >
              <motion.span
                animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                className="block h-px w-5 origin-center bg-white"
              />
              <motion.span
                animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="block h-px w-5 bg-white"
              />
              <motion.span
                animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                className="block h-px w-5 origin-center bg-white"
              />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 bg-black/55 md:hidden"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setMenuOpen(false)
                menuButtonRef.current?.focus()
              }
            }}
          >
            <nav id="medrix-mobile-nav" aria-label="Navegação móvel" className={`${styles.glass} ${styles.mobilePanel}`}>
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  onClick={(e) => handleNavClick(e, link.href)}
                  onFocus={(event) => { if (event.currentTarget.matches(':focus-visible')) setFocusedHref(link.href) }}
                  onBlur={() => setFocusedHref(undefined)}
                  aria-current={activeHref === link.href ? 'location' : undefined}
                  className={`${styles.navLink} ${styles.pillLink}`}
                >
                  {highlightedHref === link.href && (
                    <motion.span layoutId="medrix-mobile-pill" transition={pillTransition} className={styles.pill} aria-hidden="true" />
                  )}
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.07 }}
                href={buildWhatsAppUrl(WHATSAPP_DEFAULT_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-2 inline-flex ${styles.contactButton}`}
              >
                Falar com a Medrix
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

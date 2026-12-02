'use client'

import React, { useState, useEffect, useRef, HTMLAttributes } from 'react'

const cn = (...classes: (string | undefined | null | false)[]) =>
  classes.filter(Boolean).join(' ')

export interface GalleryItem {
  title: string
  subtitle: string
  /** Path to the looping video (served from /public), e.g. /works/CODE.mp4 */
  video: string
  /** Poster still shown before the video plays, e.g. /works/CODE.jpg */
  poster: string
  /** object-position for the cropped video, defaults to center */
  pos?: string
}

interface CircularGalleryProps extends HTMLAttributes<HTMLDivElement> {
  items: GalleryItem[]
  radius?: number
  autoRotateSpeed?: number
}

const CircularGallery = React.forwardRef<HTMLDivElement, CircularGalleryProps>(
  ({ items, className, radius = 560, autoRotateSpeed = 0.015, ...props }, ref) => {
    const [rotation, setRotation] = useState(0)
    const rotationRef = useRef(0)
    const isDragging = useRef(false)
    const lastX = useRef(0)
    const velocityRef = useRef(0)
    const lastDragX = useRef(0)
    const lastDragTime = useRef(0)
    const rafRef = useRef<number | null>(null)
    const containerRef = useRef<HTMLDivElement | null>(null)

    // Video playback control: only the front-facing cards play, to keep the
    // decode/bandwidth cost low. `frontIndex` only changes when the nearest
    // card to the viewer changes, so the play/pause effect stays cheap.
    const videoRefs = useRef<(HTMLVideoElement | null)[]>([])
    const [frontIndex, setFrontIndex] = useState(0)
    const lastFrontRef = useRef(-1)
    const [inView, setInView] = useState(false)
    const [reduceMotion, setReduceMotion] = useState(false)

    // Drag sensitivity (deg per px). Higher = lighter / easier to spin.
    const DRAG = 0.26

    // Keep adjacent cards from colliding no matter how many there are.
    // Card centres sit on the cylinder, so the space between two neighbours is
    // the chord: chord = 2*R*sin(π/n). We invert that to get the radius needed
    // for a chosen breathing gap, so adding cards widens the ring instead of
    // overlapping them. `radius` prop acts as a desktop floor.
    const [viewW, setViewW] = useState(1280)
    useEffect(() => {
      const update = () => setViewW(window.innerWidth)
      update()
      window.addEventListener('resize', update)
      return () => window.removeEventListener('resize', update)
    }, [])
    const CARD_W = 260
    const radiusForGap = (gap: number) =>
      (CARD_W + gap) / (2 * Math.sin(Math.PI / items.length))
    const effRadius =
      viewW < 640
        ? radiusForGap(18)
        : viewW < 1024
          ? radiusForGap(38)
          : Math.max(radius, radiusForGap(56))

    useEffect(() => {
      const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
      const update = () => setReduceMotion(preference.matches)
      update()
      preference.addEventListener('change', update)
      return () => preference.removeEventListener('change', update)
    }, [])

    // Pause everything when the gallery scrolls out of view.
    useEffect(() => {
      const el = containerRef.current
      if (!el || typeof IntersectionObserver === 'undefined') return
      let visible = false
      const update = () => setInView(visible && !document.hidden)
      const io = new IntersectionObserver(
        ([entry]) => { visible = entry.isIntersecting; update() },
        { threshold: 0.1 }
      )
      io.observe(el)
      document.addEventListener('visibilitychange', update)
      return () => { io.disconnect(); document.removeEventListener('visibilitychange', update) }
    }, [])

    const anglePerItem = 360 / items.length

    useEffect(() => {
      if (!inView || reduceMotion) return
      const tick = () => {
        if (!isDragging.current) {
          if (Math.abs(velocityRef.current) > 0.01) {
            rotationRef.current += velocityRef.current
            velocityRef.current *= 0.94
          } else {
            velocityRef.current = 0
            rotationRef.current += autoRotateSpeed
          }
        }
        setRotation(rotationRef.current)

        // Card i faces the viewer when (i*anglePerItem + rotation) ≡ 0 (mod 360).
        const n = items.length
        let fi = Math.round(-rotationRef.current / anglePerItem) % n
        fi = ((fi % n) + n) % n
        if (fi !== lastFrontRef.current) {
          lastFrontRef.current = fi
          setFrontIndex(fi)
        }

        rafRef.current = requestAnimationFrame(tick)
      }
      rafRef.current = requestAnimationFrame(tick)
      return () => {
        if (rafRef.current) cancelAnimationFrame(rafRef.current)
      }
    }, [autoRotateSpeed, anglePerItem, items.length, inView, reduceMotion])

    // Play the front card + its two neighbours; pause the rest.
    useEffect(() => {
      const n = items.length
      const active = new Set([
        frontIndex,
        (frontIndex + 1) % n,
        (frontIndex - 1 + n) % n,
      ])
      videoRefs.current.forEach((v, i) => {
        if (!v) return
        if (inView && !reduceMotion && active.has(i)) {
          v.muted = true
          const p = v.play()
          if (p && typeof p.catch === 'function') p.catch(() => {})
        } else {
          v.pause()
        }
      })
    }, [frontIndex, inView, items.length, reduceMotion])

    const onPointerDown = (e: React.PointerEvent) => {
      isDragging.current = true
      lastX.current = e.clientX
      lastDragX.current = e.clientX
      lastDragTime.current = performance.now()
      velocityRef.current = 0
      ;(e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId)
    }

    const onPointerMove = (e: React.PointerEvent) => {
      if (!isDragging.current) return
      const now = performance.now()
      const dt = now - lastDragTime.current
      const dx = e.clientX - lastX.current
      if (dt > 0) velocityRef.current = (dx / dt) * 16 * DRAG
      lastX.current = e.clientX
      lastDragX.current = e.clientX
      lastDragTime.current = now
      rotationRef.current += dx * DRAG
      setRotation(rotationRef.current)
      const n = items.length
      setFrontIndex(((Math.round(-rotationRef.current / anglePerItem) % n) + n) % n)
    }

    const onPointerUp = () => {
      isDragging.current = false
    }

    return (
      <div
        ref={(node) => {
          containerRef.current = node
          if (typeof ref === 'function') ref(node)
          else if (ref) ref.current = node
        }}
        className={cn('relative w-full h-full flex items-center justify-center select-none', className)}
        data-gallery-motion={inView && !reduceMotion ? 'active' : 'paused'}
        style={{ perspective: '2800px', cursor: isDragging.current ? 'grabbing' : 'grab', touchAction: 'pan-y' }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        {...props}
      >
        <div
          className="relative w-full h-full"
          style={{ transform: `rotateY(${rotation}deg)`, transformStyle: 'preserve-3d' }}
        >
          {items.map((item, i) => {
            const itemAngle = i * anglePerItem
            const totalRotation = rotation % 360
            const relativeAngle = (itemAngle + totalRotation + 360) % 360
            const normalizedAngle = Math.abs(relativeAngle > 180 ? 360 - relativeAngle : relativeAngle)
            const opacity = Math.max(0.2, 1 - normalizedAngle / 180)

            return (
              <div
                key={`${item.title}-${i}`}
                data-gallery-card
                className="absolute w-[260px] h-[360px] pointer-events-none"
                style={{
                  transform: `rotateY(${itemAngle}deg) translateZ(${effRadius}px)`,
                  left: '50%',
                  top: '50%',
                  marginLeft: '-130px',
                  marginTop: '-180px',
                  opacity,
                  transition: 'opacity 0.3s linear',
                }}
              >
                <div className="relative w-full h-full rounded-2xl shadow-2xl overflow-hidden border border-white/10 bg-surface">
                  <video
                    ref={(el) => {
                      videoRefs.current[i] = el
                    }}
                    src={item.video}
                    poster={item.poster}
                    muted
                    loop
                    playsInline
                    preload="none"
                    draggable={false}
                    className="absolute inset-0 w-full h-full"
                    style={{ objectFit: 'cover', objectPosition: item.pos || 'center' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 w-full p-4 text-white">
                    <h3 className="text-base font-heading font-bold leading-tight">{item.title}</h3>
                    <p className="text-xs text-white/60 mt-0.5">{item.subtitle}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    )
  }
)

CircularGallery.displayName = 'CircularGallery'
export { CircularGallery }

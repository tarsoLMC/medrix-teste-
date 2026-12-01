'use client'

import { useEffect, useRef, useState } from 'react'
import { buildWhatsAppUrl } from '@/lib/constants'
import styles from './CinematicGlass.module.css'

const stories = [
  {
    service: 'Conteúdo que evolui com a marca',
    title: 'Mais que imagens.',
    accent: 'Presença.',
    mobileCopy: 'Um cliente conta como o conteúdo da Medrix transformou a presença da sua marca nas redes.',
    copy: 'Uma marca ganha presença quando o conteúdo traduz o valor do seu trabalho. Neste relato, um cliente mostra a evolução das suas redes durante a parceria com a Medrix.',
    skills: ['Identidade', 'Conteúdo', 'Consistência'],
    person: 'Cliente Medrix',
    duration: '00:23',
    poster: '/testimonials/cliente-medrix.webp',
    video: '/testimonials/cliente-medrix.mp4',
  },
  {
    service: 'Direção que deixa a mensagem natural',
    title: 'Intenção em',
    accent: 'cada frame.',
    mobileCopy: 'Rosana, da Zaín, conta como a direção da equipe trouxe segurança e naturalidade às gravações.',
    copy: 'Antes da imagem, vem a escuta. Rosana, da Zaín Tricologia Avançada, conta como foi trabalhar com a equipe e receber orientação durante as gravações.',
    skills: ['Planejamento', 'Direção', 'Produção audiovisual'],
    person: 'Rosana · Zaín Tricologia Avançada',
    duration: '00:50',
    poster: '/testimonials/rosana-zain.webp',
    video: '/testimonials/rosana-zain.mp4',
  },
] as const

const takes = [
  { image: 'DWXelx9DV1m', title: 'Audiovisual de marca' },
  { image: 'DY4ys-9IkXW', title: 'Transformação capilar' },
  { image: 'DS7sOKXkh5L', title: 'Filme institucional' },
  { image: 'DW1v8R9DY5z', title: 'Série educativa' },
  { image: 'DZ5rycxJgJN', title: 'Histórias reais' },
] as const

function Ornament({ name, className }: { name: string; className: string }) {
  return <img className={className} src={`/cinematic/${name}.webp`} alt="" width={530} height={500} loading="lazy" decoding="async" aria-hidden="true" />
}

function Story({ story, index }: { story: (typeof stories)[number]; index: number }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [failed, setFailed] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState('00:00')
  const heading = `cinematic-relato-${index + 1}`

  async function startPlayback() {
    const video = videoRef.current
    if (!video) return
    setFailed(false)
    setLoading(true)
    // Keep the request inside the user gesture, including on iOS.
    video.controls = true
    try {
      await video.play()
      setStarted(true)
      video.focus({ preventScroll: true })
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) setFailed(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <article className={`${styles.story} ${index === 1 ? styles.reverse : styles.firstStory}`} aria-labelledby={heading} data-reveal>
      {index === 1 && <div className={styles.robotPortal} aria-hidden="true"><picture><source media="(max-width: 44rem), (orientation: landscape) and (max-height: 600px) and (max-width: 1100px)" srcSet="/cinematic/robot-camera-mobile.webp" /><img src="/cinematic/robot-portal.webp" alt="" width={1536} height={1024} loading="lazy" decoding="async" /></picture></div>}
      <figure className={styles.portrait}>
        {index === 0 && <img className={styles.testimonialPortal} src="/cinematic/testimonial-portal.webp" alt="" width={960} height={1440} loading="lazy" decoding="async" aria-hidden="true" />}
        <div className={styles.glass}>
          <div className={styles.viewfinder} aria-hidden="true">
            <span><i className={playing ? styles.recording : ''} />{playing ? 'PLAY' : 'REC'}</span>
            <span>MEDRIX · {String(index + 1).padStart(2, '0')}</span>
          </div>
          <div className={styles.screen}>
            <video
              ref={videoRef}
              src={story.video}
              poster={story.poster}
              preload="none"
              playsInline
              controls={started || failed}
              aria-label={`Depoimento de ${story.person}`}
              onPlay={event => {
                document.querySelectorAll('video').forEach(video => {
                  if (video !== event.currentTarget && !video.paused) video.pause()
                })
                setStarted(true)
                setPlaying(true)
                setFailed(false)
              }}
              onPause={() => setPlaying(false)}
              onEnded={() => setPlaying(false)}
              onTimeUpdate={event => {
                const t = Math.floor(event.currentTarget.currentTime)
                setTime(`${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`)
              }}
              onError={() => { setFailed(true); setLoading(false) }}
            />
            {!started && !failed && (
              <button type="button" className={styles.play} onClick={startPlayback} disabled={loading} aria-label={`Assistir ao depoimento de ${story.person}`}>
                <span className={styles.playIcon} aria-hidden="true" />
                <span><strong>{loading ? 'Abrindo vídeo…' : 'Assistir ao relato'}</strong><small>{story.duration}</small></span>
              </button>
            )}
          </div>
          <div className={styles.timecode} aria-hidden="true"><span>9:16 · EM PRIMEIRA PESSOA</span><span>{time} / {story.duration}</span></div>
        </div>
        <figcaption>{story.person}</figcaption>
        {failed && <p className={styles.error} role="status">Não foi possível iniciar o vídeo. <a href={story.video}>Abrir depoimento</a></p>}
      </figure>

      <div className={styles.copy}>
        <p className={styles.service}>{story.service}</p>
        <h3 id={heading}>{story.title}<br /><span>{story.accent}</span></h3>
        <svg className={styles.ink} viewBox="0 0 300 28" fill="none" aria-hidden="true"><path d="M4 20C83 3 177 5 294 11M35 24C124 13 216 15 273 18" /></svg>
        <p className={styles.description}><span className={styles.desktopCopy}>{story.copy}</span><span className={styles.mobileCopy}>{story.mobileCopy}</span></p>
        <ul className={styles.skills}>{story.skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
        <p className={styles.testimonyLabel}>A experiência de quem viveu a parceria.</p>
      </div>
      {index === 0 ? (
        <div className={styles.projectorSetup} aria-hidden="true">
          <div className={styles.projectorBeam} />
          <img src="/cinematic/robot-projector.webp" alt="" width={960} height={1280} loading="lazy" decoding="async" />
        </div>
      ) : (
        <div className={styles.playLayer} aria-hidden="true">
          <Ornament name="rabisco-b" className={styles.playOrbit} />
          <Ornament name="play-vidro" className={styles.playGlass} />
        </div>
      )}
    </article>
  )
}

function FilmStrip() {
  return (
    <div className={styles.filmSequence} data-reveal>
      <div className={styles.filmCaption}><span>Um olhar. Diferentes histórias.</span><span>PRODUÇÕES MEDRIX</span></div>
      <div className={styles.filmWindow}>
        <div className={styles.film} role="group" aria-label="Cinco takes de produções reais da Medrix">
          {takes.map((take, index) => (
            <figure key={take.image} className={styles.take}>
              <img src={`/cinematic/take-${index + 1}.webp`} alt={take.title} width={480} height={320} loading="lazy" decoding="async" />
              <figcaption><span>TAKE {String(index + 1).padStart(2, '0')}</span>{take.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function CinematicGlass() {
  const section = useRef<HTMLElement>(null)

  useEffect(() => {
    const element = section.current
    if (!element) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const coarse = window.matchMedia('(pointer: coarse)')
    let frame = 0
    let visible = false
    const resetMotion = () => element.style.setProperty('--scene-progress', '0')
    const update = () => {
      frame = 0
      if (reduced.matches || coarse.matches || !visible) return
      const rect = element.getBoundingClientRect()
      const progress = Math.max(-1, Math.min(1, (window.innerHeight / 2 - rect.top - rect.height / 2) / ((rect.height + window.innerHeight) / 2)))
      element.style.setProperty('--scene-progress', progress.toFixed(4))
    }
    const scroll = () => { if (!frame && visible && !reduced.matches && !coarse.matches) frame = requestAnimationFrame(update) }
    const preference = () => { resetMotion(); scroll() }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target === element) { visible = entry.isIntersecting; if (visible) scroll() }
        else if (entry.target instanceof HTMLVideoElement) {
          if (!entry.isIntersecting) entry.target.pause()
        } else if (entry.isIntersecting) {
          entry.target.setAttribute('data-arrived', '')
          observer.unobserve(entry.target)
        }
      }
    }, { threshold: [0, 0.12] })
    observer.observe(element)
    element.querySelectorAll('[data-reveal], video').forEach(target => observer.observe(target))
    const pauseIfHidden = () => {
      if (document.hidden) element.querySelectorAll('video').forEach(video => video.pause())
    }
    window.addEventListener('scroll', scroll, { passive: true })
    window.addEventListener('resize', scroll, { passive: true })
    document.addEventListener('visibilitychange', pauseIfHidden)
    reduced.addEventListener('change', preference)
    coarse.addEventListener('change', preference)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scroll)
      window.removeEventListener('resize', scroll)
      document.removeEventListener('visibilitychange', pauseIfHidden)
      reduced.removeEventListener('change', preference)
      coarse.removeEventListener('change', preference)
    }
  }, [])

  return (
    <section ref={section} id="relatos-medrix" className={styles.section} aria-labelledby="cinematic-title">
      <div className={styles.beam} aria-hidden="true" />
      <div className={styles.grain} aria-hidden="true" />
      <div className={styles.wrap}>
        <div className={styles.opening}>
        <header className={styles.intro} data-reveal>
          <div><p className={styles.eyebrow}>A identidade ganha movimento.</p><h2 id="cinematic-title">Marcas feitas<br />para <span>marcar.</span></h2></div>
          <p className={styles.lede}>Produção audiovisual com identidade, estratégia e intenção.</p>
        </header>
        <Story story={stories[0]} index={0} />
        </div>
        <FilmStrip />
        <div id="rosana-medrix" className={styles.closing}>
        <Story story={stories[1]} index={1} />
        <footer className={styles.closeout} data-reveal>
          <div><p>O padrão Medrix.</p><h3>Estratégia. Qualidade. <span>Impacto.</span></h3></div>
          <a className={styles.cta} href={buildWhatsAppUrl('Olá! Vi os depoimentos no site da Medrix e gostaria de conversar sobre meu projeto.')} target="_blank" rel="noopener noreferrer">Vamos criar sua próxima história</a>
        </footer>
        </div>
      </div>
    </section>
  )
}

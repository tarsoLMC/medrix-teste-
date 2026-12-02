import styles from './About.module.css'
import AboutMotion from './AboutMotion'
import AboutEnergy from './AboutEnergy'

const metrics = [
  { value: '+50', label: 'Clientes atendidos', position: 'clients' },
  { value: '+200', label: 'Vídeos produzidos', position: 'videos' },
  { value: '∞', label: 'Todos os nichos', position: 'niches' },
  { value: '3', label: 'Anos de experiência', position: 'years' },
]

export default function About() {
  return (
    <section id="sobre" className={styles.section} aria-labelledby="about-title" data-about-section>
      <span id="stats" className={styles.anchor} aria-hidden="true" />
      <div className={styles.atmosphere} aria-hidden="true" />
      <svg className={styles.depth} viewBox="0 0 1600 800" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="about-tail" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#6e2d99" stopOpacity="0"/><stop offset=".4" stopColor="#9252ba" stopOpacity=".35"/><stop offset=".7" stopColor="#764395" stopOpacity=".18"/><stop offset="1" stopColor="#5b247c" stopOpacity="0"/></linearGradient></defs>
        <path d="M-100 530 C240 130 360 100 680 510 S1200 150 1700 490" fill="none" stroke="url(#about-tail)" strokeWidth="80" />
        <path d="M-100 485 C240 85 360 55 680 465 S1200 105 1700 445" fill="none" stroke="url(#about-tail)" strokeWidth="2" />
      </svg>
      <AboutEnergy />
      <div className={styles.composition}>
        <header className={styles.heading} data-about-reveal>
          <p className={styles.eyebrow}>Quem somos</p>
          <h2 id="about-title">Não somos só uma agência. <span>Somos sua <strong>direção estratégica.</strong></span></h2>
        </header>
        <div className={styles.stage}>
          <picture className={styles.ribbon} data-about-reveal>
            <source media="(max-width: 1023px) and (orientation: portrait)" srcSet="/cinematic/about-ribbon-mobile.webp" width="1086" height="1448" />
            {/* Only the isolated film is an image. All copy and indicators are real layout elements. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/cinematic/about-ribbon-desktop.webp" width="1774" height="887" alt="Película de vidro lilás com a frase Medrix — Isso é marketing" loading="lazy" decoding="async" />
          </picture>
          <dl className={styles.metrics} aria-label="Medrix em números">
            {metrics.map(({ value, label, position }) => <div key={position} className={`${styles.metric} ${styles[position]}`} data-about-reveal><dt>{label}</dt><dd aria-label={value}><span aria-hidden="true" data-about-count={value === '∞' ? undefined : value.replace('+', '')} data-count-prefix={value.startsWith('+') ? '+' : ''}>{value}</span></dd><span className={styles.connector} aria-hidden="true"><i /></span></div>)}
          </dl>
        </div>
        <p className={styles.description} data-about-reveal>Audiovisual, estratégia e posicionamento em uma só direção.</p>
        <ul className={styles.services} aria-label="Especialidades da Medrix">
          {['Audiovisual', 'Tráfego Pago', 'Branding', 'Performance'].map(service => <li key={service} data-about-reveal>{service}</li>)}
        </ul>
      </div>
      <AboutMotion />
    </section>
  )
}

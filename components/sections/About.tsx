import styles from './About.module.css'

const metrics = [
  { value: '+50', label: 'Clientes atendidos', position: 'clients' },
  { value: '+200', label: 'Vídeos produzidos', position: 'videos' },
  { value: '∞', label: 'Todos os nichos atendidos', position: 'niches' },
  { value: '3', label: 'Anos de experiência', position: 'years' },
]

/** About and proof numbers form one editorial scene, with independent phone art. */
export default function About() {
  return (
    <section id="sobre" className={styles.section} aria-labelledby="about-title" data-about-section>
      <span id="stats" className={styles.anchor} aria-hidden="true" />
      <div className={styles.composition}>
        <header className={styles.heading}>
          <p className={styles.eyebrow}>Quem somos</p>
          <h2 id="about-title">Não somos só uma agência. <span>Somos sua <strong>direção estratégica.</strong></span></h2>
        </header>
        <p className={styles.description}>Audiovisual, estratégia e posicionamento em uma só direção.</p>
        <picture className={styles.ribbon}>
          <source media="(max-width: 1023px) and (orientation: portrait)" srcSet="/cinematic/about-ribbon-mobile.webp" />
          {/* Native picture keeps the separately composed mobile artwork intact. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/cinematic/about-ribbon-desktop.webp" width="1774" height="887" alt="Película roxa de vidro com a frase Medrix — Isso é marketing" loading="lazy" decoding="async" />
        </picture>
        <dl className={styles.metrics} aria-label="Medrix em números">
          {metrics.map(({ value, label, position }) => (
            <div key={position} className={`${styles.metric} ${styles[position]}`}>
              <dt>{label}</dt><dd>{value}</dd>
              <span className={styles.connector} aria-hidden="true"><i /></span>
            </div>
          ))}
        </dl>
        <ul className={styles.services} aria-label="Especialidades da Medrix">
          {['Audiovisual', 'Tráfego Pago', 'Branding', 'Performance'].map(service => <li key={service}>{service}</li>)}
        </ul>
      </div>
    </section>
  )
}

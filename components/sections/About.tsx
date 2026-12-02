import styles from './About.module.css'
import AboutRibbon3D from './AboutRibbon3D'

const metrics = [
  { value: '+50', label: 'Clientes atendidos', position: 'clients' },
  { value: '+200', label: 'Vídeos produzidos', position: 'videos' },
  { value: '∞', label: 'Todos os nichos atendidos', position: 'niches' },
  { value: '3', label: 'Anos de experiência', position: 'years' },
]

/** About and proof numbers form one editorial scene, with independent phone geometry. */
export default function About() {
  return (
    <section id="sobre" className={styles.section} aria-labelledby="about-title" data-about-section>
      <div className={styles.starfield} aria-hidden="true">{Array.from({ length: 30 }, (_, i) => <i key={i} style={{ left: `${(i * 37 + 7) % 100}%`, top: `${(i * 23) % 100}%`, animationDelay: `${-i * 1.7}s`, animationDuration: `${18 + i % 13}s`, width: i % 4 === 0 ? 3 : 1, height: i % 4 === 0 ? 3 : 1 }} />)}</div>
      <span id="stats" className={styles.anchor} aria-hidden="true" />
      <div className={styles.composition}>
        <header className={styles.heading}>
          <p className={styles.eyebrow}>Quem somos</p>
          <h2 id="about-title">Não somos só uma agência. <span>Somos sua <strong>direção estratégica.</strong></span></h2>
        </header>
        <p className={styles.description}>Audiovisual, estratégia e posicionamento em uma só direção.</p>
        <AboutRibbon3D />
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

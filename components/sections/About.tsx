import styles from './About.module.css'

/** Static approved artwork with a seamless, full-width cinematic environment. */
export default function About() {
  return (
    <section id="sobre" className={styles.section} aria-labelledby="about-title" data-about-section>
      <span id="stats" className={styles.anchor} aria-hidden="true" />
      <div className={styles.ambient} aria-hidden="true" />
      <div className={styles.art} aria-hidden="true">
        <picture>
          <source media="(max-width: 1023px) and (orientation: portrait)" srcSet="/cinematic/about-approved.webp" width="1774" height="887" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/cinematic/about-integrated-desktop.webp" width="2004" height="785" alt="" loading="lazy" decoding="async" />
        </picture>
      </div>
      <div className={styles.accessibleContent}>
        <p>Quem somos</p>
        <h2 id="about-title">Não somos só uma agência. Somos sua direção estratégica.</h2>
        <p>Audiovisual, estratégia e posicionamento em uma só direção.</p>
        <p>Medrix — Isso é marketing.</p>
        <dl>
          <dt>Clientes atendidos</dt><dd>Mais de 50</dd>
          <dt>Vídeos produzidos</dt><dd>Mais de 200</dd>
          <dt>Todos os nichos atendidos</dt><dd>Sem limite de nichos</dd>
          <dt>Anos de experiência</dt><dd>3</dd>
        </dl>
        <ul aria-label="Especialidades da Medrix">
          {['Audiovisual', 'Tráfego Pago', 'Branding', 'Performance'].map(service => <li key={service}>{service}</li>)}
        </ul>
      </div>
    </section>
  )
}

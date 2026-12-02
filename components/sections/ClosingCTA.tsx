import { buildWhatsAppUrl } from '@/lib/constants'
import styles from './ClosingCTA.module.css'

export default function ClosingCTA() {
  return (
    <section id="diagnostico-final" className={styles.section} aria-labelledby="closing-title">
      <div className={styles.content}>
        <h2 id="closing-title">Faça parte da <span>Medrix.</span></h2>
        <a
          href={buildWhatsAppUrl('Olá! Vim pelo site da Medrix e gostaria de solicitar um diagnóstico gratuito para minha marca.')}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.button}
        >
          Tenha um diagnóstico grátis
        </a>
      </div>
    </section>
  )
}

import Image from 'next/image'
import { buildWhatsAppUrl } from '@/lib/constants'
import { GLSLHills } from '@/components/ui/glsl-hills'
import styles from './Hero.module.css'

const heroMessage =
  'Olá! Vim pelo site da Medrix e gostaria de solicitar um diagnóstico gratuito. 🚀'

const reel = [
  { name: 'Audiovisual de marca', file: 'audiovisual-de-marca.jpg', height: 852 },
  { name: 'Transformação capilar', file: 'transformacao-capilar.jpg', height: 854 },
  { name: 'Filme institucional', file: 'filme-institucional.jpg', height: 854 },
]

function Shot({ name, file, height = 854, className = '' }: {
  name: string
  file: string
  height?: number
  className?: string
}) {
  return (
    <figure className={`${styles.shot} ${className}`}>
      <div className={styles.shotImage}>
        <Image alt="" src={`/images/hero/${file}`} width={480} height={height} unoptimized />
      </div>
      <figcaption>{name}</figcaption>
    </figure>
  )
}

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex flex-col items-center justify-start md:justify-center overflow-hidden bg-background">
      {/* GLSL Hills background */}
      <div className="absolute inset-0 pointer-events-none">
        <GLSLHills width="100%" height="100%" speed={0.4} cameraZ={125} />
      </div>

      <div className={styles.stage}>
        <p className={styles.eyebrow}>Agência de Audiovisual Estratégico</p>
        <h1 className={styles.headline}>
          <span className={styles.headlineLeft}>Conteúdo <br className={styles.desktopBreak} />que posiciona.</span>{' '}
          <span className={styles.headlineRight}>Estratégia <br className={styles.desktopBreak} />que converte.</span>
        </h1>

        <div className={styles.intro}>
          <p>Audiovisual e estratégia de marca para transformar sua presença digital em resultado.</p>
          <a
            className={styles.cta}
            href={buildWhatsAppUrl(heroMessage)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Quero meu diagnóstico grátis
            <span aria-hidden="true" />
          </a>
        </div>

        <div className={styles.scene}>
          <div className={styles.aura} aria-hidden="true" />
          <div className={styles.plane} aria-hidden="true" />
          <figure className={styles.portrait}>
            <div className={styles.cutout}>
              <Image
                src="/images/hero/rafael.webp"
                alt="Rafael operando o estabilizador de câmera"
                width={780}
                height={1170}
                preload
                unoptimized
              />
            </div>
            <figcaption className={styles.founder}>
              Rafael
              <span>Fundador da Medrix</span>
            </figcaption>
          </figure>

          <Shot name="Antes e depois" file="antes-e-depois.jpg" className={styles.monitorRear} />
          <Shot name="Série educativa" file="serie-educativa.jpg" className={styles.monitorFront} />
        </div>

        <div className={styles.portfolio}>
          <div className={styles.reel} role="group" aria-label="Trabalhos da Medrix">
            {reel.map((shot) => <Shot key={shot.file} {...shot} />)}
          </div>
        </div>
      </div>
    </section>
  )
}

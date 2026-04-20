import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ShieldCheck, Lock, CheckCircle, TrendingUp } from 'lucide-react'
import styles from './Solution.module.css'

const points = [
  { icon: Lock,         text: 'Les fonds sont bloqués dès le paiement' },
  { icon: CheckCircle,  text: "Libérés uniquement après confirmation de l'acheteur" },
  { icon: TrendingUp,   text: 'Zéro arnaque, zéro risque pour les deux parties' },
]

export default function Solution() {
  const containerRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  // Iris clip-path : fermé → ouvert → fermé
  const clipPath = useTransform(
    scrollYProgress,
    [0, 0.22, 0.75, 1],
    [
      'ellipse(0% 0% at 50% 50%)',
      'ellipse(150% 120% at 50% 50%)',
      'ellipse(150% 120% at 50% 50%)',
      'ellipse(0% 0% at 50% 50%)',
    ]
  )

  // Contenu : apparaît après ouverture, disparaît avant fermeture
  const contentOpacity = useTransform(scrollYProgress, [0.18, 0.32, 0.68, 0.82], [0, 1, 1, 0])
  const contentY       = useTransform(scrollYProgress, [0.18, 0.32, 0.68, 0.82], [30, 0, 0, -30])

  // Points en stagger
  const p0Opacity = useTransform(scrollYProgress, [0.25, 0.38], [0, 1])
  const p1Opacity = useTransform(scrollYProgress, [0.30, 0.43], [0, 1])
  const p2Opacity = useTransform(scrollYProgress, [0.35, 0.48], [0, 1])
  const pointOpacities = [p0Opacity, p1Opacity, p2Opacity]

  const p0Y = useTransform(scrollYProgress, [0.25, 0.38], [20, 0])
  const p1Y = useTransform(scrollYProgress, [0.30, 0.43], [20, 0])
  const p2Y = useTransform(scrollYProgress, [0.35, 0.48], [20, 0])
  const pointYs = [p0Y, p1Y, p2Y]

  return (
    /* Container haut = zone de scroll qui "pilote" l'animation */
    <div ref={containerRef} className={styles.container}>
      <div className={styles.sticky}>
        {/* Panneau rouge qui s'ouvre comme un iris */}
        <motion.div className={styles.panel} style={{ clipPath }}>

          {/* Cercles décoratifs */}
          <div className={styles.circle1} aria-hidden="true" />
          <div className={styles.circle2} aria-hidden="true" />

          {/* Contenu */}
          <motion.div
            className={styles.content}
            style={{ opacity: contentOpacity, y: contentY }}
          >
            <motion.div className={styles.iconWrap}>
              <ShieldCheck size={36} color="white" strokeWidth={1.5} />
            </motion.div>

            <p className={styles.eyebrow}>Notre réponse</p>

            <h2 className={styles.title}>
              Notre Solution :<br />
              <span>le paiement sécurisé</span>
            </h2>

            <p className={styles.subtitle}>
              Votre argent ne bouge pas tant que vous n'avez pas reçu votre article.
              Simple, automatique, inviolable.
            </p>

            <div className={styles.points}>
              {points.map(({ icon: Icon, text }, i) => (
                <motion.div
                  key={i}
                  className={styles.point}
                  style={{ opacity: pointOpacities[i], y: pointYs[i] }}
                >
                  <div className={styles.pointIcon}>
                    <Icon size={15} color="var(--red)" strokeWidth={2.5} />
                  </div>
                  <span>{text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

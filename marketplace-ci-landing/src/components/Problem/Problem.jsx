import { motion } from 'framer-motion'
import { AlertTriangle, PackageX, XCircle } from 'lucide-react'
import { stagger, fadeUp } from '../../animations'
import { problems } from '../../constants/data'
import styles from './Problem.module.css'

const iconMap = { AlertTriangle, PackageX, XCircle }

export default function Problem() {
  return (
    <section className={styles.section}>
      {/* Decorative arc (SKILL: geometric overlay) */}
      <div className={styles.arc} aria-hidden="true" />

      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.eyebrow}>Le problème</span>
          <h2 className={styles.title}>
            Les arnaques détruisent<br />
            la confiance en ligne
          </h2>
          <p className={styles.subtitle}>
            Chaque jour en Côte d'Ivoire, des acheteurs et vendeurs perdent leur argent et leurs articles. C'est inacceptable.
          </p>
        </motion.div>

        <motion.div
          className={styles.grid}
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {problems.map((problem, i) => {
            const Icon = iconMap[problem.icon]
            return (
              <motion.article
                key={problem.id}
                className={styles.card}
                variants={fadeUp}
                custom={i}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
              >
                {/* Large number watermark (SKILL: typographic depth) */}
                <span className={styles.watermark}>{String(i + 1).padStart(2, '0')}</span>
                <div
                  className={styles.iconWrap}
                  style={{ background: `${problem.color}15`, border: `1px solid ${problem.color}30` }}
                >
                  <Icon size={24} color={problem.color} />
                </div>
                <h3 className={styles.cardTitle}>{problem.title}</h3>
                <p className={styles.cardDesc}>{problem.description}</p>
                <div className={styles.cardBar} style={{ background: problem.color }} />
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

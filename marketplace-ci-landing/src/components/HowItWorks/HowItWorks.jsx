import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ClipboardList, Lock, CheckCircle } from 'lucide-react'
import { steps } from '../../constants/data'
import styles from './HowItWorks.module.css'

const iconMap = { ClipboardList, Lock, CheckCircle }

const stepColors = {
  'var(--red)':   { raw: '#E8500A', light: '#FEF0E0', glow: 'rgba(232,80,10,0.22)' },
  'var(--green)': { raw: '#1A6B3C', light: '#E8F4EC', glow: 'rgba(26,107,60,0.20)' },
  'var(--blue)':  { raw: '#1560A8', light: '#E8F0FB', glow: 'rgba(21,96,168,0.20)' },
}

function StepCard({ step, index, inView }) {
  const Icon = iconMap[step.icon]
  const palette = stepColors[step.color]

  return (
    <motion.article
      className={styles.card}
      initial={{ opacity: 0, y: 50, rotateX: 12 }}
      animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{
        delay: index * 0.22,
        duration: 0.75,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover="hover"
      style={{ transformStyle: 'preserve-3d', perspective: 800 }}
    >
      {/* Gradient sweep on hover */}
      <motion.div
        className={styles.cardSweep}
        style={{ background: `radial-gradient(ellipse at 30% 110%, ${palette.raw}18 0%, transparent 65%)` }}
        variants={{ hover: { opacity: 1 } }}
        initial={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
      />

      {/* Animated border glow on hover */}
      <motion.div
        className={styles.cardBorderGlow}
        style={{ boxShadow: `0 0 0 1.5px ${palette.raw}50, 0 16px 40px ${palette.glow}` }}
        variants={{ hover: { opacity: 1 } }}
        initial={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      />

      {/* Step number pill */}
      <motion.div
        className={styles.stepPill}
        style={{ background: palette.light, color: palette.raw }}
        initial={{ opacity: 0, x: -16 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ delay: index * 0.22 + 0.3, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        {step.number}
      </motion.div>

      {/* Icon container with glow burst */}
      <div className={styles.iconContainer}>
        {/* Glow halo */}
        <motion.div
          className={styles.iconHalo}
          style={{ background: `radial-gradient(circle, ${palette.raw}28 0%, transparent 70%)` }}
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ delay: index * 0.22 + 0.45, duration: 0.6, ease: 'easeOut' }}
        />

        {/* Icon box with spring */}
        <motion.div
          className={styles.iconWrap}
          style={{
            background: palette.light,
            border: `1.5px solid ${palette.raw}35`,
            boxShadow: `0 8px 28px ${palette.glow}`,
          }}
          initial={{ scale: 0, rotate: -20 }}
          animate={inView ? { scale: 1, rotate: 0 } : {}}
          transition={{
            delay: index * 0.22 + 0.35,
            duration: 0.65,
            type: 'spring',
            stiffness: 220,
            damping: 16,
          }}
        >
          <Icon size={28} style={{ color: palette.raw }} />
        </motion.div>

        {/* Spark dots that burst outward */}
        {[0, 60, 120, 180, 240, 300].map((angle, si) => (
          <motion.div
            key={si}
            className={styles.spark}
            style={{ background: palette.raw }}
            initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
            animate={inView ? {
              opacity: [0, 0.8, 0],
              scale: [0, 1, 0.4],
              x: Math.cos((angle * Math.PI) / 180) * 32,
              y: Math.sin((angle * Math.PI) / 180) * 32,
            } : {}}
            transition={{
              delay: index * 0.22 + 0.45,
              duration: 0.6,
              ease: 'easeOut',
            }}
          />
        ))}
      </div>

      {/* Watermark */}
      <motion.span
        className={styles.watermark}
        style={{ color: `${palette.raw}08` }}
        initial={{ opacity: 0, scale: 1.3 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: index * 0.22 + 0.2, duration: 0.7 }}
      >
        {step.number}
      </motion.span>

      <motion.h3
        className={styles.cardTitle}
        initial={{ opacity: 0, y: 12 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: index * 0.22 + 0.5, duration: 0.5 }}
      >
        {step.title}
      </motion.h3>

      <motion.p
        className={styles.cardDesc}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: index * 0.22 + 0.65, duration: 0.5 }}
      >
        {step.description}
      </motion.p>

      {/* Bottom bar draws left → right */}
      <motion.div
        className={styles.cardBar}
        style={{ background: `linear-gradient(90deg, ${palette.raw}, ${palette.raw}70)` }}
        initial={{ scaleX: 0, originX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ delay: index * 0.22 + 0.75, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      />
    </motion.article>
  )
}

export default function HowItWorks() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.18 })

  return (
    <section className={styles.section} id="how-it-works">
      {/* Large ambient circle in background */}
      <div className={styles.ambientCircle} aria-hidden="true" />

      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className={styles.eyebrow}>Processus</span>
          <h2 className={styles.title}>Comment ça marche ?</h2>
          <p className={styles.subtitle}>
            Trois étapes simples pour une transaction 100% sécurisée
          </p>
        </motion.div>

        <div ref={ref} className={styles.grid}>
          {steps.map((step, i) => (
            <StepCard key={step.id} step={step} index={i} inView={inView} />
          ))}
        </div>

        {/* Animated trust row */}
        <motion.div
          className={styles.trustRow}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.1, duration: 0.6 }}
        >
          <motion.div
            className={styles.trustDot}
            animate={inView ? { scale: [1, 1.4, 1], opacity: [1, 0.6, 1] } : {}}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <span>Chaque étape est automatisée — aucune intervention humaine requise</span>
        </motion.div>
      </div>
    </section>
  )
}

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ShieldCheck, MessageCircle, Camera, Scale, BadgeCheck, ArrowRight, User, Building, Check } from 'lucide-react'
import { features } from '../../constants/data'
import styles from './Features.module.css'

const iconMap = { MessageCircle, Camera, Scale, BadgeCheck }

/* Floating particles inside big card */
const particles = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 4 + 2,
  delay: Math.random() * 3,
  duration: Math.random() * 4 + 5,
}))

function EscrowFlow({ inView }) {
  return (
    <div className={styles.escrowFlow}>
      {/* Acheteur */}
      <motion.div
        className={styles.flowNode}
        initial={{ opacity: 0, x: -20 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        <div className={styles.flowIcon} style={{ background: 'rgba(21,96,168,0.15)', border: '1px solid rgba(21,96,168,0.3)' }}>
          <User size={14} color="#1560A8" />
        </div>
        <span>Acheteur</span>
      </motion.div>

      {/* Arrow + amount */}
      <div className={styles.flowArrow}>
        <motion.div
          className={styles.flowLine}
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ delay: 0.9, duration: 0.5, ease: 'easeOut' }}
          style={{ transformOrigin: 'left' }}
        />
        <motion.div
          className={styles.flowAmount}
          initial={{ opacity: 0, y: 6 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.1, duration: 0.4 }}
        >
          <span>520 000 F</span>
        </motion.div>
        <motion.div
          className={styles.flowDot}
          animate={inView ? {
            x: ['0%', '100%'],
            opacity: [0, 1, 1, 0],
          } : {}}
          transition={{ delay: 1.2, duration: 1.4, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut' }}
        />
      </div>

      {/* Escrow */}
      <motion.div
        className={styles.flowNode}
        initial={{ opacity: 0, scale: 0.7 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 1.0, duration: 0.5, type: 'spring', stiffness: 200, damping: 14 }}
      >
        <div className={styles.flowIcon} style={{ background: 'rgba(245,166,35,0.15)', border: '1.5px solid rgba(245,166,35,0.5)' }}>
          <ShieldCheck size={14} color="var(--gold)" />
        </div>
        <span style={{ color: 'var(--gold)', fontWeight: 700 }}>Sécurisé</span>
        <motion.div
          className={styles.lockBadge}
          animate={inView ? { rotate: [0, -5, 5, 0] } : {}}
          transition={{ delay: 1.6, duration: 0.5, repeat: Infinity, repeatDelay: 3 }}
        >
          Bloqué
        </motion.div>
      </motion.div>

      {/* Arrow */}
      <div className={styles.flowArrow}>
        <motion.div
          className={styles.flowLine}
          style={{ background: 'rgba(26,107,60,0.5)', transformOrigin: 'left' }}
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ delay: 1.3, duration: 0.5, ease: 'easeOut' }}
        />
        <motion.div
          className={styles.flowCheck}
          initial={{ opacity: 0, scale: 0 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 1.8, duration: 0.4, type: 'spring' }}
        >
          <Check size={10} strokeWidth={3} />
        </motion.div>
        <motion.div
          className={styles.flowDot}
          style={{ background: 'var(--green)' }}
          animate={inView ? {
            x: ['0%', '100%'],
            opacity: [0, 1, 1, 0],
          } : {}}
          transition={{ delay: 2.2, duration: 1.4, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut' }}
        />
      </div>

      {/* Vendeur */}
      <motion.div
        className={styles.flowNode}
        initial={{ opacity: 0, x: 20 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ delay: 1.4, duration: 0.5 }}
      >
        <div className={styles.flowIcon} style={{ background: 'rgba(26,107,60,0.15)', border: '1px solid rgba(26,107,60,0.3)' }}>
          <Building size={14} color="var(--green)" />
        </div>
        <span>Vendeur</span>
      </motion.div>
    </div>
  )
}

function SmallCard({ feature, index, inView }) {
  const [hovered, setHovered] = useState(false)
  const Icon = iconMap[feature.icon]
  const isLeft = index % 2 === 0

  return (
    <motion.div
      className={styles.smallCard}
      initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{
        delay: 0.3 + index * 0.14,
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -6, scale: 1.03, transition: { duration: 0.25 } }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      <motion.div
        className={styles.smallIconWrap}
        animate={hovered ? {
          rotate: [0, -8, 8, 0],
          scale: [1, 1.15, 1.15, 1],
        } : {}}
        transition={{ duration: 0.4 }}
      >
        <Icon size={20} color="var(--red)" />
      </motion.div>

      <h4 className={styles.smallTitle}>{feature.title}</h4>
      <p className={styles.smallDesc}>{feature.description}</p>

      {/* Hover reveal arrow */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            className={styles.smallArrow}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.2 }}
          >
            <ArrowRight size={14} color="var(--red)" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Border glow on hover */}
      <motion.div
        className={styles.cardGlow}
        animate={hovered ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.2 }}
      />
    </motion.div>
  )
}

export default function Features() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.15 })

  return (
    <section className={styles.section} id="features">
      <div className={styles.decorCircle} aria-hidden="true" />

      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className={styles.eyebrow}>Fonctionnalités</span>
          <h2 className={styles.title}>
            Tout ce dont vous avez besoin<br />pour vendre en sécurité
          </h2>
        </motion.div>

        <div ref={ref} className={styles.layout}>
          {/* Big escrow card */}
          <motion.div
            className={styles.bigCard}
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Floating particles */}
            {particles.map((p) => (
              <motion.div
                key={p.id}
                className={styles.particle}
                style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
                animate={{
                  y: [0, -18, 0],
                  opacity: [0.15, 0.4, 0.15],
                }}
                transition={{
                  duration: p.duration,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            ))}

            {/* Shimmer sweep */}
            <motion.div
              className={styles.shimmer}
              animate={inView ? {
                x: ['-100%', '200%'],
                opacity: [0, 0.12, 0],
              } : {}}
              transition={{ delay: 0.5, duration: 1.5, repeat: Infinity, repeatDelay: 5 }}
            />

            <div className={styles.bigCardInner}>
              {/* Icon with orbit ring */}
              <div className={styles.bigIconContainer}>
                <motion.div
                  className={styles.orbitRing}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                />
                <motion.div
                  className={styles.bigIcon}
                  animate={inView ? {
                    boxShadow: [
                      '0 0 0 0 rgba(245,166,35,0)',
                      '0 0 0 12px rgba(245,166,35,0.12)',
                      '0 0 0 0 rgba(245,166,35,0)',
                    ],
                  } : {}}
                  transition={{ delay: 0.8, duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <ShieldCheck size={42} color="var(--gold)" />
                </motion.div>
              </div>

              <motion.h3
                className={styles.bigTitle}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                Paiement sécurisé —<br />
                <span>ton argent est protégé</span>
              </motion.h3>

              <motion.p
                className={styles.bigDesc}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.45, duration: 0.6 }}
              >
                Quand tu paies, l'argent est bloqué sur un compte sécurisé. Le vendeur ne reçoit rien tant que tu n'as pas confirmé la réception.
              </motion.p>

              {/* Animated escrow flow */}
              <EscrowFlow inView={inView} />

              <motion.div
                className={styles.bigBadge}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.8, duration: 0.4, type: 'spring' }}
              >
                <ShieldCheck size={13} />
                Technologie de paiement certifiée
              </motion.div>
            </div>
          </motion.div>

          {/* Small cards */}
          <div className={styles.smallCards}>
            {features.map((feature, i) => (
              <SmallCard key={feature.id} feature={feature} index={i} inView={inView} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import { Lock, MessageCircle, CheckCircle, ShieldCheck } from 'lucide-react'
import { fadeUp, stagger } from '../../animations'
import PhoneMockup from './PhoneMockup'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* Decorative geometric shapes (SKILL: spatial depth) */}
      <div className={styles.decor1} aria-hidden="true" />
      <div className={styles.decor2} aria-hidden="true" />
      <div className={styles.decorCircle} aria-hidden="true" />

      <div className={styles.container}>
        <motion.div
          className={styles.content}
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div className={styles.badge} variants={fadeUp} custom={0}>
            <span className={styles.dot} />
            Bientôt disponible à Abidjan
          </motion.div>

          {/* Headline */}
          <motion.h1 className={styles.headline} variants={fadeUp} custom={1}>
            Vends et achète en{' '}
            <span className={styles.highlight}>
              toute confiance
              <svg className={styles.underlineSvg} viewBox="0 0 260 12" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 9 Q65 2 130 8 Q195 14 258 6" stroke="#F5A623" strokeWidth="3" fill="none" strokeLinecap="round"/>
              </svg>
            </span>{' '}
            en Côte d'Ivoire
          </motion.h1>

          {/* Subtitle */}
          <motion.p className={styles.subtitle} variants={fadeUp} custom={2}>
            La première marketplace ivoirienne avec paiement sécurisé intégré.
            Votre argent est bloqué jusqu'à confirmation de réception — zéro arnaque, 100% sécurisé.
          </motion.p>

          {/* CTAs */}
          <motion.div className={styles.ctaGroup} variants={fadeUp} custom={3}>
            <a href="#cta" className={styles.ctaPrimary}>
              <ShieldCheck size={18} />
              Télécharger gratuitement
            </a>
            <a href="#how-it-works" className={styles.ctaSecondary}>
              Voir comment ça marche
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div className={styles.stats} variants={fadeUp} custom={4}>
            {[
              { value: '0%', label: 'Commission' },
              { value: '5j', label: 'Protection' },
              { value: '100%', label: 'Sécurisé' },
            ].map((stat) => (
              <div key={stat.label} className={styles.stat}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Phone + floating cards */}
        <motion.div
          className={styles.phoneWrapper}
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className={styles.phoneFloat}>
            <PhoneMockup />
          </div>

          {/* Floating card 1 */}
          <motion.div
            className={styles.floatCard1}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
            whileHover={{ y: -4, scale: 1.02 }}
          >
            <div className={styles.floatIcon} style={{ background: 'var(--mint)' }}>
              <CheckCircle size={16} color="var(--green)" />
            </div>
            <div>
              <span className={styles.floatTitle}>Paiement reçu</span>
              <span className={styles.floatSub}>Fonds libérés au vendeur</span>
            </div>
          </motion.div>

          {/* Floating card 2 */}
          <motion.div
            className={styles.floatCard2}
            initial={{ opacity: 0, scale: 0.8, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.5 }}
            whileHover={{ y: -4, scale: 1.02 }}
          >
            <div className={styles.floatIcon} style={{ background: 'var(--sky)' }}>
              <Lock size={16} color="var(--blue)" />
            </div>
            <div>
              <span className={styles.floatTitle}>Fonds sécurisés</span>
              <span className={styles.floatSub}>Fonds protégés à 100%</span>
            </div>
          </motion.div>

          {/* Floating card 3 */}
          <motion.div
            className={styles.floatCard3}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.4, duration: 0.5 }}
            whileHover={{ y: -4, scale: 1.02 }}
          >
            <div className={styles.floatIcon} style={{ background: '#FEF0E0' }}>
              <MessageCircle size={16} color="var(--red)" />
            </div>
            <div>
              <span className={styles.floatTitle}>2 nouveaux messages</span>
              <span className={styles.floatSub}>Aminata K. · Kouadio M.</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

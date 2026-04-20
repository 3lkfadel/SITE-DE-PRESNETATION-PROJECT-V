import { motion } from 'framer-motion'
import { Smartphone, Download } from 'lucide-react'
import { scaleIn } from '../../animations'
import styles from './CTA.module.css'

export default function CTA() {
  return (
    <section className={styles.section} id="cta">
      {/* Decorative circles */}
      <div className={styles.circle1} aria-hidden="true" />
      <div className={styles.circle2} aria-hidden="true" />
      <div className={styles.circle3} aria-hidden="true" />

      <motion.div
        className={styles.container}
        variants={scaleIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.span
          className={styles.eyebrow}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Rejoignez la liste d'attente
        </motion.span>

        <motion.h2
          className={styles.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Prêt à vendre et acheter<br />
          <span>sans risque ?</span>
        </motion.h2>

        <motion.p
          className={styles.subtitle}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Téléchargez l'app gratuitement. Zéro commission au lancement.<br />
          Votre argent, protégé à chaque transaction.
        </motion.p>

        <motion.div
          className={styles.buttons}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <a href="#" className={styles.storeBtn} aria-label="Télécharger sur App Store">
            <Smartphone size={20} />
            <div>
              <span className={styles.btnSub}>Bientôt sur</span>
              <span className={styles.btnMain}>App Store</span>
            </div>
          </a>

          <a href="#" className={styles.storeBtn} aria-label="Télécharger sur Google Play">
            <Download size={20} />
            <div>
              <span className={styles.btnSub}>Bientôt sur</span>
              <span className={styles.btnMain}>Google Play</span>
            </div>
          </a>
        </motion.div>

        <motion.div
          className={styles.trust}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <span>100% gratuit</span>
          <span className={styles.dot} />
          <span>Aucune carte requise</span>
          <span className={styles.dot} />
          <span>Paiement escrow sécurisé</span>
        </motion.div>
      </motion.div>
    </section>
  )
}

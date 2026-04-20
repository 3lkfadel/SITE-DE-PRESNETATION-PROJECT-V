import { motion } from 'framer-motion'
import { Smartphone, Gamepad2, Check, Search } from 'lucide-react'
import styles from './PhoneMockup.module.css'

export default function PhoneMockup() {
  return (
    <div className={styles.phone}>
      {/* Header */}
      <div className={styles.header}>
        <span className={styles.headerLogo}>[NOM].</span>
        <div className={styles.searchBar}>
          <Search size={11} />
          <span>Rechercher...</span>
        </div>
      </div>

      {/* Listings */}
      <div className={styles.listings}>
        <div className={styles.card}>
          <div className={styles.cardIcon} style={{ background: '#E8F0FB' }}>
            <Smartphone size={20} color="#1560A8" />
          </div>
          <div className={styles.cardInfo}>
            <span className={styles.cardTitle}>iPhone 16 Pro</span>
            <span className={styles.cardSub}>128 Go · Comme neuf</span>
            <span className={styles.cardPrice}>520 000 F</span>
          </div>
          <span className={styles.cardBadge}>Sécurisé</span>
        </div>

        <div className={styles.card}>
          <div className={styles.cardIcon} style={{ background: '#E8F4EC' }}>
            <Gamepad2 size={20} color="#1A6B3C" />
          </div>
          <div className={styles.cardInfo}>
            <span className={styles.cardTitle}>PlayStation 5</span>
            <span className={styles.cardSub}>Disc Edition · Parfait état</span>
            <span className={styles.cardPrice}>285 000 F</span>
          </div>
          <span className={styles.cardBadge}>Sécurisé</span>
        </div>
      </div>

      {/* Escrow progress */}
      <div className={styles.escrow}>
        <div className={styles.escrowHeader}>
          <span className={styles.escrowTitle}>Paiement sécurisé</span>
          <span className={styles.escrowAmount}>520 000 F</span>
        </div>
        <div className={styles.progressBar}>
          <motion.div
            className={styles.progressFill}
            initial={{ width: '0%' }}
            animate={{ width: '60%' }}
            transition={{ duration: 1.5, ease: 'easeOut', delay: 0.5 }}
          />
        </div>
        <div className={styles.steps}>
          {['Payé', 'Expédié', 'Reçu', 'Libéré'].map((step, i) => (
            <div key={step} className={`${styles.step} ${i < 2 ? styles.stepDone : ''}`}>
              {i < 2 ? <Check size={9} strokeWidth={3} /> : <span className={styles.stepDot} />}
              <span>{step}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

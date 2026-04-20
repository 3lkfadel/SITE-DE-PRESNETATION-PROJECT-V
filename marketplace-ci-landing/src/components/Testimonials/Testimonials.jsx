import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { testimonials } from '../../constants/data'
import styles from './Testimonials.module.css'

function TestimonialCard({ item }) {
  return (
    <article className={styles.card}>
      <div className={styles.stars}>
        {Array.from({ length: item.rating }).map((_, i) => (
          <Star key={i} size={14} fill="var(--gold)" color="var(--gold)" />
        ))}
      </div>
      <p className={styles.text}>"{item.text}"</p>
      <div className={styles.author}>
        <div className={styles.avatar} style={{ background: item.color }}>
          {item.initials}
        </div>
        <div>
          <span className={styles.name}>{item.name}</span>
          <span className={styles.role}>{item.role}</span>
        </div>
      </div>
    </article>
  )
}

export default function Testimonials() {
  const doubled = [...testimonials, ...testimonials]

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.eyebrow}>Témoignages</span>
          <h2 className={styles.title}>Ils nous font déjà confiance</h2>
          <p className={styles.subtitle}>
            Des centaines d'utilisateurs testent déjà la plateforme en avant-première
          </p>
        </motion.div>
      </div>

      {/* Scroll marquee (prompt requirement) */}
      <div className={styles.marqueeWrapper}>
        <div className={styles.fade} data-side="left" />
        <div className={styles.marqueeTrack}>
          <div className={styles.marquee}>
            {doubled.map((item, i) => (
              <TestimonialCard key={`${item.id}-${i}`} item={item} />
            ))}
          </div>
        </div>
        <div className={styles.fade} data-side="right" />
      </div>
    </section>
  )
}

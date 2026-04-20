import styles from './Footer.module.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <a href="#" className={styles.logo}>
            <span className={styles.logoText}>[NOM]</span>
            <span className={styles.logoDot}>.</span>
          </a>
          <p className={styles.tagline}>
            La marketplace de seconde main sécurisée en Côte d'Ivoire.
          </p>
        </div>

        <nav className={styles.links} aria-label="Liens footer">
          <a href="#" className={styles.link}>CGU</a>
          <a href="#" className={styles.link}>Confidentialité</a>
          <a href="#" className={styles.link}>Contact</a>
        </nav>
      </div>

      <div className={styles.bottom}>
        <div className={styles.bottomInner}>
          <span>© {year} [NOM]. Tous droits réservés.</span>
          <span>Fait avec soin à Abidjan, Côte d'Ivoire</span>
        </div>
      </div>
    </footer>
  )
}

import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.line} />
      <div className={styles.inner}>
        <p className={styles.copy}>
          © {new Date().getFullYear()} Angro Rodriguez — built with React &amp; Vite
        </p>
        <a href="#hero" className={styles.back}>Back to top ↑</a>
      </div>
    </footer>
  )
}

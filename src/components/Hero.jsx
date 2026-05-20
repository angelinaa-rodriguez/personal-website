import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.content}>
        <p className={styles.eyebrow}>hi, i'm</p>
        <h1 className={styles.name}>Angelina Rodriguez</h1>
        <p className={styles.tagline}>
          CS student &amp; software engineer —<br />
          <span className={styles.taglineAccent}>
            building things that matter, one commit at a time.
          </span>
        </p>
        <div className={styles.actions}>
          <a href="#projects" className={styles.btnPrimary}>
            See my work
          </a>
          <a href="#contact" className={styles.btnGhost}>
            Get in touch
          </a>
        </div>
        <div className={styles.scrollHint}>
          <span className={styles.scrollDot} />
          scroll
        </div>
      </div>

    </section>
  );
}

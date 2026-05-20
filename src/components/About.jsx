import styles from './About.module.css'

const skills = [
  { label: 'Python', icon: '🐍' },
  { label: 'JavaScript', icon: '⚡' },
  { label: 'React', icon: '⚛️' },
  { label: 'TypeScript', icon: '🔷' },
  { label: 'Node.js', icon: '🟢' },
  { label: 'SQL', icon: '🗄️' },
  { label: 'Git', icon: '🌿' },
  { label: 'Java', icon: '☕' },
  { label: 'C/C++', icon: '⚙️' },
  { label: 'Linux', icon: '🐧' },
  { label: 'AWS', icon: '☁️' },
  { label: 'Figma', icon: '🎨' },
]

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.text}>
          <p className={styles.label}>about me</p>
          <h2 className={styles.heading}>
            Code, curiosity,<br />
            <span className={styles.accent}>and a lot of iced coffee.</span>
          </h2>
          <p className={styles.bio}>
            I'm a Computer Science student at Harvey Mudd College, passionate about building
            software that's both technically solid and actually delightful to use. I care about
            the full stack — clean APIs, thoughtful UIs, and the infrastructure holding it all together.
          </p>
          <p className={styles.bio}>
            Outside of classes I'm usually hacking on side projects, contributing to open source,
            or trying to make something a little more beautiful than it needs to be. Looking for
            internship and new grad opportunities where I can do meaningful work with people who
            give a damn.
          </p>
        </div>

        <div className={styles.skillsWrap}>
          <p className={styles.skillsLabel}>technologies I work with</p>
          <div className={styles.grid}>
            {skills.map(s => (
              <div key={s.label} className={styles.chip}>
                <span className={styles.chipIcon}>{s.icon}</span>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

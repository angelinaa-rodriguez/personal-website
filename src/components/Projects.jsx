import styles from './Projects.module.css'

const projects = [
  {
    title: 'Project One',
    description:
      'A full-stack web app built with React and Node.js. Features real-time updates, user authentication, and a clean REST API. Deployed on AWS.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
    accent: 'pink',
    links: { live: '#', github: '#' },
  },
  {
    title: 'Project Two',
    description:
      'A machine learning pipeline for data classification. Trained and evaluated multiple models, built a Flask API to serve predictions, visualized results with D3.',
    tags: ['Python', 'scikit-learn', 'Flask', 'D3.js'],
    accent: 'purple',
    links: { github: '#' },
  },
  {
    title: 'Project Three',
    description:
      'A CLI tool that automates repetitive dev workflows. Written in Python with a focus on DX — fast, composable, and well-tested with 90%+ coverage.',
    tags: ['Python', 'Click', 'pytest', 'CI/CD'],
    accent: 'green',
    links: { github: '#' },
  },
  {
    title: 'Project Four',
    description:
      'A mobile-first responsive web app that helps students organize coursework. Built with TypeScript and React, with local-first storage via IndexedDB.',
    tags: ['TypeScript', 'React', 'IndexedDB'],
    accent: 'pink',
    links: { live: '#', github: '#' },
  },
  {
    title: 'Project Five',
    description:
      'An OS kernel module written in C. Implements a custom scheduler and memory allocator for an educational embedded Linux system.',
    tags: ['C', 'Linux', 'Systems'],
    accent: 'purple',
    links: { github: '#' },
  },
  {
    title: 'Project Six',
    description:
      'A collaborative puzzle game built in 48 hours during a hackathon. WebSocket-based multiplayer, real-time syncing, custom 2D canvas renderer.',
    tags: ['JavaScript', 'WebSockets', 'Canvas'],
    accent: 'green',
    links: { live: '#', github: '#' },
  },
]

const accentColors = {
  pink: 'var(--pink)',
  purple: 'var(--purple)',
  green: 'var(--green)',
}

export default function Projects() {
  return (
    <section id="projects" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <p className={styles.label}>projects</p>
          <h2 className={styles.heading}>
            Things I've <span className={styles.accent}>built.</span>
          </h2>
          <p className={styles.sub}>
            A mix of coursework, hackathons, and personal obsessions.
          </p>
        </div>

        <div className={styles.grid}>
          {projects.map(p => (
            <article
              key={p.title}
              className={styles.card}
              style={{ '--card-accent': accentColors[p.accent] }}
            >
              <div className={styles.cardTop}>
                <span className={styles.cardDot} />
                <div className={styles.cardLinks}>
                  {p.links.live && (
                    <a href={p.links.live} className={styles.cardLink} aria-label="Live demo">
                      ↗
                    </a>
                  )}
                  {p.links.github && (
                    <a href={p.links.github} className={styles.cardLink} aria-label="GitHub">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                      </svg>
                    </a>
                  )}
                </div>
              </div>

              <h3 className={styles.cardTitle}>{p.title}</h3>
              <p className={styles.cardDesc}>{p.description}</p>

              <div className={styles.tags}>
                {p.tags.map(t => (
                  <span key={t} className={styles.tag}>{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

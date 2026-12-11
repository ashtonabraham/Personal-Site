import Head from 'next/head';
import Link from 'next/link';
import styles from '@/styles/pages/Home.module.scss';

export default function Home() {
  return (
    <>
      <Head>
        <title>Ashton Abraham | CS Student & Developer</title>
      </Head>

      <section className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.content}>
            <p className={styles.greeting}>Hi, I&apos;m</p>
            <h1 className={styles.name}>Ashton Abraham</h1>
            <p className={styles.tagline}>
              Computer Science student at <span className={styles.highlight}>Fordham University</span>
            </p>
            <p className={styles.description}>
              I build things for the web and love exploring new technologies.
              Currently focused on creating elegant solutions to complex problems.
            </p>

            <div className={styles.cta}>
              <Link href="/projects" className={styles.primaryBtn}>
                View Projects
              </Link>
              <Link href="/contact" className={styles.secondaryBtn}>
                Get in Touch
              </Link>
            </div>
          </div>

          <div className={styles.decoration}>
            <div className={styles.grid}>
              {[...Array(16)].map((_, i) => (
                <div key={i} className={styles.gridItem} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.skills}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>What I Work With</h2>
          <div className={styles.skillGrid}>
            <div className={styles.skillCategory}>
              <h3>Languages</h3>
              <ul>
                <li>JavaScript / TypeScript</li>
                <li>Rust</li>
                <li>Python</li>
                <li>Java</li>
                <li>C++</li>
              </ul>
            </div>
            <div className={styles.skillCategory}>
              <h3>Frontend</h3>
              <ul>
                <li>React / Next.js</li>
                <li>HTML / CSS / SCSS</li>
                <li>Responsive Design</li>
              </ul>
            </div>
            <div className={styles.skillCategory}>
              <h3>Backend</h3>
              <ul>
                <li>Node.js</li>
                <li>REST APIs</li>
                <li>PostgreSQL / MongoDB</li>
                <li>SQLite / Turso</li>
              </ul>
            </div>
            <div className={styles.skillCategory}>
              <h3>Tools</h3>
              <ul>
                <li>Git / GitHub</li>
                <li>VS Code</li>
                <li>Docker</li>
                <li>Vercel / Railway</li>
                <li>Linux</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

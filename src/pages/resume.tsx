import Head from 'next/head';
import styles from '@/styles/pages/Resume.module.scss';

export default function Resume() {
  return (
    <>
      <Head>
        <title>Resume | Ashton Abraham</title>
        <meta
          name="description"
          content="View the resume of Ashton Abraham - Computer Science student at Fordham University."
        />
      </Head>

      <section className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.heroContent}>
            <h1 className={styles.title}>Resume</h1>
            <a href="/resume.pdf" download className={styles.downloadBtn}>
              Download PDF
            </a>
          </div>
        </div>
      </section>

      <section className={styles.content}>
        <div className={styles.container}>
          <div className={styles.header}>
            <h2 className={styles.name}>Ashton Abraham</h2>
            <div className={styles.contact}>
              <span>New York, NY</span>
              <span>•</span>
              <a
                href="https://mail.google.com/mail/?view=cm&to=ashtonworkmode@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                ashtonworkmode@gmail.com
              </a>
              <span>•</span>
              <a
                href="https://github.com/ashtonabraham"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/ashtonabraham
              </a>
              <span>•</span>
              <a href="https://ashtonabraham.site" target="_blank" rel="noopener noreferrer">
                ashtonabraham.site
              </a>
            </div>
          </div>

          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Education</h3>
            <div className={styles.entry}>
              <div className={styles.entryHeader}>
                <div>
                  <span className={styles.entryTitle}>Fordham University</span>
                  <span className={styles.entrySubtitle}>
                    Bachelor of Science in Computer Science
                  </span>
                </div>
                <span className={styles.entryDate}>2025 – 2029 (Expected)</span>
              </div>
              <ul className={styles.entryList}>
                <li>Relevant Coursework: Data Structures, Algorithms, Discrete Structures, Database Systems</li>
              </ul>
            </div>
          </div>

          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Projects</h3>

            <div className={styles.entry}>
              <div className={styles.entryHeader}>
                <div>
                  <span className={styles.entryTitle}>Hardwood GM</span>
                  <span className={styles.entrySubtitle}>
                    Rust, Leptos, WebAssembly
                  </span>
                </div>
              </div>
              <ul className={styles.entryList}>
                <li>Built a basketball general manager sim in about 9,400 lines of Rust, compiled to WebAssembly to run entirely in the browser</li>
                <li>Wrote a possession-by-possession game engine that drives the draft, free agency, trades, finances, and player morale</li>
                <li>Covered the simulation, schedule, and playoff logic with 26 unit tests</li>
              </ul>
            </div>

            <div className={styles.entry}>
              <div className={styles.entryHeader}>
                <div>
                  <span className={styles.entryTitle}>Steam Deal Sniper</span>
                  <span className={styles.entrySubtitle}>
                    Next.js, TypeScript, SQLite/Turso, Vercel
                  </span>
                </div>
              </div>
              <ul className={styles.entryList}>
                <li>Built and deployed a full-stack app that finds the cheapest price for every game on a Steam wishlist across about 35 stores, with Steam sign-in, local-currency pricing, and daily Discord alerts for all-time lows</li>
                <li>Kept API usage low as wishlists grow: batched requests (200 games each), a 6-hour price cache, and a single request for a repeat sync</li>
                <li>Wrote 85 offline tests covering sign-in security, API cost, and alert rules, run in GitHub Actions CI; they caught a race condition that could fail syncs</li>
              </ul>
            </div>

            <div className={styles.entry}>
              <div className={styles.entryHeader}>
                <div>
                  <span className={styles.entryTitle}>Wordle in 3</span>
                  <span className={styles.entrySubtitle}>
                    JavaScript, Chrome Extension, Rust
                  </span>
                </div>
              </div>
              <ul className={styles.entryList}>
                <li>Built a Chrome extension that solves the daily Wordle using only the tile colors on screen</li>
                <li>Backtested over 800 real puzzles in date order: 3.26 guesses on average, every puzzle solved, 70% in three or fewer</li>
              </ul>
            </div>
          </div>

          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Skills</h3>
            <div className={styles.skills}>
              <div className={styles.skillGroup}>
                <span className={styles.skillLabel}>Languages:</span>
                <span>JavaScript, TypeScript, Rust, Python, Java, C++, SQL</span>
              </div>
              <div className={styles.skillGroup}>
                <span className={styles.skillLabel}>Frameworks:</span>
                <span>React, Next.js, Node.js, Express</span>
              </div>
              <div className={styles.skillGroup}>
                <span className={styles.skillLabel}>Tools:</span>
                <span>Git, Docker, AWS, Vercel, Railway, PostgreSQL, MongoDB, SQLite/Turso</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

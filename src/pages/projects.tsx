import Head from 'next/head';
import ProjectCard, { Project } from '@/components/ProjectCard';
import styles from '@/styles/pages/Projects.module.scss';

const projects: Project[] = [
  {
    id: 'hardwood-gm',
    title: 'Hardwood GM',
    description:
      'A basketball general manager sim built in Rust and compiled to WebAssembly. A possession-by-possession game engine drives everything: draft scouting, free agency, trades, team finances, and player personalities whose morale shapes development and team chemistry.',
    tags: ['Rust', 'Leptos', 'WebAssembly'],
    github: 'https://github.com/ashtonabraham/basketball-gm',
    link: 'https://ashtonabraham.github.io/basketball-gm/',
  },
  {
    id: 'steam-deal-sniper',
    title: 'Steam Deal Sniper',
    description:
      'Sign in with Steam and it finds the cheapest price for every game on your wishlist across about 35 stores, in your own country\'s currency, flags games already in Game Pass, and posts in Discord when one hits its all-time low. Built to stay cheap on API calls as wishlists grow (batched requests, a 6-hour cache, one request for a repeat sync) and covered by 85 offline tests in GitHub Actions CI.',
    tags: ['Next.js', 'TypeScript', 'Turso (SQLite)', 'Vercel', 'Vitest', 'Steam API'],
    link: 'https://steam-deal-sniper.vercel.app',
    github: 'https://github.com/ashtonabraham/steam-deal-sniper',
  },
  {
    id: 'wordle-in-3',
    title: 'Wordle in 3',
    description:
      'A Chrome extension that plays the daily Wordle using only the tile colors on screen, never the answer. Backtested in date order over the last 800 real puzzles: 3.26 guesses on average, every puzzle solved, and 70% finished in three or fewer.',
    tags: ['JavaScript', 'Chrome Extension', 'Rust'],
    github: 'https://github.com/ashtonabraham/Wordle-in-3',
  },
  {
    id: 'chromatic',
    title: 'Chromatic',
    description:
      'Explore 58,000 public-domain artworks from the Art Institute of Chicago by color: drag a color wheel or pair two colors. A custom palette index scores the whole collection in milliseconds, so the museum API is only called for the works on screen.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Art Institute of Chicago API'],
    github: 'https://github.com/ashtonabraham/chromatic',
    link: 'https://chromatic-ashton.vercel.app/',
  },
  {
    id: 'connections-solver',
    title: 'Connections Solver',
    description:
      'An AI agent that plays NYT Connections by reasoning about the board with Claude, and rewrites its own playbook of lessons after every game. A Chrome extension plays the live puzzle on the NYT page, and a dated backtest on puzzles published after the model\'s training cutoff measures whether the learning actually helps.',
    tags: ['JavaScript', 'Claude API', 'Chrome Extension', 'LLM Agents'],
    github: 'https://github.com/ashtonabraham/connections-wizard',
  },
  {
    id: 'rate-my-roommate',
    title: 'Rate My Roommate',
    description:
      'A full-stack web app in Rust where users create profiles and leave roommate reviews, with Argon2 password hashing, cookie-based sessions, and a SQLite database accessed through SQLx.',
    tags: ['Rust', 'Axum', 'SQLx', 'SQLite', 'Railway'],
    github: 'https://github.com/ashtonabraham/Rate-My-Roommate',
    link: 'https://rate-my-roommate-production.up.railway.app/signup',
  },
  {
    id: 'crypto-tracker',
    title: 'Crypto Price Tracker',
    description:
      'A real-time cryptocurrency tracker featuring live prices, candlestick charts, and smart caching that minimizes API calls while keeping data fresh. Supports Bitcoin, Ethereum, and Solana.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'CoinGecko API'],
    github: 'https://github.com/ashtonabraham/crypto-tracker',
    link: 'https://crypto-tracker-wheat-nu.vercel.app/',
  },
  {
    id: 'daily-focus',
    title: 'Daily Focus',
    description:
      'A minimal productivity app to help you get work done. Pick up to 3 tasks, focus with a timer (15/25/45 min), and wrap up your day to build a streak.',
    tags: ['JavaScript', 'CSS', 'Vite'],
    github: 'https://github.com/ashtonabraham/productivity-app',
    link: 'https://productivity-app-pied.vercel.app/',
  },
];

export default function Projects() {
  return (
    <>
      <Head>
        <title>Projects | Ashton Abraham</title>
        <meta
          name="description"
          content="View my portfolio of projects including web applications, machine learning experiments, and developer tools."
        />
      </Head>

      <section className={styles.hero}>
        <div className={styles.container}>
          <h1 className={styles.title}>Projects</h1>
          <p className={styles.subtitle}>
            A collection of things I&apos;ve built. From web apps to CLI tools,
            each project represents a learning journey.
          </p>
        </div>
      </section>

      <section className={styles.projects}>
        <div className={styles.container}>
          <div className={styles.grid}>
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className={styles.container}>
          <p className={styles.ctaText}>
            Want to see more? Check out my GitHub for all my repositories.
          </p>
          <a
            href="https://github.com/ashtonabraham"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ctaButton}
          >
            View GitHub Profile
          </a>
        </div>
      </section>
    </>
  );
}

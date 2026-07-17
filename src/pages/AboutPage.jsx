import { Link } from 'react-router-dom';
import { LogoMarquee } from '../components/ui/LogoMarquee';
import { aboutContent, processSteps, skillTools, timeline } from '../data/about';
import { site } from '../data/site';
import { useReveal } from '../hooks/useReveal';
import styles from './About.module.css';

export function AboutPage() {
  const ref = useReveal();

  return (
    <div ref={ref}>
      <header className="page-hero">
        <p className="section-label reveal left">About</p>
        <h1 className="page-hero-title reveal up">The full story</h1>
        <p className="page-hero-desc reveal up delay-1">{aboutContent.heroDesc}</p>
      </header>

      <section className={`section ${styles.bio}`}>
        <div className={styles.bioGrid}>
          <div>
            <p className="section-label reveal left">Background</p>
            <h2 className="section-title reveal up delay-1" style={{ marginBottom: 40 }}>
              Artist <span className="dim">& visualizer</span>
            </h2>
            {aboutContent.paragraphs.map((p, i) => (
              <p key={i} className={`reveal up delay-${Math.min(i + 2, 6)} ${styles.para}`}>
                {p}
              </p>
            ))}
            <div className={`reveal up delay-6 ${styles.avail}`}>
              <span className={styles.dot} />
              {site.availability}
            </div>
          </div>

          <aside className={`reveal right delay-2 ${styles.profile}`}>
            <div className={styles.avatar}>{aboutContent.profile.initials}</div>
            <p className={styles.name}>{site.name.toUpperCase()}</p>
            <p className={styles.role}>{site.role}</p>
            <ul className={styles.meta}>
              <li>{site.location}</li>
              <li>{aboutContent.profile.experience}</li>
              <li>{site.email}</li>
              <li>{aboutContent.profile.languages}</li>
            </ul>
            <Link to="/contact" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              Hire Me
            </Link>
          </aside>
        </div>
      </section>

      <section className={`section ${styles.skills}`}>
        <p className="section-label reveal left">Expertise</p>
        <h2 className="section-title reveal up delay-1">
          Skills & <span className="dim">tools</span>
        </h2>
        <div className="reveal up delay-2">
          <LogoMarquee tools={skillTools} />
        </div>
      </section>

      <section className="section">
        <p className="section-label reveal left">Process</p>
        <h2 className="section-title reveal up delay-1" style={{ marginBottom: 40 }}>
          Brief to final frame
        </h2>
        <div className={styles.process}>
          {processSteps.map((step, i) => (
            <article key={step.step} className={`reveal up delay-${i + 1} ${styles.step}`}>
              <span>{step.step}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={`section ${styles.timelineSec}`}>
        <p className="section-label reveal left">Timeline</p>
        <h2 className="section-title reveal up delay-1" style={{ marginBottom: 40 }}>
          Experience
        </h2>
        <div className={styles.timeline}>
          {timeline.map((item, i) => (
            <div key={item.year} className={`reveal up delay-${i + 1} ${styles.tlItem}`}>
              <span>{item.year}</span>
              <strong>{item.title}</strong>
              <em>{item.place}</em>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

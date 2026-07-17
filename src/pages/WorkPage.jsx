import { Link } from 'react-router-dom';
import { workCategories } from '../data/projects';
import { useReveal } from '../hooks/useReveal';
import styles from './Work.module.css';
export function WorkPage() {
    const ref = useReveal();
    return (<div ref={ref}>
      <header className="page-hero">
        <p className="section-label reveal left">Portfolio</p>
        <h1 className="page-hero-title reveal up">Selected Work</h1>
        <p className="page-hero-desc reveal up delay-1">
          Environments, panoramas, 3D models, visualization and design — crafted for games, studios and spatial storytelling.
        </p>
      </header>

      <section className={styles.grid}>
        {workCategories.map((cat, i) => (<Link key={cat.code} to={cat.to} className={`reveal up delay-${i + 1} ${styles.card}`}>
            <p className="section-label">{cat.code}</p>
            <h2>
              {cat.title}
              <br />
              <span>{cat.accent}</span>
            </h2>
            <p>{cat.description}</p>
            <div className={styles.tags}>
              {cat.tags.map((tag) => (<span key={tag} className="tag">
                  {tag}
                </span>))}
            </div>
            <span className={styles.arrow}>↗</span>
          </Link>))}
      </section>

      <section className={styles.cta}>
        <h2 className="section-title reveal up">
          Like what you <span className="dim">see?</span>
        </h2>
        <p className="section-sub reveal up delay-1" style={{ margin: '16px auto 32px', textAlign: 'center' }}>
          Let’s discuss how I can bring your project to life.
        </p>
        <div className={`reveal up delay-2 ${styles.ctaRow}`}>
          <Link to="/contact" className="btn-primary">
            Start a Project
          </Link>
          <Link to="/about" className="btn-ghost">
            Learn About Me
          </Link>
        </div>
      </section>
    </div>);
}

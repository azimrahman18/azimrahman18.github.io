import { Link } from 'react-router-dom';
import { CraftPanel } from '../components/home/CraftPanel';
import { Loader } from '../components/layout/Loader';
import { ProjectCardView } from '../components/work/ProjectCard';
import { Marquee } from '../components/ui/Marquee';
import { featuredProjects } from '../data/projects';
import { capabilities, craftPanels, marqueeItems, site, stats } from '../data/site';
import { useReveal } from '../hooks/useReveal';
import styles from './Home.module.css';
export function HomePage() {
    const ref = useReveal();
    return (<div ref={ref}>
      <Loader />

      {craftPanels.map((panel) => (<CraftPanel key={panel.code} {...panel}/>))}

      <Marquee items={marqueeItems}/>

      <section className={`section ${styles.works}`}>
        <div className={`reveal up ${styles.worksHead}`}>
          <div>
            <p className="section-label">01 / Selected Works</p>
            <h2 className="section-title">Stories in motion.</h2>
          </div>
          <Link to="/work" className="btn-ghost">
            View All →
          </Link>
        </div>
        <div className={styles.grid}>
          {featuredProjects.map((project, i) => (<div key={project.title} className={`reveal up delay-${Math.min(i + 1, 5)}`}>
              <ProjectCardView project={project}/>
            </div>))}
        </div>
      </section>

      <section className={`section ${styles.caps}`}>
        <p className="section-label reveal left">02 / Capabilities</p>
        <h2 className="section-title reveal up">Three pillars. One creative vision.</h2>
        <p className="section-sub reveal up delay-1">
          Craft and technology across Unreal Engine, modelling and real-time visualization.
        </p>
        <div className={styles.capGrid}>
          {capabilities.map((cap, i) => (<article key={cap.code} className={`reveal up delay-${i + 1} ${styles.cap}`}>
              <p className={styles.capCode}>/ {cap.code}</p>
              <h3>{cap.title}</h3>
              <p>{cap.description}</p>
              <div className={styles.capSkills}>
                {cap.skills.map((s) => (<span key={s} className="tag">
                    {s}
                  </span>))}
              </div>
            </article>))}
        </div>
      </section>

      <section className={styles.quote}>
        <p className="reveal up">Craft. Inspire. Create.</p>
        <blockquote className="reveal up delay-1">
          “I don’t just make scenes render. I craft worlds that leave a mark.”
        </blockquote>
        <cite className="reveal up delay-2">— {site.name}</cite>
      </section>

      <section className={`section ${styles.stats}`}>
        <div className={styles.statGrid}>
          {stats.map((stat, i) => (<div key={stat.label} className={`reveal up delay-${i + 1} ${styles.stat}`}>
              <strong>
                <span data-count={stat.value} data-suffix={stat.suffix}>
                  0{stat.suffix}
                </span>
              </strong>
              <span>{stat.label}</span>
            </div>))}
        </div>
      </section>

      <section className={styles.cta}>
        <h2 className="reveal up">
          Let’s make
          <br />
          something
          <br />
          cinematic.
        </h2>
        <p className="reveal up delay-1">{site.tagline}</p>
        <div className={`reveal up delay-2 ${styles.ctaRow}`}>
          <Link to="/contact" className="btn-primary">
            Start a Project
          </Link>
          <Link to="/about" className="btn-ghost">
            About Me
          </Link>
        </div>
      </section>
    </div>);
}

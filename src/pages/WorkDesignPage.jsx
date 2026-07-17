import { WorkSubnav } from '../components/layout/WorkSubnav';
import { ProjectCardView } from '../components/work/ProjectCard';
import { designProjects } from '../data/projects';
import { useReveal } from '../hooks/useReveal';
import styles from './WorkDetail.module.css';
export function WorkDesignPage() {
    const ref = useReveal();
    return (<div ref={ref}>
      <WorkSubnav />
      <header className="page-hero">
        <p className="section-label reveal left">05 / Design</p>
        <h1 className="page-hero-title reveal up">
          Graphic Design
          <br />
          & Concept Art
        </h1>
        <p className="page-hero-desc reveal up delay-1">
          Branding, concept art, storyboarding and UI direction for games and studios.
        </p>
      </header>

      <section className="section">
        <div className={styles.projectGrid}>
          {designProjects.map((project, i) => (<div key={project.title} className={`reveal up delay-${(i % 4) + 1}`}>
              <ProjectCardView project={project}/>
            </div>))}
        </div>
      </section>
    </div>);
}

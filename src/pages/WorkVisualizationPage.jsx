import { WorkSubnav } from '../components/layout/WorkSubnav';
import { ProjectCardView } from '../components/work/ProjectCard';
import { visualizationProjects } from '../data/projects';
import { useReveal } from '../hooks/useReveal';
import styles from './WorkDetail.module.css';
export function WorkVisualizationPage() {
    const ref = useReveal();
    return (<div ref={ref}>
      <WorkSubnav />
      <header className="page-hero">
        <p className="section-label reveal left">04 / Visualization</p>
        <h1 className="page-hero-title reveal up">
          3D Visualization
          <br />
          & Rendering
        </h1>
        <p className="page-hero-desc reveal up delay-1">
          Architectural interiors, product renders and exterior visualizations with photorealistic lighting.
        </p>
      </header>

      <section className="section">
        <div className={styles.projectGrid}>
          {visualizationProjects.map((project, i) => (<div key={project.title} className={`reveal up delay-${(i % 4) + 1}`}>
              <ProjectCardView project={project}/>
            </div>))}
        </div>
      </section>
    </div>);
}

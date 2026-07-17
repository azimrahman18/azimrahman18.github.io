import { Link } from 'react-router-dom';
import styles from './ProjectCard.module.css';
export function ProjectCardView({ project, className = '' }) {
    const inner = (<article className={`card ${styles.card} ${className}`}>
      <div className={styles.img}>
        {project.image ? (<div className={styles.imgInner} style={{ backgroundImage: `url(${project.image})` }}/>) : (<div className={`${styles.imgInner} ${project.gradient} img-placeholder`}/>)}
        <div className={styles.overlay}>
          <span>View Project →</span>
        </div>
        <span className={styles.badge}>{project.badge}</span>
      </div>
      <div className={styles.body}>
        <p className={styles.cat}>
          {project.category}
          {project.year ? ` · ${project.year}` : ''}
        </p>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.desc}>{project.description}</p>
        <div className={styles.tags}>
          {project.tags.map((tag) => (<span key={tag} className="tag">
              {tag}
            </span>))}
        </div>
      </div>
    </article>);
    if (project.to) {
        return (<Link to={project.to} className={styles.link}>
        {inner}
      </Link>);
    }
    return inner;
}

import { Link } from 'react-router-dom';
import styles from './CraftPanel.module.css';
export function CraftPanel({ code, title, subtitle, description, tag, to, image }) {
    return (<section className={styles.panel} style={{ backgroundImage: `url(${image})` }}>
      <div className={styles.veil}/>
      <div className={styles.content}>
        <p className={styles.code}>{code}</p>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.subtitle}>{subtitle}</p>
        <p className={styles.desc}>{description}</p>
        <div className={styles.row}>
          <Link to={to} className="btn-ghost">
            View Work →
          </Link>
          <span className={styles.tag}>{tag}</span>
        </div>
      </div>
    </section>);
}

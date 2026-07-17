import { Link } from 'react-router-dom';
import { site } from '../../data/site';
import styles from './Footer.module.css';
export function Footer() {
    return (<footer className={styles.footer}>
      <div className={styles.logo}>
        {site.shortName}
        <span>.</span>
      </div>
      <p className={styles.copy}>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
      <div className={styles.links}>
        <Link to="/work">Work</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </footer>);
}

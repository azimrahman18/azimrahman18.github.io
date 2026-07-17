import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { navLinks, site } from '../../data/site';
import styles from './Nav.module.css';
export function Nav() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const location = useLocation();
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 60);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);
    useEffect(() => {
        setOpen(false);
        document.body.classList.remove('menu-open');
    }, [location.pathname]);
    useEffect(() => {
        document.body.classList.toggle('menu-open', open);
    }, [open]);
    const isWork = location.pathname.startsWith('/work');
    return (<>
      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
        <Link to="/" className={styles.logo}>
          {site.shortName}
          <span>.</span>
        </Link>

        <ul className={styles.links}>
          {navLinks.map((link) => (<li key={link.to}>
              <NavLink to={link.to} className={({ isActive }) => isActive || (link.to === '/work' && isWork) ? styles.active : undefined} end={link.to === '/'}>
                {link.label}
              </NavLink>
            </li>))}
        </ul>

        <button className={`${styles.hamburger} ${open ? styles.open : ''}`} aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <span />
          <span />
          <span />
        </button>
      </nav>

      <div className={`${styles.mobile} ${open ? styles.mobileOpen : ''}`}>
        {navLinks.map((link) => (<NavLink key={link.to} to={link.to} className={({ isActive }) => isActive || (link.to === '/work' && isWork) ? styles.active : undefined} end={link.to === '/'} onClick={() => setOpen(false)}>
            {link.label}
          </NavLink>))}
      </div>
    </>);
}

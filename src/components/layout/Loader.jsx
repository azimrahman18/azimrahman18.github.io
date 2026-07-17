import { useEffect, useRef, useState } from 'react';
import { site } from '../../data/site';
import styles from './Loader.module.css';

export function Loader() {
  const [done, setDone] = useState(false);
  const [hide, setHide] = useState(false);
  const barRef = useRef(null);
  const countRef = useRef(null);

  useEffect(() => {
    const start = performance.now();
    const duration = 1800;
    let raf = 0;
    let lastShown = -1;

    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    const tick = (now) => {
      const raw = Math.min(1, (now - start) / duration);
      const eased = easeOutCubic(raw);
      const pct = Math.round(eased * 100);

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${eased})`;
      }

      // Update the number only when it changes (avoids layout thrash)
      if (countRef.current && pct !== lastShown) {
        lastShown = pct;
        countRef.current.textContent = `${pct}%`;
      }

      if (raw < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDone(true);
        setTimeout(() => setHide(true), 450);
      }
    };

    document.body.style.overflow = 'hidden';
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    if (hide) document.body.style.overflow = '';
  }, [hide]);

  if (hide) return null;

  return (
    <div className={`${styles.loader} ${done ? styles.fade : ''}`}>
      <div className={styles.logo}>
        {site.shortName}
        <span>.</span>
      </div>
      <div className={styles.barWrap}>
        <div ref={barRef} className={styles.bar} />
      </div>
      <div ref={countRef} className={styles.count}>
        0%
      </div>
    </div>
  );
}

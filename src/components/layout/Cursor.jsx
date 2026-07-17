import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import styles from './Cursor.module.css';

export function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let x = 0;
    let y = 0;
    let rx = 0;
    let ry = 0;
    let raf = 0;

    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      dot.style.transform = `translate(${x}px, ${y}px)`;
    };

    const onOver = (e) => {
      const t = e.target;
      if (t?.closest?.('a, button, .card, .pano-thumb, .pano-folder, input, textarea, select')) {
        ring.classList.add(styles.hover);
      }
    };

    const onOut = (e) => {
      const t = e.target;
      if (t?.closest?.('a, button, .card, .pano-thumb, .pano-folder, input, textarea, select')) {
        ring.classList.remove(styles.hover);
      }
    };

    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
    };
  }, []);

  return createPortal(
    <>
      <div ref={dotRef} className={styles.dot} />
      <div ref={ringRef} className={styles.ring} />
    </>,
    document.body,
  );
}

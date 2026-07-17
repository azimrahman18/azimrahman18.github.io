import { useState } from 'react';
import { createPortal } from 'react-dom';
import styles from './Lightbox.module.css';

export function Lightbox({ src, title, onClose }) {
  return createPortal(
    <div className={styles.overlay} onClick={onClose} role="dialog" aria-modal="true">
      <button className={styles.close} onClick={onClose} aria-label="Close">
        ×
      </button>
      <img src={src} alt={title} onClick={(e) => e.stopPropagation()} />
      <p>{title}</p>
    </div>,
    document.body,
  );
}

export function useLightbox() {
  const [item, setItem] = useState(null);
  return {
    item,
    open: (src, title) => setItem({ src, title }),
    close: () => setItem(null),
  };
}

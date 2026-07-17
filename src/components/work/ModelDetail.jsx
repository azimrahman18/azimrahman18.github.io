import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ObjectViewer } from './ObjectViewer';
import styles from './ModelDetail.module.css';

const treatmentClass = {
  wireframe: styles.wireframe,
  clay: styles.clay,
  uv: styles.uv,
  textured: styles.textured,
  idmap: styles.idmap,
  beauty: styles.beauty,
};

export function ModelDetail({ model, onClose }) {
  const stages = [
    {
      type: 'viewer',
      label: '3D Model',
      path: model.cover,
      modelSrc: model.modelSrc,
    },
    ...model.details.map((d) => ({ ...d, type: 'still' })),
  ];

  const [active, setActive] = useState(0);
  const stage = stages[active];
  const isViewer = stage.type === 'viewer';

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setActive((i) => (i + 1) % stages.length);
      if (e.key === 'ArrowLeft') setActive((i) => (i - 1 + stages.length) % stages.length);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [stages.length, onClose]);

  return createPortal(
    <div className={styles.overlay} onClick={onClose} role="dialog" aria-modal="true" aria-label={model.title}>
      <div className={styles.panel} onClick={(e) => e.stopPropagation()}>
        <button className={styles.close} onClick={onClose} aria-label="Close">
          ×
        </button>

        <header className={styles.head}>
          <div className={styles.headText}>
            <p className={styles.eyebrow}>{model.subtitle}</p>
            <h2 className={styles.title}>{model.title}</h2>
          </div>
          <p className={styles.desc}>{model.description}</p>
          <div className={styles.meta}>
            <p className={styles.tools}>{model.tools}</p>
            <div className={styles.tags}>
              {model.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </header>

        <div className={styles.body}>
          <div className={styles.preview}>
            {isViewer ? (
              <ObjectViewer src={stage.modelSrc} autoRotate fill />
            ) : (
              <div className={`${styles.previewFrame} ${treatmentClass[stage.treatment] || ''}`}>
                <img src={stage.path} alt={`${model.title} — ${stage.label}`} />
              </div>
            )}
            <p className={styles.previewLabel}>{stage.label}</p>
          </div>

          <aside className={styles.stages}>
            <p className={styles.stagesLabel}>Modelling details</p>
            <div className={styles.stageList}>
              {stages.map((item, i) => (
                <button
                  key={`${item.label}-${i}`}
                  type="button"
                  className={`${styles.stage} ${i === active ? styles.stageActive : ''}`}
                  onClick={() => setActive(i)}
                >
                  <div
                    className={`${styles.stageImg} ${
                      item.type === 'viewer' ? styles.stageViewer : treatmentClass[item.treatment] || ''
                    }`}
                  >
                    <img src={item.path || model.cover} alt="" />
                    {item.type === 'viewer' && <span className={styles.playBadge}>3D</span>}
                  </div>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </div>,
    document.body,
  );
}

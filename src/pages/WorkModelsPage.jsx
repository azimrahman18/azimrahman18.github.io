import { useState } from 'react';
import { WorkSubnav } from '../components/layout/WorkSubnav';
import { ModelDetail } from '../components/work/ModelDetail';
import { models } from '../data/models';
import { useReveal } from '../hooks/useReveal';
import styles from './WorkDetail.module.css';

export function WorkModelsPage() {
  const ref = useReveal();
  const [active, setActive] = useState(null);

  return (
    <div ref={ref}>
      <WorkSubnav />
      <header className="page-hero">
        <p className="section-label reveal left">03 / 3D Models</p>
        <h1 className="page-hero-title reveal up">
          Hard Surface
          <br />
          &amp; Assets
        </h1>
        <p className="page-hero-desc reveal up delay-1">
          Game-ready and viz models — from wireframe and clay through textured beauty passes.
        </p>
      </header>

      <section className={`section ${styles.stills}`}>
        <p className="section-label reveal left">Models</p>
        <h2 className="section-title reveal up">3D model frames</h2>
        <div className={styles.masonry}>
          {models.map((model, i) => (
            <button
              key={model.id}
              type="button"
              className={`reveal up delay-${(i % 4) + 1} ${styles.still}`}
              onClick={() => setActive(model)}
            >
              <img src={model.cover} alt={model.title} />
              <div>
                <strong>{model.title}</strong>
                <span>{model.subtitle}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {active && <ModelDetail model={active} onClose={() => setActive(null)} />}
    </div>
  );
}

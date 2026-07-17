import { WorkSubnav } from '../components/layout/WorkSubnav';
import { Lightbox, useLightbox } from '../components/work/Lightbox';
import { VideoCarousel } from '../components/work/VideoCarousel';
import { environmentImages, environmentVideos } from '../data/environments';
import { useReveal } from '../hooks/useReveal';
import styles from './WorkDetail.module.css';
export function WorkEnvironmentsPage() {
    const ref = useReveal();
    const lightbox = useLightbox();
    return (<div ref={ref}>
      <WorkSubnav />
      <header className="page-hero">
        <p className="section-label reveal left">01 / Environments</p>
        <h1 className="page-hero-title reveal up">
          Unreal Engine
          <br />
          & Modelling
        </h1>
        <p className="page-hero-desc reveal up delay-1">
          Real-time UE5 environments, hard-surface modelling and PBR texturing workflows.
        </p>
      </header>

      <section className="section">
        <VideoCarousel videos={environmentVideos}/>
      </section>

      <section className={`section ${styles.stills}`}>
        <p className="section-label reveal left">Stills</p>
        <h2 className="section-title reveal up">Environment frames</h2>
        <div className={styles.masonry}>
          {environmentImages.map((img, i) => (<button key={`${img.path}-${i}`} className={`reveal up delay-${(i % 4) + 1} ${styles.still}`} onClick={() => lightbox.open(img.path, img.title)}>
              <img src={img.path} alt={img.title}/>
              <div>
                <strong>{img.title}</strong>
                <span>{img.subtitle}</span>
              </div>
            </button>))}
        </div>
      </section>

      {lightbox.item && (<Lightbox src={lightbox.item.src} title={lightbox.item.title} onClose={lightbox.close}/>)}
    </div>);
}

import { useEffect, useRef, useState } from 'react';
import { WorkSubnav } from '../components/layout/WorkSubnav';
import { PanoramaViewer } from '../components/panorama/PanoramaViewer';
import { panoramaFolders } from '../data/panoramas';
import { useReveal } from '../hooks/useReveal';
import styles from './WorkDetail.module.css';
export function WorkPanoramaPage() {
    const ref = useReveal();
    const viewerRef = useRef(null);
    const [folderIndex, setFolderIndex] = useState(0);
    const [itemIndex, setItemIndex] = useState(0);
    const [autoRotate, setAutoRotate] = useState(true);
    const folder = panoramaFolders[folderIndex];
    const current = folder.items[itemIndex];
    useEffect(() => {
        if (current)
            viewerRef.current?.loadPanorama(current.path);
    }, [current]);
    useEffect(() => {
        viewerRef.current?.setAutoRotate(autoRotate);
    }, [autoRotate]);
    return (<div ref={ref}>
      <WorkSubnav />
      <header className="page-hero">
        <p className="section-label reveal left">02 / Panorama</p>
        <h1 className="page-hero-title reveal up">
          360° Panorama
          <br />
          Viewer
        </h1>
        <p className="page-hero-desc reveal up delay-1">
          Interactive equirectangular panoramas. Drag to look around, scroll to zoom, switch between spaces.
        </p>
      </header>

      <section className="section">
        <div className={styles.folders}>
          {panoramaFolders.map((f, i) => (<button key={`${f.name}-${i}`} className={`pano-folder ${styles.folder} ${i === folderIndex ? styles.folderActive : ''}`} onClick={() => {
                setFolderIndex(i);
                setItemIndex(0);
            }}>
              <div className={styles.stack}>
                {f.items.slice(0, 3).map((item, j) => (<div key={`${item.path}-${j}`} className={styles.stackCard} style={{ backgroundImage: `url(${item.path})` }}/>))}
              </div>
              <p className={styles.folderName}>{f.name}</p>
              <span className={styles.folderCount}>
                {f.items.length} {f.items.length === 1 ? 'VIEW' : 'VIEWS'}
              </span>
            </button>))}
        </div>

        <div className={styles.controls}>
          <button onClick={() => viewerRef.current?.zoomBy(-8)}>Zoom +</button>
          <button onClick={() => viewerRef.current?.zoomBy(8)}>Zoom −</button>
          <button className={autoRotate ? styles.active : undefined} onClick={() => setAutoRotate((v) => !v)}>
            Auto Rotate
          </button>
        </div>

        <div className={styles.panoLayout}>
          <PanoramaViewer ref={viewerRef} src={current?.path} autoRotate={autoRotate}/>
          <div className={`${styles.thumbs} panorama-thumbs`}>
            {folder.items.map((item, i) => (<button key={`${item.path}-${i}`} className={`pano-thumb ${styles.thumb} ${i === itemIndex ? styles.thumbActive : ''}`} onClick={() => setItemIndex(i)}>
                <div className={styles.thumbImg} style={{ backgroundImage: `url(${item.path})` }}/>
                <span className={styles.thumbLabel}>{item.name}</span>
              </button>))}
          </div>
        </div>
      </section>
    </div>);
}

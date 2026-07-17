import { useState } from 'react';
import styles from './VideoCarousel.module.css';
export function VideoCarousel({ videos }) {
    const [index, setIndex] = useState(0);
    const [playing, setPlaying] = useState(false);
    const current = videos[index];
    const go = (next) => {
        setIndex((next + videos.length) % videos.length);
        setPlaying(false);
    };
    return (<div className={styles.wrap}>
      <div className={styles.main}>
        <div className={styles.player}>
          {playing ? (<iframe title={current.title} src={`https://www.youtube.com/embed/${current.ytId}?autoplay=1`} allow="autoplay; encrypted-media" allowFullScreen/>) : (<button className={styles.thumbBtn} onClick={() => setPlaying(true)}>
              <img src={`https://img.youtube.com/vi/${current.ytId}/hqdefault.jpg`} alt={current.title}/>
              <span className={styles.play}>▶</span>
            </button>)}
        </div>
        <div className={styles.meta}>
          <div className={styles.nav}>
            <button onClick={() => go(index - 1)} aria-label="Previous">
              ←
            </button>
            <span>
              {index + 1} / {videos.length}
            </span>
            <button onClick={() => go(index + 1)} aria-label="Next">
              →
            </button>
          </div>
          <h3>{current.title}</h3>
          <p>{current.desc}</p>
          <p className={styles.tools}>{current.tools}</p>
          <div className={styles.tags}>
            {current.tags.map((t) => (<span key={t} className="tag">
                {t}
              </span>))}
          </div>
        </div>
      </div>

      <div className={styles.more}>
        <p className="section-label">More Videos</p>
        <div className={styles.list} role="list">
          {videos.map((video, i) => (
            <button
              key={`${video.ytId}-${i}`}
              type="button"
              role="listitem"
              className={`${styles.card} ${i === index ? styles.active : ''}`}
              onClick={() => {
                setIndex(i);
                setPlaying(false);
              }}
            >
              <div className={styles.cardMedia}>
                <img
                  src={`https://img.youtube.com/vi/${video.ytId}/hqdefault.jpg`}
                  alt=""
                />
                <span className={styles.cardPlay}>▶</span>
              </div>
              <div className={styles.cardBody}>
                <strong>{video.title}</strong>
                <span>{video.tags.slice(0, 2).join(' · ') || 'Video'}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>);
}

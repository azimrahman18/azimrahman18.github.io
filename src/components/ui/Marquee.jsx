import styles from './Marquee.module.css';
export function Marquee({ items }) {
    const doubled = [...items, ...items];
    return (<div className={styles.wrap}>
      <div className={styles.track}>
        {doubled.map((item, i) => (<span key={`${item}-${i}`} className={styles.item}>
            {item}
            <span className={styles.sep}>✦</span>
          </span>))}
      </div>
    </div>);
}

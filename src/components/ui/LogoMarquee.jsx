import styles from './LogoMarquee.module.css';

/**
 * Infinite horizontal logo strip using local SVGs in /images/tools.
 */
export function LogoMarquee({ tools, duration = 40 }) {
  const doubled = [...tools, ...tools];

  return (
    <div className={styles.wrap} aria-label="Tools and software">
      <div className={styles.fadeLeft} />
      <div className={styles.fadeRight} />
      <div className={styles.track} style={{ animationDuration: `${duration}s` }}>
        {doubled.map((tool, i) => (
          <div key={`${tool.name}-${i}`} className={styles.item} title={tool.name}>
            <img
              className={styles.logo}
              src={`/images/tools/${tool.file}`}
              alt=""
              width={36}
              height={36}
              loading="eager"
              decoding="async"
            />
            <span>{tool.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

import styles from './dashboard-page.module.css';

/** An endless CSS animation: the demo's example of motion a screenshot tool must freeze. */
export function SyncProgress() {
  return (
    <div
      role="progressbar"
      aria-label="Nightly sync in progress"
      aria-busy="true"
      className={styles['progress']}
    >
      <div className={styles['bar']} />
    </div>
  );
}

import type { Goal } from '../goals';
import styles from './GoalHeader.module.scss';

export const GoalHeader = ({ goal }: { goal: Goal }) => (
  <header className={styles.header}>
    <img src={goal.iconUrl} alt="" width={64} height={48} />
    <div>
      <h2 className={styles.title}>{goal.title}</h2>
      <p className={styles.subtitle}>Saving goal</p>
    </div>
  </header>
);

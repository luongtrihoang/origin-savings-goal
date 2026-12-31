import { formatCents } from '@/shared/lib/money';
import { formatMonth } from '@/shared/lib/month';
import type { SavingsPlan } from '../domain/savingsPlan';
import styles from './SavingsSummary.module.scss';

export const SavingsSummary = ({ plan }: { plan: SavingsPlan }) => (
  <div className={styles.summary}>
    <output className={styles.monthly}>
      Monthly amount <span className={styles.amount}>{formatCents(plan.monthlyCents)}</span>
    </output>
    <p className={styles.sentence}>
      You’re planning{' '}
      <strong>
        {plan.deposits} monthly {plan.deposits === 1 ? 'deposit' : 'deposits'}
      </strong>{' '}
      to reach your <strong>{formatCents(plan.totalCents)}</strong> goal by{' '}
      <strong>{formatMonth(plan.reachDate)}.</strong>
    </p>
  </div>
);

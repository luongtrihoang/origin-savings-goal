import { formatCents } from '@/shared/lib/money';
import { formatMonth } from '@/shared/lib/month';
import type { SavingsPlan } from '../domain/savingsPlan';
import styles from './SavingsSummary.module.scss';

export const SavingsSummary = ({ plan }: { plan: SavingsPlan }) => (
  <div className={styles.summary}>
    <p className={styles.monthly}>
      Monthly amount <output className={styles.amount}>{formatCents(plan.monthlyCents)}</output>
    </p>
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

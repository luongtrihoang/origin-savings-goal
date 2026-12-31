import { formatCents } from '@/shared/lib/money';
import { formatMonth } from '@/shared/lib/month';
import { Button } from '@/shared/ui/Button';
import { Modal } from '@/shared/ui/Modal';
import type { SavingsPlan } from '../domain/savingsPlan';
import styles from './ConfirmationModal.module.scss';

type ConfirmationModalProps = {
  open: boolean;
  goalTitle: string;
  plan: SavingsPlan;
  onClose: () => void;
};

export const ConfirmationModal = ({ open, goalTitle, plan, onClose }: ConfirmationModalProps) => {
  const rows = [
    ['Goal', goalTitle],
    ['Total amount', formatCents(plan.totalCents)],
    ['Reach goal by', formatMonth(plan.reachDate)],
    ['Monthly deposits', String(plan.deposits)],
    ['Monthly amount', formatCents(plan.monthlyCents)],
  ] as const;

  return (
    <Modal open={open} title="Your saving goal is set" onClose={onClose}>
      <dl className={styles.rows}>
        {rows.map(([label, value]) => (
          <div key={label} className={styles.row}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <Button onClick={onClose}>Done</Button>
    </Modal>
  );
};

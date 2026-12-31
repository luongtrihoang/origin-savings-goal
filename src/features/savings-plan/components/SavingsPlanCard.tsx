import { type FormEvent, useState } from 'react';
import { Button } from '@/shared/ui/Button';
import { Field } from '@/shared/ui/Field';
import { MoneyInput } from '@/shared/ui/MoneyInput';
import { MonthStepper } from '@/shared/ui/MonthStepper';
import type { Goal } from '../goals';
import { useSavingsPlan } from '../useSavingsPlan';
import { ConfirmationModal } from './ConfirmationModal';
import { GoalHeader } from './GoalHeader';
import styles from './SavingsPlanCard.module.scss';
import { SavingsSummary } from './SavingsSummary';

type SavingsPlanCardProps = {
  goal: Goal;
  /** Passed in, so that nothing below reads the clock. */
  currentMonth: Date;
};

export const SavingsPlanCard = ({ goal, currentMonth }: SavingsPlanCardProps) => {
  const { amount, setAmount, reachDate, setReachDate, minReachDate, plan } =
    useSavingsPlan(currentMonth);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setIsConfirmed(true);
  };

  return (
    <section className={styles.card} aria-label={goal.title}>
      <GoalHeader goal={goal} />
      <form onSubmit={handleSubmit}>
        <div className={styles.fields}>
          <Field label="Total amount" labelId="amount-label" controlId="amount">
            <MoneyInput id="amount" name="amount" value={amount} onChange={setAmount} />
          </Field>
          <Field label="Reach goal by" labelId="reach-date-label">
            <MonthStepper
              name="reachDate"
              value={reachDate}
              min={minReachDate}
              onChange={setReachDate}
              aria-labelledby="reach-date-label"
            />
          </Field>
        </div>
        <SavingsSummary plan={plan} />
        <Button type="submit" disabled={plan.totalCents === 0}>
          Confirm
        </Button>
      </form>
      <ConfirmationModal
        open={isConfirmed}
        goalTitle={goal.title}
        plan={plan}
        onClose={() => setIsConfirmed(false)}
      />
    </section>
  );
};

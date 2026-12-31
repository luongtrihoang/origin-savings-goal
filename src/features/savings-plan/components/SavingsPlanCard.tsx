import { type FormEvent, useId, useState } from 'react';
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
  const id = useId();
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
          <Field label="Total amount" labelId={`${id}-amount-label`} controlId={`${id}-amount`}>
            <MoneyInput id={`${id}-amount`} name="amount" value={amount} onChange={setAmount} />
          </Field>
          <Field label="Reach goal by" labelId={`${id}-reach-date-label`}>
            <MonthStepper
              name="reachDate"
              value={reachDate}
              min={minReachDate}
              onChange={setReachDate}
              aria-labelledby={`${id}-reach-date-label`}
            />
          </Field>
        </div>
        <SavingsSummary plan={plan} />
        <div className={styles.submit}>
          <Button type="submit" disabled={plan.monthlyCents === 0}>
            Confirm
          </Button>
        </div>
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

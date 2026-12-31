import { toCents } from '@/shared/lib/money';
import { monthsBetween, shiftMonth } from '@/shared/lib/month';

export type SavingsPlan = {
  totalCents: number;
  monthlyCents: number;
  deposits: number;
  reachDate: Date;
};

type SavingsPlanInput = {
  amount: string;
  reachDate: Date;
  currentMonth: Date;
};

export const earliestReachDate = (currentMonth: Date): Date => shiftMonth(currentMonth, 1);

/** Next month is one deposit: the current month never counts. */
export const createSavingsPlan = ({
  amount,
  reachDate,
  currentMonth,
}: SavingsPlanInput): SavingsPlan => {
  const deposits = monthsBetween(currentMonth, reachDate);
  if (deposits < 1) throw new RangeError('reachDate must be after the current month');

  const totalCents = toCents(amount);
  return { totalCents, monthlyCents: Math.round(totalCents / deposits), deposits, reachDate };
};

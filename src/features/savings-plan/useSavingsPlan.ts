import { useState } from 'react';
import { toCents } from '@/shared/lib/money';
import { shiftMonth } from '@/shared/lib/month';
import { createSavingsPlan, earliestReachDate } from './domain/savingsPlan';

// The values the mockup opens with.
const INITIAL_AMOUNT = '25000';
const INITIAL_DEPOSITS = 48;

export const useSavingsPlan = (currentMonth: Date) => {
  const [amount, setAmount] = useState(INITIAL_AMOUNT);
  const [reachDate, setReachDate] = useState(() => shiftMonth(currentMonth, INITIAL_DEPOSITS));

  return {
    amount,
    setAmount,
    reachDate,
    setReachDate,
    minReachDate: earliestReachDate(currentMonth),
    plan: createSavingsPlan({ totalCents: toCents(amount), reachDate, currentMonth }),
  };
};

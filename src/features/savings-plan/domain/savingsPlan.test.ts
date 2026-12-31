import { describe, expect, it } from 'vitest';
import { createSavingsPlan, earliestReachDate } from './savingsPlan';

const currentMonth = new Date(2026, 11, 31);

const planFor = (amount: string, year: number, monthIndex: number) =>
  createSavingsPlan({ amount, reachDate: new Date(year, monthIndex, 1), currentMonth });

describe('createSavingsPlan', () => {
  it('[R7] divides the total by the number of months, as in the mockup', () => {
    expect(planFor('25000', 2030, 11)).toMatchObject({ deposits: 48, monthlyCents: 52_083 });
  });

  it('[R7] counts next month as one deposit', () => {
    expect(planFor('3500.45', 2027, 0)).toMatchObject({ deposits: 1, monthlyCents: 350_045 });
  });

  it('is worth 0 while the amount is empty', () => {
    expect(planFor('', 2027, 0).monthlyCents).toBe(0);
  });

  it('[R4] rejects a month that is not in the future', () => {
    expect(() => planFor('25000', 2026, 11)).toThrow(RangeError);
  });
});

describe('earliestReachDate', () => {
  it('[R4] is the month after the current one', () => {
    expect(earliestReachDate(currentMonth)).toEqual(new Date(2027, 0, 1));
  });
});

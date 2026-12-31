import { describe, expect, it } from 'vitest';
import { createSavingsPlan, earliestReachDate } from './savingsPlan';

const currentMonth = new Date(2026, 11, 31);

const planFor = (totalCents: number, year: number, monthIndex: number) =>
  createSavingsPlan({ totalCents, reachDate: new Date(year, monthIndex, 1), currentMonth });

describe('createSavingsPlan', () => {
  it('[R7] divides the total by the number of months, as in the mockup', () => {
    expect(planFor(2_500_000, 2030, 11)).toMatchObject({ deposits: 48, monthlyCents: 52_083 });
  });

  it('[R7] counts next month as one deposit', () => {
    expect(planFor(350_045, 2027, 0)).toMatchObject({ deposits: 1, monthlyCents: 350_045 });
  });

  it('[R7] rounds to the nearest cent, up as well as down', () => {
    expect(planFor(20_000, 2027, 2).monthlyCents).toBe(6_667);
    expect(planFor(10_000, 2027, 2).monthlyCents).toBe(3_333);
  });

  it('[R4] rejects a month that is not in the future', () => {
    expect(() => planFor(2_500_000, 2026, 11)).toThrow(RangeError);
  });
});

describe('earliestReachDate', () => {
  it('[R4] is the month after the current one', () => {
    expect(earliestReachDate(currentMonth)).toEqual(new Date(2027, 0, 1));
  });
});

import { describe, expect, it } from 'vitest';
import { formatMonth, monthsBetween, shiftMonth, toMonthValue } from './month';

const lastDayOfJanuary = new Date(2027, 0, 31, 23, 59);

describe('shiftMonth', () => {
  it('does not skip a short month when today is the 31st', () => {
    expect(toMonthValue(shiftMonth(lastDayOfJanuary, 1))).toBe('2027-02');
  });

  it('crosses the year in both directions', () => {
    expect(formatMonth(shiftMonth(new Date(2026, 11, 31), 1))).toBe('January 2027');
    expect(formatMonth(shiftMonth(lastDayOfJanuary, -1))).toBe('December 2026');
  });
});

describe('monthsBetween', () => {
  it('counts calendar months and ignores the day', () => {
    expect(monthsBetween(lastDayOfJanuary, new Date(2027, 1, 1))).toBe(1);
  });
});

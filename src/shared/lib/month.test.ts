import { describe, expect, it } from 'vitest';
import { formatMonth, monthsBetween, monthsOfYear, shiftMonth } from './month';

const lastDayOfJanuary = new Date(2027, 0, 31, 23, 59);

describe('shiftMonth', () => {
  it('does not skip a short month when today is the 31st', () => {
    expect(shiftMonth(lastDayOfJanuary, 1)).toEqual(new Date(2027, 1, 1));
  });

  it('crosses the year in both directions', () => {
    expect(formatMonth(shiftMonth(new Date(2026, 11, 31), 1))).toBe('January 2027');
    expect(formatMonth(shiftMonth(lastDayOfJanuary, -1))).toBe('December 2026');
  });
});

describe('monthsOfYear', () => {
  it('runs from January to December, whatever the day', () => {
    const months = monthsOfYear(new Date(2028, 7, 31)).map(formatMonth);
    expect(months).toHaveLength(12);
    expect(months.at(0)).toBe('January 2028');
    expect(months.at(-1)).toBe('December 2028');
  });
});

describe('monthsBetween', () => {
  it('counts calendar months and ignores the day', () => {
    expect(monthsBetween(lastDayOfJanuary, new Date(2027, 1, 1))).toBe(1);
  });
});

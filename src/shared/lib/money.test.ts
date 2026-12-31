import { describe, expect, it } from 'vitest';
import { formatCents, toCents } from './money';

describe('toCents', () => {
  it.each([
    ['25000', 2_500_000],
    ['3500.45', 350_045],
    ['3500.', 350_000],
    ['0.29', 29],
    ['', 0],
    ['.', 0],
  ])('reads %j as %i cents', (amount, cents) => {
    expect(toCents(amount)).toBe(cents);
  });
});

describe('formatCents', () => {
  it.each([
    [2_500_000, '$25,000'],
    [52_083, '$520.83'],
    [52_050, '$520.50'],
    [0, '$0'],
  ])('shows %i cents as %s', (cents, text) => {
    expect(formatCents(cents)).toBe(text);
  });
});

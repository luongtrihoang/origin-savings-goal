const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  trailingZeroDisplay: 'stripIfInteger',
});

/** Money is integer cents everywhere; text that is not a number yet ("" or ".") is worth 0. */
export const toCents = (amount: string): number => {
  const value = Number(amount);
  return Number.isFinite(value) ? Math.round(value * 100) : 0;
};

export const formatCents = (cents: number): string => usd.format(cents / 100);

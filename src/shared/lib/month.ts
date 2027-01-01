import { addMonths, differenceInCalendarMonths, format, startOfMonth, startOfYear } from 'date-fns';

// The only module that knows date-fns. A month is a Date on its first day, local time.

export const shiftMonth = (month: Date, by: number): Date => addMonths(startOfMonth(month), by);

export const monthsBetween = (from: Date, to: Date): number => differenceInCalendarMonths(to, from);

/** The twelve months of the year that `month` is in. */
export const monthsOfYear = (month: Date): Date[] =>
  Array.from({ length: 12 }, (_, index) => addMonths(startOfYear(month), index));

export const monthName = (month: Date): string => format(month, 'MMMM');

export const shortMonthName = (month: Date): string => format(month, 'MMM');

export const yearName = (month: Date): string => format(month, 'yyyy');

export const formatMonth = (month: Date): string => format(month, 'MMMM yyyy');

/** Same format as the value of a native `<input type="month">`. */
export const toMonthValue = (month: Date): string => format(month, 'yyyy-MM');

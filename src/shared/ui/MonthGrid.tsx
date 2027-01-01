import { useState } from 'react';
import {
  monthsBetween,
  monthsOfYear,
  shiftMonth,
  shortMonthName,
  yearName,
} from '@/shared/lib/month';
import { Icon } from './Icon';
import styles from './MonthGrid.module.scss';

const showWhole = (element: HTMLElement | null) => element?.scrollIntoView({ block: 'nearest' });

type MonthGridProps = {
  value: Date;
  min: Date;
  onSelect: (month: Date) => void;
};

/** Twelve months of one year. Focus stays on the field that opens it, so no button here is a tab stop. */
export const MonthGrid = ({ value, min, onSelect }: MonthGridProps) => {
  const [shown, setShown] = useState(value);
  const isFirstYear = yearName(shown) === yearName(min);

  return (
    <fieldset ref={showWhole} aria-label="Choose a month" className={styles.panel}>
      <div className={styles.header}>
        <button
          type="button"
          tabIndex={-1}
          aria-label="Previous year"
          aria-disabled={isFirstYear}
          className={styles.arrow}
          onClick={() => isFirstYear || setShown(shiftMonth(shown, -12))}
        >
          <Icon name="chevron-left" />
        </button>
        <span aria-live="polite" className={styles.year}>
          {yearName(shown)}
        </span>
        <button
          type="button"
          tabIndex={-1}
          aria-label="Next year"
          className={styles.arrow}
          onClick={() => setShown(shiftMonth(shown, 12))}
        >
          <Icon name="chevron-right" />
        </button>
      </div>
      <div className={styles.months}>
        {monthsOfYear(shown).map((month) => {
          const isTooEarly = monthsBetween(min, month) < 0;
          return (
            <button
              key={shortMonthName(month)}
              type="button"
              tabIndex={-1}
              aria-label={`${shortMonthName(month)} ${yearName(month)}`}
              aria-pressed={monthsBetween(month, value) === 0}
              aria-disabled={isTooEarly}
              className={styles.month}
              onClick={() => isTooEarly || onSelect(month)}
            >
              {shortMonthName(month)}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
};

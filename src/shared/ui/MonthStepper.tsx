import { type KeyboardEvent, useRef } from 'react';
import {
  formatMonth,
  monthName,
  monthsBetween,
  shiftMonth,
  toMonthValue,
  yearName,
} from '@/shared/lib/month';
import { Icon } from './Icon';
import styles from './MonthStepper.module.scss';

const STEP_BY_KEY: Record<string, number> = {
  ArrowLeft: -1,
  ArrowDown: -1,
  ArrowRight: 1,
  ArrowUp: 1,
};

type MonthStepperProps = {
  id: string;
  name: string;
  value: Date;
  min: Date;
  onChange: (month: Date) => void;
};

export const MonthStepper = ({ id, name, value, min, onChange }: MonthStepperProps) => {
  const spinbutton = useRef<HTMLOutputElement>(null);
  const stepsFromMin = monthsBetween(min, value);

  const step = (by: number) => {
    if (stepsFromMin + by >= 0) onChange(shiftMonth(value, by));
  };

  // Focus goes to the value, so the arrow keys work after a click.
  const stepByClick = (by: number) => {
    step(by);
    spinbutton.current?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    // Alt+Left and the like belong to the browser.
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const by = STEP_BY_KEY[event.key];
    if (by === undefined && event.key !== 'Enter') return;

    // Also keeps this same Enter from pressing a button in whatever the submit opens.
    event.preventDefault();
    if (by === undefined) spinbutton.current?.closest('form')?.requestSubmit();
    else step(by);
  };

  return (
    <div className={styles.box}>
      <button
        type="button"
        tabIndex={-1}
        aria-label="Previous month"
        className={styles.arrow}
        aria-disabled={stepsFromMin <= 0}
        onClick={() => stepByClick(-1)}
      >
        <Icon name="chevron-left" />
      </button>
      <output
        ref={spinbutton}
        id={id}
        // A label can name and focus an output, and ARIA in HTML allows it any role.
        // biome-ignore lint/a11y/noNoninteractiveElementToInteractiveRole: see above
        role="spinbutton"
        tabIndex={0}
        aria-valuemin={0}
        aria-valuenow={stepsFromMin}
        aria-valuetext={formatMonth(value)}
        className={styles.value}
        onKeyDown={handleKeyDown}
      >
        <span className={styles.month}>{monthName(value)}</span>
        <span className={styles.year}>{yearName(value)}</span>
      </output>
      <button
        type="button"
        tabIndex={-1}
        aria-label="Next month"
        className={styles.arrow}
        onClick={() => stepByClick(1)}
      >
        <Icon name="chevron-right" />
      </button>
      <input type="hidden" name={name} value={toMonthValue(value)} />
    </div>
  );
};

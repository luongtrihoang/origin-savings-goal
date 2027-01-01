import { type KeyboardEvent, useEffect, useRef, useState } from 'react';
import {
  formatMonth,
  monthName,
  monthsBetween,
  shiftMonth,
  toMonthValue,
  yearName,
} from '@/shared/lib/month';
import { Icon } from './Icon';
import { MonthGrid } from './MonthGrid';
import styles from './MonthStepper.module.scss';

const MONTHS_BY_KEY: Record<string, number> = {
  ArrowLeft: -1,
  ArrowDown: -1,
  PageDown: -12,
  ArrowRight: 1,
  ArrowUp: 1,
  PageUp: 12,
};

type MonthStepperProps = {
  id: string;
  name: string;
  value: Date;
  min: Date;
  onChange: (month: Date) => void;
};

export const MonthStepper = ({ id, name, value, min, onChange }: MonthStepperProps) => {
  const box = useRef<HTMLDivElement>(null);
  const spinbutton = useRef<HTMLOutputElement>(null);
  const [isGridOpen, setIsGridOpen] = useState(false);
  const stepsFromMin = monthsBetween(min, value);

  // An iPhone moves no focus when a blank part of the page is tapped, so blur alone is not enough.
  useEffect(() => {
    if (!isGridOpen) return;
    const closeFromOutside = (event: PointerEvent) => {
      if (!box.current?.contains(event.target as Node)) setIsGridOpen(false);
    };
    document.addEventListener('pointerdown', closeFromOutside);
    return () => document.removeEventListener('pointerdown', closeFromOutside);
  }, [isGridOpen]);

  const step = (by: number) => onChange(shiftMonth(min, Math.max(0, stepsFromMin + by)));

  // Focus goes to the value, so the arrow keys work after a click.
  const stepByClick = (by: number) => {
    step(by);
    spinbutton.current?.focus();
  };

  const toggleGrid = () => {
    setIsGridOpen(!isGridOpen);
    spinbutton.current?.focus();
  };

  const select = (month: Date) => {
    onChange(month);
    setIsGridOpen(false);
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    // Alt+Left and the like belong to the browser.
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const by = MONTHS_BY_KEY[event.key];
    if (by !== undefined) {
      event.preventDefault();
      step(by);
    } else if (event.key === 'Enter') {
      // Also keeps this same Enter from pressing a button in whatever the submit opens.
      event.preventDefault();
      if (isGridOpen) setIsGridOpen(false);
      else spinbutton.current?.closest('form')?.requestSubmit();
    } else if (event.key === 'Escape') {
      setIsGridOpen(false);
    }
  };

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: not a control, it only keeps the focus on the value
    <div
      ref={box}
      className={styles.box}
      onMouseDown={(event) => event.preventDefault()}
      onBlur={() => setIsGridOpen(false)}
    >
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
        onClick={toggleGrid}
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
      {isGridOpen && (
        // The key opens the right year when an arrow crosses into another one.
        <MonthGrid key={yearName(value)} value={value} min={min} onSelect={select} />
      )}
      <input type="hidden" name={name} value={toMonthValue(value)} />
    </div>
  );
};

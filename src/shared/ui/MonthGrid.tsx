import { type MouseEvent, type ReactNode, useState } from 'react';
import {
  monthsBetween,
  monthsOfYear,
  shiftMonth,
  shortMonthName,
  twelveYearsAround,
  yearName,
} from '@/shared/lib/month';
import { Icon } from './Icon';
import styles from './MonthGrid.module.scss';

const showWhole = (element: HTMLElement | null) => element?.scrollIntoView({ block: 'nearest' });

/**
 * A pick replaces what is under the pointer, and the second half of a double click must not press
 * that. A phone may report a double tap as two single clicks, so time and place count as well.
 */
const ignoreSecondClick = (first: MouseEvent) => {
  const ignore = (next: globalThis.MouseEvent) => {
    const distance = Math.hypot(next.clientX - first.clientX, next.clientY - first.clientY);
    const isSoonAndNear = next.timeStamp - first.timeStamp < 500 && distance < 24;
    if (next.detail < 2 && !isSoonAndNear) return;
    next.preventDefault();
    next.stopPropagation();
  };
  // The press as well: it would take the focus from the field.
  document.addEventListener('mousedown', ignore, { capture: true, once: true });
  document.addEventListener('click', ignore, { capture: true, once: true });
};

type CellProps = {
  label: string;
  isSelected: boolean;
  isDisabled?: boolean;
  onPick: () => void;
  children: ReactNode;
};

const Cell = ({ label, isSelected, isDisabled = false, onPick, children }: CellProps) => {
  const handleClick = (event: MouseEvent) => {
    if (isDisabled) return;
    onPick();
    ignoreSecondClick(event);
  };

  return (
    <button
      type="button"
      tabIndex={-1}
      aria-label={label}
      aria-pressed={isSelected}
      aria-disabled={isDisabled}
      className={styles.cell}
      onClick={handleClick}
    >
      {children}
    </button>
  );
};

type PanelProps = {
  title: string;
  /** What one click on an arrow moves by. */
  unit: string;
  isFirst: boolean;
  onMove: (by: 1 | -1) => void;
  isPickingYear: boolean;
  onTitleClick: () => void;
  children: ReactNode;
};

const Panel = ({
  title,
  unit,
  isFirst,
  onMove,
  isPickingYear,
  onTitleClick,
  children,
}: PanelProps) => (
  <fieldset ref={showWhole} aria-label="Choose a month" className={styles.panel}>
    <div className={styles.header}>
      <button
        type="button"
        tabIndex={-1}
        aria-label={`Previous ${unit}`}
        aria-disabled={isFirst}
        className={styles.arrow}
        onClick={() => isFirst || onMove(-1)}
      >
        <Icon name="chevron-left" />
      </button>
      <button
        type="button"
        tabIndex={-1}
        aria-label={`${title}, choose a year`}
        aria-expanded={isPickingYear}
        aria-live="polite"
        className={styles.title}
        onClick={onTitleClick}
      >
        {title}
        <Icon name="chevron-down" />
      </button>
      <button
        type="button"
        tabIndex={-1}
        aria-label={`Next ${unit}`}
        className={styles.arrow}
        onClick={() => onMove(1)}
      >
        <Icon name="chevron-right" />
      </button>
    </div>
    <div className={styles.cells}>{children}</div>
  </fieldset>
);

type MonthGridProps = {
  value: Date;
  min: Date;
  onSelect: (month: Date) => void;
};

/**
 * Twelve months of one year, or twelve years to pick that year from. Focus stays on the field that
 * opens it, so no button here is a tab stop.
 */
export const MonthGrid = ({ value, min, onSelect }: MonthGridProps) => {
  const [shown, setShown] = useState(value);
  // A month in the twelve years on offer, or null while the months are.
  const [yearsAround, setYearsAround] = useState<Date | null>(null);

  const pickYear = (year: Date) => {
    setShown(year);
    setYearsAround(null);
  };

  if (yearsAround) {
    const years = twelveYearsAround(yearsAround, min);
    const names = years.map(yearName);
    return (
      <Panel
        title={`${names.at(0)} – ${names.at(-1)}`}
        unit="12 years"
        isFirst={names.includes(yearName(min))}
        onMove={(by) => setYearsAround(shiftMonth(yearsAround, by * 144))}
        isPickingYear
        onTitleClick={() => setYearsAround(null)}
      >
        {years.map((year) => (
          <Cell
            key={yearName(year)}
            label={yearName(year)}
            isSelected={yearName(year) === yearName(value)}
            onPick={() => pickYear(year)}
          >
            {yearName(year)}
          </Cell>
        ))}
      </Panel>
    );
  }

  return (
    <Panel
      title={yearName(shown)}
      unit="year"
      isFirst={yearName(shown) === yearName(min)}
      onMove={(by) => setShown(shiftMonth(shown, by * 12))}
      isPickingYear={false}
      onTitleClick={() => setYearsAround(shown)}
    >
      {monthsOfYear(shown).map((month) => (
        <Cell
          key={shortMonthName(month)}
          label={`${shortMonthName(month)} ${yearName(month)}`}
          isSelected={monthsBetween(month, value) === 0}
          isDisabled={monthsBetween(min, month) < 0}
          onPick={() => onSelect(month)}
        >
          {shortMonthName(month)}
        </Cell>
      ))}
    </Panel>
  );
};

import type { ComponentProps } from 'react';
import { NumericFormat } from 'react-number-format';
import styles from './MoneyInput.module.scss';

const MAX_WHOLE_DIGITS = 9;

type MoneyInputProps = Omit<
  ComponentProps<'input'>,
  'value' | 'defaultValue' | 'onChange' | 'type' | 'className'
> & {
  /** Plain decimal text without separators, e.g. "3500.45". */
  value: string;
  onChange: (value: string) => void;
};

export const MoneyInput = ({ onChange, ...rest }: MoneyInputProps) => (
  <div className={styles.box}>
    <span aria-hidden="true" className={styles.symbol}>
      $
    </span>
    <NumericFormat
      {...rest}
      className={styles.input}
      inputMode="decimal"
      autoComplete="off"
      valueIsNumericString
      thousandSeparator=","
      decimalScale={2}
      allowNegative={false}
      isAllowed={({ value }) => (value.split('.')[0] ?? '').length <= MAX_WHOLE_DIGITS}
      onValueChange={({ value }) => onChange(value)}
    />
  </div>
);

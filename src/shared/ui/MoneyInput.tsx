import type { ComponentProps } from 'react';
import { NumericFormat } from 'react-number-format';
import { Icon } from './Icon';
import styles from './MoneyInput.module.scss';

const LIMIT = 1_000_000_000;

/** "007.5" becomes "7.50"; whole amounts keep no cents. */
const tidy = (amount: string): string => {
  const [whole, cents] = amount.split('.');
  const dollars = String(Number(whole));
  return cents === undefined ? dollars : `${dollars}.${cents.padEnd(2, '0')}`;
};

type MoneyInputProps = Omit<
  ComponentProps<'input'>,
  'value' | 'defaultValue' | 'onChange' | 'onBlur' | 'type' | 'className'
> & {
  /** Plain decimal text without separators, e.g. "3500.45". */
  value: string;
  onChange: (value: string) => void;
};

export const MoneyInput = ({ value, onChange, ...rest }: MoneyInputProps) => (
  <div className={styles.box}>
    <span className={styles.symbol}>
      <Icon name="dollar-sign" />
    </span>
    <NumericFormat
      {...rest}
      value={value}
      className={styles.input}
      inputMode="decimal"
      autoComplete="off"
      valueIsNumericString
      thousandSeparator=","
      decimalScale={2}
      allowNegative={false}
      isAllowed={({ floatValue = 0 }) => floatValue < LIMIT}
      onValueChange={(next) => onChange(next.value)}
      onBlur={() => /\d/.test(value) && onChange(tidy(value))}
    />
  </div>
);

import type { ComponentProps } from 'react';
import { NumericFormat } from 'react-number-format';
import { Icon } from './Icon';
import styles from './MoneyInput.module.scss';

const MAX_WHOLE_DIGITS = 9;

const padCents = (value: string): string => {
  const [whole, cents] = value.split('.');
  return cents === undefined ? value : `${whole || '0'}.${cents.padEnd(2, '0')}`;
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
      isAllowed={(next) => (next.value.split('.')[0] ?? '').length <= MAX_WHOLE_DIGITS}
      onValueChange={(next) => onChange(next.value)}
      onBlur={() => /\d/.test(value) && onChange(padCents(value))}
    />
  </div>
);

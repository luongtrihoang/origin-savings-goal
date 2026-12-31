import type { ComponentProps } from 'react';
import styles from './Button.module.scss';

type ButtonProps = Omit<ComponentProps<'button'>, 'className'>;

export const Button = ({ type = 'button', ...rest }: ButtonProps) => (
  <button type={type} className={styles.button} {...rest} />
);

import type { ReactNode } from 'react';
import styles from './Field.module.scss';

type FieldProps = {
  label: string;
  controlId: string;
  children: ReactNode;
};

export const Field = ({ label, controlId, children }: FieldProps) => (
  <div>
    <label htmlFor={controlId} className={styles.label}>
      {label}
    </label>
    {children}
  </div>
);

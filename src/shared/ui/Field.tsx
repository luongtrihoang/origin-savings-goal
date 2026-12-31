import type { ReactNode } from 'react';
import styles from './Field.module.scss';

type FieldProps = {
  label: string;
  labelId: string;
  /** Id of a native input. Leave it out for a composite control, which uses aria-labelledby. */
  controlId?: string;
  children: ReactNode;
};

export const Field = ({ label, labelId, controlId, children }: FieldProps) => (
  <div>
    {controlId ? (
      <label id={labelId} htmlFor={controlId} className={styles.label}>
        {label}
      </label>
    ) : (
      <span id={labelId} className={styles.label}>
        {label}
      </span>
    )}
    {children}
  </div>
);

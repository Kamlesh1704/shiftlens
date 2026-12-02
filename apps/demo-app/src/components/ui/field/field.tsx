import { useId, type ComponentPropsWithRef } from 'react';
import { cx } from '../../../lib/class-names.ts';
import styles from './field.module.css';

export interface FieldProps extends Omit<ComponentPropsWithRef<'input'>, 'id'> {
  readonly label: string;
  readonly hint?: string;
  /** A field-level error. Marks the input invalid and is announced next to the field. */
  readonly error?: string | undefined;
}

/** A labelled text input with hint and error wired up for assistive tech. */
export function Field({ label, hint, error, className, ...rest }: FieldProps) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(' ');

  return (
    <div className={styles['field']}>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        className={cx(styles['input'], className)}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy || undefined}
        {...rest}
      />
      {hint ? (
        <span id={hintId} className={styles['hint']}>
          {hint}
        </span>
      ) : null}
      {error ? (
        <span id={errorId} className={styles['error']}>
          {error}
        </span>
      ) : null}
    </div>
  );
}

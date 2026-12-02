import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../../../lib/class-names.ts';
import styles from './spinner.module.css';

export interface SpinnerProps extends ComponentPropsWithoutRef<'span'> {
  /** Accessible name, announced by screen readers. */
  readonly label?: string;
  readonly size?: 'sm' | 'md';
}

/** A short-action progress indicator. For page content prefer a Skeleton. */
export function Spinner({ label = 'Loading', size = 'md', className, ...rest }: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className={cx(styles['spinner'], size === 'sm' && styles['small'], className)}
      {...rest}
    />
  );
}

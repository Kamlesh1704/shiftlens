import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx } from '../../../lib/class-names.ts';
import { Button } from '../button/index.ts';
import styles from './error-state.module.css';

export interface ErrorStateProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title'> {
  readonly title?: ReactNode;
  /** What went wrong, in plain words. */
  readonly description?: ReactNode;
  /** When given, a Retry button is shown. */
  readonly onRetry?: () => void;
}

/** Shown when something failed. Announced to assistive tech and always offers a way out. */
export function ErrorState({
  title = 'Something went wrong',
  description,
  onRetry,
  className,
  children,
  ...rest
}: ErrorStateProps) {
  return (
    <div role="alert" className={cx(styles['error'], className)} {...rest}>
      <h3>{title}</h3>
      {description ? <p>{description}</p> : null}
      {onRetry ? (
        <Button variant="secondary" onClick={onRetry}>
          Try again
        </Button>
      ) : null}
      {children}
    </div>
  );
}

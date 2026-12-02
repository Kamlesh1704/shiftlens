import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx } from '../../../lib/class-names.ts';
import styles from './empty-state.module.css';

export interface EmptyStateProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title'> {
  readonly title: ReactNode;
  /** Why it is empty and what to do next. */
  readonly description?: ReactNode;
  readonly icon?: ReactNode;
  /** A call to action, such as a Button. */
  readonly action?: ReactNode;
}

/** Shown when there is nothing to display yet. Never leave an empty box. */
export function EmptyState({
  title,
  description,
  icon,
  action,
  className,
  ...rest
}: EmptyStateProps) {
  return (
    <div className={cx(styles['empty'], className)} {...rest}>
      {icon ? <div aria-hidden="true">{icon}</div> : null}
      <h3>{title}</h3>
      {description ? <p>{description}</p> : null}
      {action}
    </div>
  );
}

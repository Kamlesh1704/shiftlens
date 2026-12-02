import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../../../lib/class-names.ts';
import styles from './card.module.css';

/** The card heading. Defaults to an h2; pass `as`-style control by wrapping if a page needs another level. */
export function CardTitle({ className, ...rest }: ComponentPropsWithoutRef<'h2'>) {
  return <h2 className={cx(styles['title'], className)} {...rest} />;
}

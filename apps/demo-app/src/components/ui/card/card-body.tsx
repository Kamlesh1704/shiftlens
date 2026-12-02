import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../../../lib/class-names.ts';
import styles from './card.module.css';

export function CardBody({ className, ...rest }: ComponentPropsWithoutRef<'div'>) {
  return <div className={cx(styles['body'], className)} {...rest} />;
}

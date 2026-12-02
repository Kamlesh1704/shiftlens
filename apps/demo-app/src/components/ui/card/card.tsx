import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../../../lib/class-names.ts';
import styles from './card.module.css';

export type CardProps = ComponentPropsWithoutRef<'article'>;

/** A surface that groups related content. Compose it with Card.Title, Card.Body and Card.Footer. */
export function CardRoot({ className, ...rest }: CardProps) {
  return <article className={cx(styles['card'], className)} {...rest} />;
}

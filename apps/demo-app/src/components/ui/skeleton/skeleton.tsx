import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../../../lib/class-names.ts';
import styles from './skeleton.module.css';

export interface SkeletonProps extends ComponentPropsWithoutRef<'div'> {
  /** Reserve the final size (any CSS length) so nothing jumps when content arrives. */
  readonly height?: string;
  readonly width?: string;
}

/** A placeholder block shaped like the content it stands in for. */
export function Skeleton({
  height = '1rem',
  width = '100%',
  className,
  style,
  ...rest
}: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cx(styles['skeleton'], className)}
      style={{ height, width, ...style }}
      {...rest}
    />
  );
}

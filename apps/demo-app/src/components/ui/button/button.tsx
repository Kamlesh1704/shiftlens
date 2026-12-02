import { cloneElement, isValidElement, type ComponentPropsWithRef } from 'react';
import { cx } from '../../../lib/class-names.ts';
import { Spinner } from '../spinner/index.ts';
import styles from './button.module.css';

export interface ButtonProps extends ComponentPropsWithRef<'button'> {
  readonly variant?: 'primary' | 'secondary' | 'ghost';
  /** An action is running: blocks double submit and shows progress, keeping focus in place. */
  readonly pending?: boolean;
  /** Render the single child element (for example a Link) with button styling instead of a <button>. */
  readonly asChild?: boolean;
}

/** The one button. Every call to action on every page goes through here. */
export function Button({
  variant = 'primary',
  pending = false,
  asChild = false,
  className,
  disabled,
  children,
  ...rest
}: ButtonProps) {
  const classes = cx(styles['button'], styles[variant], className);

  if (asChild && isValidElement<{ className?: string }>(children)) {
    return cloneElement(children, { className: cx(classes, children.props.className) });
  }

  return (
    <button
      className={classes}
      disabled={disabled === true || pending}
      aria-busy={pending || undefined}
      {...rest}
    >
      {pending ? <Spinner size="sm" label="Working" /> : null}
      {children}
    </button>
  );
}

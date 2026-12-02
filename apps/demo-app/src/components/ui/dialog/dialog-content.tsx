import { useEffect, useRef, type ComponentPropsWithoutRef } from 'react';
import { cx } from '../../../lib/class-names.ts';
import { useDialogContext } from './dialog-context.ts';
import styles from './dialog.module.css';

/**
 * The dialog surface. Uses the native <dialog> element, so the browser traps focus, restores it on
 * close and closes on Escape.
 */
export function DialogContent({
  className,
  children,
  ...rest
}: ComponentPropsWithoutRef<'dialog'>) {
  const { open, setOpen, titleId, descriptionId } = useDialogContext();
  const ref = useRef<HTMLDialogElement>(null);

  // Sync React state to the imperative <dialog> API (an external system).
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (open && !element.open) element.showModal();
    if (!open && element.open) element.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      className={cx(styles['dialog'], className)}
      onClose={() => {
        setOpen(false);
      }}
      {...rest}
    >
      {children}
    </dialog>
  );
}

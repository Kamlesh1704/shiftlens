import type { ComponentPropsWithRef } from 'react';
import { Button } from '../button/index.ts';
import { useDialogContext } from './dialog-context.ts';

/** A button that closes the dialog. Runs the consumer's onClick first. */
export function DialogClose({ onClick, ...rest }: ComponentPropsWithRef<typeof Button>) {
  const { setOpen } = useDialogContext();
  return (
    <Button
      variant="secondary"
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) setOpen(false);
      }}
      {...rest}
    />
  );
}

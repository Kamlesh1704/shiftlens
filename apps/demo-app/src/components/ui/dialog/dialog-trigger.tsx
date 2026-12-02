import type { ComponentPropsWithRef } from 'react';
import { Button } from '../button/index.ts';
import { useDialogContext } from './dialog-context.ts';

/** A button that opens the dialog. Runs the consumer's onClick first. */
export function DialogTrigger({ onClick, ...rest }: ComponentPropsWithRef<typeof Button>) {
  const { setOpen } = useDialogContext();
  return (
    <Button
      aria-haspopup="dialog"
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) setOpen(true);
      }}
      {...rest}
    />
  );
}

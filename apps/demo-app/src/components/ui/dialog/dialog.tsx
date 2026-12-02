import { useId, useMemo, type ReactNode } from 'react';
import { useControllableState } from '../../../hooks/use-controllable-state.ts';
import { DialogContext } from './dialog-context.ts';

export interface DialogProps {
  readonly children: ReactNode;
  /** Controlled open state. */
  readonly open?: boolean;
  readonly defaultOpen?: boolean;
  readonly onOpenChange?: (open: boolean) => void;
}

/** A modal dialog. Compose Dialog.Trigger, Dialog.Content, Dialog.Title, Dialog.Description, Dialog.Close. */
export function DialogRoot({ children, open, defaultOpen = false, onOpenChange }: DialogProps) {
  const [isOpen, setOpen] = useControllableState({
    value: open,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });
  const id = useId();
  const value = useMemo(
    () => ({ open: isOpen, setOpen, titleId: `${id}-title`, descriptionId: `${id}-description` }),
    [isOpen, setOpen, id],
  );
  return <DialogContext value={value}>{children}</DialogContext>;
}

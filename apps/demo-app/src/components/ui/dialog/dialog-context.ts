import { createContext, useContext } from 'react';

export interface DialogContextValue {
  readonly open: boolean;
  readonly setOpen: (open: boolean) => void;
  readonly titleId: string;
  readonly descriptionId: string;
}

export const DialogContext = createContext<DialogContextValue | null>(null);

/** Reads the surrounding Dialog. Throws a clear error when a part is used outside the root. */
export function useDialogContext(): DialogContextValue {
  const context = useContext(DialogContext);
  if (context === null) throw new Error('Dialog parts must be rendered inside <Dialog>.');
  return context;
}

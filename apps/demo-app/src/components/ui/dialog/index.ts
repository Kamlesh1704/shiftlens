import { DialogClose } from './dialog-close.tsx';
import { DialogContent } from './dialog-content.tsx';
import { DialogDescription } from './dialog-description.tsx';
import { DialogTitle } from './dialog-title.tsx';
import { DialogTrigger } from './dialog-trigger.tsx';
import { DialogRoot } from './dialog.tsx';

export const Dialog = Object.assign(DialogRoot, {
  Trigger: DialogTrigger,
  Content: DialogContent,
  Title: DialogTitle,
  Description: DialogDescription,
  Close: DialogClose,
});
export type { DialogProps } from './dialog.tsx';

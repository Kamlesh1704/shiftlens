import type { ComponentPropsWithoutRef } from 'react';
import { useDialogContext } from './dialog-context.ts';

export function DialogTitle(props: ComponentPropsWithoutRef<'h2'>) {
  const { titleId } = useDialogContext();
  return <h2 id={titleId} {...props} />;
}

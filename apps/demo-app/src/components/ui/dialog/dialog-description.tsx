import type { ComponentPropsWithoutRef } from 'react';
import { useDialogContext } from './dialog-context.ts';

export function DialogDescription(props: ComponentPropsWithoutRef<'p'>) {
  const { descriptionId } = useDialogContext();
  return <p id={descriptionId} {...props} />;
}

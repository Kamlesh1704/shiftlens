import type { ComponentPropsWithoutRef } from 'react';
import { navigate } from './navigate.ts';

export interface LinkProps extends Omit<ComponentPropsWithoutRef<'a'>, 'href'> {
  /** An in-app path such as "/pricing". */
  readonly to: string;
}

/** An in-app link: a real anchor (works without JS, middle-click) that navigates without a reload. */
export function Link({ to, onClick, ...rest }: LinkProps) {
  return (
    <a
      href={to}
      onClick={(event) => {
        onClick?.(event);
        const isPlainLeftClick =
          event.button === 0 &&
          !event.metaKey &&
          !event.ctrlKey &&
          !event.shiftKey &&
          !event.altKey;
        if (!event.defaultPrevented && isPlainLeftClick && rest.target === undefined) {
          event.preventDefault();
          navigate(to);
        }
      }}
      {...rest}
    />
  );
}

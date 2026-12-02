import { useCallback, useState } from 'react';

interface Options<T> {
  readonly value: T | undefined;
  readonly defaultValue: T;
  readonly onChange: ((next: T) => void) | undefined;
}

/** State that works controlled (`value` given) or uncontrolled (`defaultValue`), like a native input. */
export function useControllableState<T>({
  value,
  defaultValue,
  onChange,
}: Options<T>): readonly [T, (next: T) => void] {
  const [internal, setInternal] = useState(defaultValue);
  const isControlled = value !== undefined;
  const current = isControlled ? value : internal;

  const set = useCallback(
    (next: T) => {
      if (!isControlled) setInternal(next);
      onChange?.(next);
    },
    [isControlled, onChange],
  );

  return [current, set];
}

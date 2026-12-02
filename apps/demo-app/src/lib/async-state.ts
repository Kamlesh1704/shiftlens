/** A failure shown to the user. The message is plain words, never a stack trace or a path. */
export interface AppError {
  readonly message: string;
}

/** Every state a data-driven view can be in. A discriminated union so states cannot contradict. */
export type AsyncState<T> =
  | { readonly status: 'idle' }
  | { readonly status: 'loading' }
  | { readonly status: 'success'; readonly data: T }
  | { readonly status: 'empty' }
  | { readonly status: 'error'; readonly error: AppError; readonly retry: () => void };

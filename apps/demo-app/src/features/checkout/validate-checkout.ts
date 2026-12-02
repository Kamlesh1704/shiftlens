export interface CheckoutValues {
  readonly fullName: string;
  readonly email: string;
  readonly cardNumber: string;
}

export type CheckoutErrors = Partial<Record<keyof CheckoutValues, string>>;

const CARD_DIGITS = 16;

/** Pure validation, so every invalid state can be tested without rendering. */
export function validateCheckout(values: CheckoutValues): CheckoutErrors {
  const errors: { -readonly [K in keyof CheckoutValues]?: string } = {};
  if (values.fullName.trim() === '') errors.fullName = 'Enter your full name.';
  if (!values.email.includes('@')) errors.email = 'Enter an email address like name@example.com.';
  if (values.cardNumber.replace(/\s/g, '').length !== CARD_DIGITS) {
    errors.cardNumber = `Enter the ${String(CARD_DIGITS)} digits on your card.`;
  }
  return errors;
}

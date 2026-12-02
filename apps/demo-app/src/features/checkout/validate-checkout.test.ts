import { describe, expect, it } from 'vitest';
import { validateCheckout } from './validate-checkout.ts';

const VALID = {
  fullName: 'Sam Rivera',
  email: 'sam@example.com',
  cardNumber: '4242 4242 4242 4242',
};

describe('validateCheckout', () => {
  it('accepts valid values, spaces in the card number included', () => {
    expect(validateCheckout(VALID)).toEqual({});
  });

  it('flags every empty or malformed field', () => {
    const errors = validateCheckout({ fullName: '  ', email: 'nope', cardNumber: '123' });
    expect(Object.keys(errors).sort()).toEqual(['cardNumber', 'email', 'fullName']);
  });

  it('rejects a card number that is too long', () => {
    expect(validateCheckout({ ...VALID, cardNumber: '1'.repeat(17) }).cardNumber).toBeTruthy();
  });
});

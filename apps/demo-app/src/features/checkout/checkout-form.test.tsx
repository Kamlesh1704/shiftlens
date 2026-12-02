import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/expect-no-a11y-violations.ts';
import { CheckoutForm } from './checkout-form.tsx';

describe('CheckoutForm', () => {
  it('shows a summary and field errors, and moves focus to the first invalid field', async () => {
    render(<CheckoutForm />);
    await userEvent.click(screen.getByRole('button', { name: 'Review order' }));
    expect(screen.getByRole('alert').textContent).toContain('Please fix 3 problem(s)');
    expect(document.activeElement).toBe(screen.getByLabelText('Full name'));
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('opens the confirmation once everything is valid', async () => {
    const { container } = render(<CheckoutForm />);
    await userEvent.type(screen.getByLabelText('Full name'), 'Sam Rivera');
    await userEvent.type(screen.getByLabelText('Email'), 'sam@example.com');
    await userEvent.type(screen.getByLabelText('Card number'), '4242424242424242');
    await userEvent.click(screen.getByRole('button', { name: 'Review order' }));
    expect(screen.getByRole('dialog', { name: 'Place your order?' })).toBeTruthy();
    await expectNoA11yViolations(container);
  });
});

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../../test/expect-no-a11y-violations.ts';
import { Field } from './field.tsx';

describe('Field', () => {
  it('links the label, hint and error to the input', async () => {
    const { container } = render(
      <Field label="Email" hint="Work address" error="Enter an email." />,
    );
    const input = screen.getByLabelText('Email');
    expect(input.getAttribute('aria-invalid')).toBe('true');
    const described = input.getAttribute('aria-describedby') ?? '';
    expect(described.split(' ')).toHaveLength(2);
    expect(container.textContent).toContain('Enter an email.');
    await expectNoA11yViolations(container);
  });

  it('is valid and undescribed without a hint or error', () => {
    render(<Field label="Name" />);
    const input = screen.getByLabelText('Name');
    expect(input.getAttribute('aria-invalid')).toBeNull();
    expect(input.getAttribute('aria-describedby')).toBeNull();
  });

  it('shows an error string as text, not markup', () => {
    render(<Field label="Name" error="<b>bad</b>" />);
    expect(screen.getByText('<b>bad</b>')).toBeTruthy();
  });
});

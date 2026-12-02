import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { PricingPage } from './pricing-page.tsx';

describe('PricingPage states', () => {
  it('shows every plan on success', () => {
    render(<PricingPage />);
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(3);
  });

  it('shows a loading region', () => {
    window.history.replaceState(null, '', '/pricing?state=loading');
    render(<PricingPage />);
    expect(screen.getByLabelText('Loading plans').getAttribute('aria-busy')).toBe('true');
  });

  it('explains the empty state', () => {
    window.history.replaceState(null, '', '/pricing?state=empty');
    render(<PricingPage />);
    expect(screen.getByRole('heading', { name: 'No plans yet' })).toBeTruthy();
  });

  it('shows an error and recovers when retried', async () => {
    window.history.replaceState(null, '', '/pricing?state=error');
    render(<PricingPage />);
    expect(screen.getByRole('alert').textContent).toContain('We could not load this section.');
    await act(async () => {
      await userEvent.click(screen.getByRole('button', { name: 'Try again' }));
    });
    expect(screen.queryByRole('alert')).toBeNull();
    expect(window.location.search).toBe('');
  });
});

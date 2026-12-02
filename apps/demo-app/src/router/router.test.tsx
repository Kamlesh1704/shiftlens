import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from '../app.tsx';
import { navigate } from './navigate.ts';

describe('routing', () => {
  it('shows the home page at /', async () => {
    render(<App />);
    expect(await screen.findByRole('heading', { level: 1, name: /calmer workday/ })).toBeTruthy();
  });

  it('navigates with a link click and marks the current page', async () => {
    render(<App />);
    await userEvent.click(screen.getByRole('link', { name: 'Pricing' }));
    expect(await screen.findByRole('heading', { level: 1, name: 'Simple pricing' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Pricing' }).getAttribute('aria-current')).toBe('page');
  });

  it('shows a not-found page without echoing the path', async () => {
    render(<App />);
    act(() => {
      navigate('/<script>alert(1)</script>');
    });
    expect(await screen.findByRole('heading', { name: 'Page not found' })).toBeTruthy();
    expect(document.body.textContent).not.toContain('alert(1)');
  });

  it('does not resolve prototype keys as routes', async () => {
    render(<App />);
    act(() => {
      navigate('/__proto__');
    });
    expect(await screen.findByRole('heading', { name: 'Page not found' })).toBeTruthy();
  });
});

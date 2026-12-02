import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { AsyncState } from '../../../lib/async-state.ts';
import { expectNoA11yViolations } from '../../../test/expect-no-a11y-violations.ts';
import { AsyncView } from './async-view.tsx';

function renderState(state: AsyncState<readonly string[]>) {
  return render(
    <AsyncView state={state}>
      {(items) => (
        <ul>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </AsyncView>,
  );
}

describe('AsyncView', () => {
  it('shows a prompt, not a blank box, when idle', () => {
    renderState({ status: 'idle' });
    expect(screen.getByRole('heading', { name: 'Nothing here yet' })).toBeTruthy();
  });

  it('marks the region busy while loading', () => {
    renderState({ status: 'loading' });
    expect(screen.getByLabelText('Loading').getAttribute('aria-busy')).toBe('true');
  });

  it('explains an empty result', () => {
    renderState({ status: 'empty' });
    expect(screen.getByRole('heading', { name: 'No results' })).toBeTruthy();
  });

  it('announces an error and retries on request', async () => {
    const retry = vi.fn();
    renderState({ status: 'error', error: { message: 'Server is down.' }, retry });
    expect(screen.getByRole('alert').textContent).toContain('Server is down.');
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(retry).toHaveBeenCalledOnce();
  });

  it('renders the data on success', async () => {
    const { container } = renderState({ status: 'success', data: ['One', 'Two'] });
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    await expectNoA11yViolations(container);
  });

  it('renders a hostile string as inert text', () => {
    const hostile = '<img src=x onerror="window.__pwned = true">';
    const { container } = renderState({ status: 'success', data: [hostile] });
    expect(container.querySelector('img')).toBeNull();
    expect(screen.getByText(hostile)).toBeTruthy();
  });
});

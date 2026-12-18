/**
 * @vitest-environment jsdom
 */
import { Counter } from '@/components/Counter';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('Counter', () => {
  it('рендерит счётчик с анимацией count', () => {
    render(<Counter value={128} animation="count" />);

    expect(
      document.querySelector('[data-animation="count"]'),
    ).toBeTruthy();
  });

  it('показывает итоговое значение value', async () => {
    render(<Counter value={42} animation="count" />);

    await waitFor(() => {
      expect(screen.getByText('42')).toBeTruthy();
    });
  });

  it('вызывает onClick при as="button"', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <Counter value={5} animation="count" as="button" onClick={onClick} />,
    );

    await user.click(screen.getByRole('button'));

    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
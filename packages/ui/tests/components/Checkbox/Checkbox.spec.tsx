/**
 * @vitest-environment jsdom
 */
import { Checkbox } from '@/components/Checkbox';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('Checkbox', () => {
  it('рендерит чекбокс', () => {
    render(<Checkbox aria-label="Согласие" />);

    expect(screen.getByRole('checkbox', { name: 'Согласие' })).toBeTruthy();
  });

  it('отражает data-variant', () => {
    render(<Checkbox aria-label="Согласие" variant="outline" />);

    expect(
      screen.getByRole('checkbox', { name: 'Согласие' }).getAttribute(
        'data-variant',
      ),
    ).toBe('outline');
  });

  it('не вызывает onChange при isDisabled', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <Checkbox aria-label="Согласие" isDisabled onChange={onChange} />,
    );

    await user.click(screen.getByRole('checkbox', { name: 'Согласие' }));

    expect(onChange).not.toHaveBeenCalled();
  });
});
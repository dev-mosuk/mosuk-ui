/**
 * @vitest-environment jsdom
 */
import { Switch } from '@/components/Switch';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('Switch', () => {
  it('рендерит переключатель', () => {
    render(
      <Switch aria-label="Уведомления">
        <Switch.Thumb />
      </Switch>,
    );

    expect(screen.getByRole('switch', { name: 'Уведомления' })).toBeTruthy();
  });

  it('отражает variant на data-атрибуте', () => {
    render(
      <Switch variant="secondary" aria-label="Режим">
        <Switch.Thumb />
      </Switch>,
    );

    expect(
      screen.getByRole('switch', { name: 'Режим' }).getAttribute('data-variant'),
    ).toBe('secondary');
  });

  it('вызывает onChange при клике', () => {
    const onChange = vi.fn();

    render(
      <Switch onChange={onChange} aria-label="Переключатель">
        <Switch.Thumb />
      </Switch>,
    );

    fireEvent.click(screen.getByRole('switch', { name: 'Переключатель' }));

    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('не вызывает onChange при isDisabled', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <Switch isDisabled onChange={onChange} aria-label="Заблокирован">
        <Switch.Thumb />
      </Switch>,
    );

    await user.click(screen.getByRole('switch', { name: 'Заблокирован' }));

    expect(onChange).not.toHaveBeenCalled();
  });
});
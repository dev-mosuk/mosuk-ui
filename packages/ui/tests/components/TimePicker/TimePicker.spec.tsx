/**
 * @vitest-environment jsdom
 */
import { TimePicker } from '@/components/TimePicker';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('TimePicker', () => {
  it('рендерит кнопку выбора времени', () => {
    render(<TimePicker aria-label="Время начала" />);

    expect(screen.getByRole('button', { name: 'Время начала' })).toBeTruthy();
  });

  it('показывает placeholder в DOM', () => {
    render(
      <TimePicker aria-label="Время" placeholder="Выберите время" />,
    );

    expect(screen.getByText('Выберите время')).toBeTruthy();
  });

  it('открывает список часов по клику', async () => {
    const user = userEvent.setup();

    render(<TimePicker aria-label="Время" />);

    await user.click(screen.getByRole('button', { name: 'Время' }));

    expect(screen.getByRole('listbox', { name: 'Час' })).toBeTruthy();
  });

  it('не открывает попап при isDisabled', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();

    render(
      <TimePicker isDisabled aria-label="Время" onOpenChange={onOpenChange} />,
    );

    await user.click(screen.getByRole('button', { name: 'Время' }));

    expect(onOpenChange).not.toHaveBeenCalled();
    expect(screen.queryByRole('listbox', { name: 'Час' })).toBeNull();
  });
});
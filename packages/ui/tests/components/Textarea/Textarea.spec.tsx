/**
 * @vitest-environment jsdom
 */
import { Textarea } from '@/components/Textarea';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('Textarea', () => {
  it('рендерит поле ввода', () => {
    render(<Textarea aria-label="Комментарий" />);

    expect(screen.getByRole('textbox', { name: 'Комментарий' })).toBeTruthy();
  });

  it('отражает placeholder в DOM', () => {
    render(<Textarea aria-label="Текст" placeholder="Введите сообщение" />);

    expect(
      screen.getByRole('textbox', { name: 'Текст' }).getAttribute('placeholder'),
    ).toBe('Введите сообщение');
  });

  it('принимает ввод пользователя', async () => {
    const user = userEvent.setup();

    render(<Textarea aria-label="Текст" defaultValue="" />);

    const field = screen.getByRole('textbox', { name: 'Текст' });
    await user.type(field, 'Привет');

    expect((field as HTMLTextAreaElement).value).toBe('Привет');
  });

  it('не принимает ввод при isDisabled', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <Textarea
        isDisabled
        aria-label="Текст"
        defaultValue="Было"
        onChange={onChange}
      />,
    );

    const field = screen.getByRole('textbox', { name: 'Текст' });
    await user.type(field, 'X');

    expect(onChange).not.toHaveBeenCalled();
    expect((field as HTMLTextAreaElement).value).toBe('Было');
  });
});
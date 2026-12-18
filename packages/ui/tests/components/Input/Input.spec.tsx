/**
 * @vitest-environment jsdom
 */
import { Input } from '@/components/Input';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

describe('Input', () => {
  it('рендерит поле ввода', () => {
    render(<Input placeholder="Введите значение" />);

    expect(screen.getByPlaceholderText('Введите значение')).toBeTruthy();
  });

  it('отмечает опасное состояние через aria-invalid', () => {
    render(<Input isDanger aria-label="Пароль" />);

    const input = screen.getByRole('textbox', { name: 'Пароль' });

    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(input.hasAttribute('data-danger')).toBe(true);
  });

  it('не принимает ввод при isDisabled', async () => {
    const user = userEvent.setup();

    render(<Input isDisabled defaultValue="" placeholder="Заблокировано" />);

    const input = screen.getByPlaceholderText('Заблокировано') as HTMLInputElement;

    expect(input.disabled).toBe(true);

    await user.type(input, 'текст');

    expect(input.value).toBe('');
  });
});
/**
 * @vitest-environment jsdom
 */
import { Input } from '@/components/Input';
import { InputGroup } from '@/components/InputGroup';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

describe('InputGroup', () => {
  it('рендерит группу с полем ввода', () => {
    render(
      <InputGroup>
        <Input placeholder="Сумма" />
      </InputGroup>,
    );

    expect(screen.getByRole('group')).toBeTruthy();
    expect(screen.getByPlaceholderText('Сумма')).toBeTruthy();
  });

  it('показывает префикс в DOM', () => {
    render(
      <InputGroup>
        <InputGroup.Prefix>₽</InputGroup.Prefix>
        <Input />
      </InputGroup>,
    );

    expect(screen.getByText('₽')).toBeTruthy();
  });

  it('блокирует ввод при isDisabled на группе', async () => {
    const user = userEvent.setup();

    render(
      <InputGroup isDisabled>
        <Input placeholder="Сумма" />
      </InputGroup>,
    );

    const input = screen.getByPlaceholderText('Сумма') as HTMLInputElement;

    expect(input.disabled).toBe(true);

    await user.type(input, '100');

    expect(input.value).toBe('');
  });
});
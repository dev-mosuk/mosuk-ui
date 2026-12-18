/**
 * @vitest-environment jsdom
 */
import { Button } from '@/components/Button';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('Button', () => {
  it('рендерит кнопку с текстом', () => {
    render(<Button>Нажми</Button>);

    expect(screen.getByRole('button', { name: 'Нажми' })).toBeTruthy();
  });

  it('отражает variant и isLoading на data-атрибутах', () => {
    const { rerender } = render(
      <Button variant="secondary">Кнопка</Button>,
    );

    const button = screen.getByRole('button', { name: 'Кнопка' });

    expect(button.getAttribute('data-variant')).toBe('secondary');
    expect(button.hasAttribute('data-loading')).toBe(false);

    rerender(
      <Button variant="outline" isLoading>
        Кнопка
      </Button>,
    );

    expect(button.getAttribute('data-variant')).toBe('outline');
    expect(button.getAttribute('data-loading')).toBe('true');
  });

  it('вызывает onClick', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(<Button onClick={onClick}>Кнопка</Button>);

    await user.click(screen.getByRole('button', { name: 'Кнопка' }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('не вызывает onClick когда isDisabled', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <Button isDisabled onClick={onClick}>
        Кнопка
      </Button>,
    );

    await user.click(screen.getByRole('button', { name: 'Кнопка' }));

    expect(onClick).not.toHaveBeenCalled();
  });
});
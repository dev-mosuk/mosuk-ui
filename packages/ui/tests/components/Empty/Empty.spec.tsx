/**
 * @vitest-environment jsdom
 */
import { Empty } from '@/components/Empty';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('Empty', () => {
  it('рендерит пустое состояние с текстом', () => {
    render(
      <Empty>
        <Empty.Subject>Пока пусто</Empty.Subject>
      </Empty>,
    );

    expect(screen.getByText('Пока пусто')).toBeTruthy();
  });

  it('отображает комментарий из дочернего слота', () => {
    render(
      <Empty>
        <Empty.Comment>Добавьте первый элемент</Empty.Comment>
      </Empty>,
    );

    expect(screen.getByText('Добавьте первый элемент')).toBeTruthy();
  });

  it('вызывает onClick на кнопке действия', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <Empty>
        <Empty.Button onClick={onClick}>Создать</Empty.Button>
      </Empty>,
    );

    await user.click(screen.getByRole('button', { name: 'Создать' }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
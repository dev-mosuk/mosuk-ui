/**
 * @vitest-environment jsdom
 */
import { Action } from '@/components/Action';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('Action', () => {
  it('рендерит дочерний текст', () => {
    render(<Action>Действие</Action>);

    expect(screen.getByText('Действие')).toBeTruthy();
  });

  it('отражает animation на data-animation', () => {
    render(<Action animation="shimmer">Действие</Action>);

    expect(screen.getByText('Действие').getAttribute('data-animation')).toBe(
      'shimmer',
    );
  });

  it('вызывает onClick при клике по кнопке', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <Action as="button" type="button" onClick={onClick}>
        Нажать
      </Action>,
    );

    await user.click(screen.getByRole('button', { name: 'Нажать' }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('не вызывает onClick когда isDisabled', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <Action as="button" type="button" isDisabled onClick={onClick}>
        Недоступно
      </Action>,
    );

    await user.click(screen.getByRole('button', { name: 'Недоступно' }));

    expect(onClick).not.toHaveBeenCalled();
  });
});
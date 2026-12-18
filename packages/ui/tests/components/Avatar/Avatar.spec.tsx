/**
 * @vitest-environment jsdom
 */
import { Avatar } from '@/components/Avatar';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('Avatar', () => {
  it('рендерит fallback с инициалами', () => {
    render(
      <Avatar>
        <Avatar.Fallback>МК</Avatar.Fallback>
      </Avatar>,
    );

    expect(screen.getByText('МК')).toBeTruthy();
  });

  it('отражает size на data-size', () => {
    render(
      <Avatar size={10}>
        <Avatar.Fallback>АБ</Avatar.Fallback>
      </Avatar>,
    );

    expect(screen.getByText('АБ').parentElement?.getAttribute('data-size')).toBe(
      '10',
    );
  });

  it('вызывает onClick при клике по кнопке-аватару', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <Avatar as="button" type="button" onClick={onClick}>
        <Avatar.Fallback>КЛ</Avatar.Fallback>
      </Avatar>,
    );

    await user.click(screen.getByRole('button', { name: 'КЛ' }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('не вызывает onClick когда isDisabled', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <Avatar as="button" type="button" isDisabled onClick={onClick}>
        <Avatar.Fallback>КЛ</Avatar.Fallback>
      </Avatar>,
    );

    await user.click(screen.getByRole('button', { name: 'КЛ' }));

    expect(onClick).not.toHaveBeenCalled();
  });
});
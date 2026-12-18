/**
 * @vitest-environment jsdom
 */
import { Button } from '@/components/Button';
import { ButtonGroup } from '@/components/ButtonGroup';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('ButtonGroup', () => {
  it('рендерит группу с дочерними кнопками', () => {
    render(
      <ButtonGroup>
        <Button>Один</Button>
        <Button>Два</Button>
      </ButtonGroup>,
    );

    expect(screen.getByRole('group')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Один' })).toBeTruthy();
  });

  it('отражает size на data-size', () => {
    render(
      <ButtonGroup size={8}>
        <Button>Кнопка</Button>
      </ButtonGroup>,
    );

    expect(screen.getByRole('group').getAttribute('data-size')).toBe('8');
  });

  it('вызывает onClick у дочерней кнопки', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <ButtonGroup>
        <Button onClick={onClick}>Нажать</Button>
      </ButtonGroup>,
    );

    await user.click(screen.getByRole('button', { name: 'Нажать' }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('не вызывает onClick у кнопки при isDisabled на группе', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <ButtonGroup isDisabled>
        <Button onClick={onClick}>Заблокировано</Button>
      </ButtonGroup>,
    );

    await user.click(screen.getByRole('button', { name: 'Заблокировано' }));

    expect(onClick).not.toHaveBeenCalled();
  });
});
/**
 * @vitest-environment jsdom
 */
import { Button } from '@/components/Button';
import { ButtonActions } from '@/components/ButtonActions';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('ButtonActions', () => {
  it('рендерит навигацию с дочерними кнопками', () => {
    render(
      <ButtonActions>
        <Button>Сохранить</Button>
        <Button>Отмена</Button>
      </ButtonActions>,
    );

    expect(screen.getByRole('navigation')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Сохранить' })).toBeTruthy();
  });

  it('отражает align на data-align', () => {
    render(
      <ButtonActions align={ButtonActions.ENUMS.Align.End}>
        <Button>Действие</Button>
      </ButtonActions>,
    );

    expect(screen.getByRole('navigation').getAttribute('data-align')).toBe(
      'end',
    );
  });

  it('вызывает onClick у вложенной кнопки', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <ButtonActions>
        <Button onClick={onClick}>Выполнить</Button>
      </ButtonActions>,
    );

    await user.click(screen.getByRole('button', { name: 'Выполнить' }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('ставит aria-disabled на корне при isDisabled', () => {
    render(
      <ButtonActions isDisabled>
        <Button>Действие</Button>
      </ButtonActions>,
    );

    expect(screen.getByRole('navigation').getAttribute('aria-disabled')).toBe(
      'true',
    );
  });
});
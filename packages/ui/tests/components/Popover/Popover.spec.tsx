/**
 * @vitest-environment jsdom
 */
import { Popover } from '@/components/Popover';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

describe('Popover', () => {
  it('рендерит триггер открытия', () => {
    render(
      <Popover keepMounted>
        <Popover.Open>Открыть</Popover.Open>
        <Popover.Overview>
          <Popover.Overview.Popup>Содержимое</Popover.Overview.Popup>
        </Popover.Overview>
      </Popover>,
    );

    expect(screen.getByRole('button', { name: 'Открыть' })).toBeTruthy();
  });

  it('отражает variant popup на data-variant', async () => {
    const user = userEvent.setup();

    render(
      <Popover keepMounted>
        <Popover.Open>Меню</Popover.Open>
        <Popover.Overview>
          <Popover.Overview.Popup variant="secondary">
            Панель
          </Popover.Overview.Popup>
        </Popover.Overview>
      </Popover>,
    );

    await user.click(screen.getByRole('button', { name: 'Меню' }));

    const panel = await screen.findByText('Панель');

    expect(panel.getAttribute('data-variant')).toBe('secondary');
  });

  it('показывает содержимое после клика по триггеру', async () => {
    const user = userEvent.setup();

    render(
      <Popover keepMounted>
        <Popover.Open>Открыть</Popover.Open>
        <Popover.Overview>
          <Popover.Overview.Popup>Текст поповера</Popover.Overview.Popup>
        </Popover.Overview>
      </Popover>,
    );

    await user.click(screen.getByRole('button', { name: 'Открыть' }));

    expect(await screen.findByText('Текст поповера')).toBeTruthy();
  });
});
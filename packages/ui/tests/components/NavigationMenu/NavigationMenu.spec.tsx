/**
 * @vitest-environment jsdom
 */
import { NavigationMenu } from '@/components/NavigationMenu';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

describe('NavigationMenu', () => {
  it('рендерит пункт меню с триггером', () => {
    render(
      <NavigationMenu>
        <NavigationMenu.List>
          <NavigationMenu.Item>
            <NavigationMenu.Open>Продукты</NavigationMenu.Open>
            <NavigationMenu.Content>Описание</NavigationMenu.Content>
          </NavigationMenu.Item>
        </NavigationMenu.List>
        <NavigationMenu.Viewport />
      </NavigationMenu>,
    );

    expect(screen.getByRole('button', { name: 'Продукты' })).toBeTruthy();
  });

  it('не открывает панель когда триггер isDisabled', async () => {
    const user = userEvent.setup();

    render(
      <NavigationMenu>
        <NavigationMenu.List>
          <NavigationMenu.Item>
            <NavigationMenu.Open isDisabled>Раздел</NavigationMenu.Open>
            <NavigationMenu.Content>Скрытый текст</NavigationMenu.Content>
          </NavigationMenu.Item>
        </NavigationMenu.List>
        <NavigationMenu.Viewport />
      </NavigationMenu>,
    );

    await user.click(screen.getByRole('button', { name: 'Раздел' }));

    expect(screen.queryByText('Скрытый текст')).toBeNull();
  });

  it('показывает контент после клика по триггеру', async () => {
    const user = userEvent.setup();

    render(
      <NavigationMenu>
        <NavigationMenu.List>
          <NavigationMenu.Item>
            <NavigationMenu.Open>Услуги</NavigationMenu.Open>
            <NavigationMenu.Content>Каталог услуг</NavigationMenu.Content>
          </NavigationMenu.Item>
        </NavigationMenu.List>
        <NavigationMenu.Viewport />
      </NavigationMenu>,
    );

    await user.click(screen.getByRole('button', { name: 'Услуги' }));

    expect(await screen.findByText('Каталог услуг')).toBeTruthy();
  });
});
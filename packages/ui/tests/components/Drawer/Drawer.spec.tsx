/**
 * @vitest-environment jsdom
 */
import { Drawer } from '@/components/Drawer';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

function Example() {
  return (
    <Drawer direction="bottom">
      <Drawer.Open>Открыть шторку</Drawer.Open>
      <Drawer.Viewport>
        <Drawer.Viewport.Popup>
          <Drawer.Viewport.Popup.Body>Содержимое шторки</Drawer.Viewport.Popup.Body>
        </Drawer.Viewport.Popup>
      </Drawer.Viewport>
    </Drawer>
  );
}

describe('Drawer', () => {
  it('рендерит кнопку открытия', () => {
    render(<Example />);

    expect(screen.getByRole('button', { name: 'Открыть шторку' })).toBeTruthy();
  });

  it('показывает содержимое после клика по триггеру', async () => {
    const user = userEvent.setup();

    render(<Example />);

    await user.click(screen.getByRole('button', { name: 'Открыть шторку' }));

    expect(await screen.findByText('Содержимое шторки')).toBeTruthy();
  });

  it('закрывает шторку по Escape', async () => {
    const user = userEvent.setup();

    render(<Example />);

    await user.click(screen.getByRole('button', { name: 'Открыть шторку' }));
    expect(await screen.findByText('Содержимое шторки')).toBeTruthy();

    await user.keyboard('{Escape}');

    expect(screen.queryByText('Содержимое шторки')).toBeNull();
  });
});
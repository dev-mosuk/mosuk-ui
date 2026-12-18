/**
 * @vitest-environment jsdom
 */
import { Dialog } from '@/components/Dialog';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

function Example({ variant }: { variant?: 'primary' | 'secondary' }) {
  return (
    <Dialog>
      <Dialog.Open>Открыть диалог</Dialog.Open>
      <Dialog.Viewport>
        <Dialog.Viewport.Popup variant={variant}>
          <Dialog.Viewport.Popup.Body>Текст диалога</Dialog.Viewport.Popup.Body>
        </Dialog.Viewport.Popup>
      </Dialog.Viewport>
    </Dialog>
  );
}

describe('Dialog', () => {
  it('рендерит кнопку открытия', () => {
    render(<Example />);

    expect(screen.getByRole('button', { name: 'Открыть диалог' })).toBeTruthy();
  });

  it('показывает содержимое после клика по триггеру', async () => {
    const user = userEvent.setup();

    render(<Example variant="secondary" />);

    await user.click(screen.getByRole('button', { name: 'Открыть диалог' }));

    const body = await screen.findByText('Текст диалога');

    expect(body).toBeTruthy();
    expect(body.closest('[data-variant]')?.getAttribute('data-variant')).toBe(
      'secondary',
    );
  });

  it('закрывает диалог по Escape', async () => {
    const user = userEvent.setup();

    render(<Example />);

    await user.click(screen.getByRole('button', { name: 'Открыть диалог' }));
    expect(await screen.findByText('Текст диалога')).toBeTruthy();

    await user.keyboard('{Escape}');

    expect(screen.queryByText('Текст диалога')).toBeNull();
  });
});
/**
 * @vitest-environment jsdom
 */
import { ContextMenu } from '@/components/ContextMenu';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

function Example({ isDisabled }: { isDisabled?: boolean }) {
  return (
    <ContextMenu isDisabled={isDisabled}>
      <ContextMenu.Open data-testid="context-trigger">Область</ContextMenu.Open>
      <ContextMenu.Overview>
        <ContextMenu.Overview.Popup>
          <button type="button">Действие</button>
        </ContextMenu.Overview.Popup>
      </ContextMenu.Overview>
    </ContextMenu>
  );
}

describe('ContextMenu', () => {
  it('рендерит триггер контекстного меню', () => {
    render(<Example />);

    expect(screen.getByTestId('context-trigger')).toBeTruthy();
    expect(screen.getByText('Область')).toBeTruthy();
  });

  it('показывает пункт меню после вызова контекстного меню', async () => {
    render(<Example />);

    fireEvent.contextMenu(screen.getByTestId('context-trigger'));

    expect(await screen.findByRole('button', { name: 'Действие' })).toBeTruthy();
  });

  it('не открывает меню при isDisabled', async () => {
    render(<Example isDisabled />);

    fireEvent.contextMenu(screen.getByTestId('context-trigger'));

    expect(screen.queryByRole('button', { name: 'Действие' })).toBeNull();
  });
});
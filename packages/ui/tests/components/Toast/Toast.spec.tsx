/**
 * @vitest-environment jsdom
 */
import { Toast } from '@/components/Toast';
import { Toast as BaseUiToast } from '@base-ui/react/toast';
import { render, screen } from '@testing-library/react';
import type { ReactElement } from 'react';
import { describe, expect, it } from 'vitest';

const toastFixture = {
  id: 'toast-1',
  title: 'Готово',
  description: 'Изменения сохранены',
} as Toast.Item.Props['toast'];

function renderWithToastProvider(ui: ReactElement) {
  const manager = BaseUiToast.createToastManager();

  return render(
    <BaseUiToast.Provider toastManager={manager}>{ui}</BaseUiToast.Provider>,
  );
}

describe('Toast', () => {
  it('рендерит корень с переданным toast', () => {
    renderWithToastProvider(
      <Toast toast={toastFixture}>
        <span>Содержимое</span>
      </Toast>,
    );

    expect(screen.getByText('Содержимое')).toBeTruthy();
  });

  it('показывает заголовок и описание через Toast.Item', () => {
    renderWithToastProvider(<Toast.Item toast={toastFixture} />);

    expect(screen.getByText('Готово')).toBeTruthy();
    expect(screen.getByText('Изменения сохранены')).toBeTruthy();
  });

  it('отражает isDisabled на data-disabled', () => {
    renderWithToastProvider(
      <Toast toast={toastFixture} isDisabled>
        Сообщение
      </Toast>,
    );

    expect(
      screen.getByText('Сообщение').closest('[data-disabled]'),
    ).toBeTruthy();
  });
});
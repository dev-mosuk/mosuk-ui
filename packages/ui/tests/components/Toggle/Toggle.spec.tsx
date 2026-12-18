/**
 * @vitest-environment jsdom
 */
import { Toggle } from '@/components/Toggle';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ComponentProps } from 'react';
import { describe, expect, it, vi } from 'vitest';

function renderToggle(
  props: Omit<ComponentProps<typeof Toggle>, 'children'> = {},
) {
  return render(
    <Toggle defaultValue="grid" {...props}>
      <Toggle.Button value="grid">Сетка</Toggle.Button>
      <Toggle.Button value="list">Список</Toggle.Button>
      <Toggle.Indicator />
    </Toggle>,
  );
}

describe('Toggle', () => {
  it('рендерит группу переключателей', () => {
    renderToggle();

    expect(screen.getByRole('tab', { name: 'Сетка' })).toBeTruthy();
    expect(screen.getByRole('tab', { name: 'Список' })).toBeTruthy();
  });

  it('отражает variant на data-атрибуте', () => {
    const { container } = renderToggle({ variant: 'outline' });

    expect(container.querySelector('[data-variant="outline"]')).toBeTruthy();
  });

  it('вызывает onChange при выборе опции', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    renderToggle({ onChange });

    await user.click(screen.getByRole('tab', { name: 'Список' }));

    expect(onChange).toHaveBeenCalledWith('list');
  });
});
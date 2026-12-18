/**
 * @vitest-environment jsdom
 */
import { ColorPicker, parseColor } from '@/components/ColorPicker';
import { ColorSwatch } from '@/components/ColorSwatch';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { useState } from 'react';

function ColorPickerFixture({
  onChange,
}: {
  onChange?: (color: ReturnType<typeof parseColor>) => void;
}) {
  const [color, setColor] = useState(parseColor('#7c3aed'));

  return (
    <ColorPicker
      value={color}
      onChange={(next) => {
        setColor(next);
        onChange?.(next);
      }}
    >
      <ColorPicker.Trigger aria-label="Выбор цвета">
        <ColorSwatch color={color} aria-hidden />
      </ColorPicker.Trigger>
      <ColorPicker.Popover>
        <div>Палитра</div>
      </ColorPicker.Popover>
    </ColorPicker>
  );
}

describe('ColorPicker', () => {
  it('рендерит кнопку-триггер', () => {
    render(<ColorPickerFixture />);

    expect(screen.getByRole('button', { name: 'Выбор цвета' })).toBeTruthy();
  });

  it('показывает образец цвета внутри триггера', () => {
    render(<ColorPickerFixture />);

    expect(screen.getByRole('img')).toBeTruthy();
  });

  it('не открывает палитру при isDisabled на триггере', async () => {
    const user = userEvent.setup();

    render(
      <ColorPicker value={parseColor('#7c3aed')} onChange={() => {}}>
        <ColorPicker.Trigger isDisabled aria-label="Выбор цвета">
          <ColorSwatch color={parseColor('#7c3aed')} aria-hidden />
        </ColorPicker.Trigger>
        <ColorPicker.Popover>
          <div>Палитра</div>
        </ColorPicker.Popover>
      </ColorPicker>,
    );

    await user.click(screen.getByRole('button', { name: 'Выбор цвета' }));

    expect(screen.queryByText('Палитра')).toBeNull();
  });
});
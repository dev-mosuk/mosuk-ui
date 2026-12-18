/**
 * @vitest-environment jsdom
 */
import { parseColor } from '@/components/ColorPicker';
import { ColorSwatchPicker } from '@/components/ColorSwatchPicker';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { useState } from 'react';
import type { Color } from 'react-stately/Color';

const PRESET = ['#ef4444', '#3b82f6'] as const;

function ColorSwatchPickerFixture({
  onChange,
  layout,
}: {
  onChange?: (color: Color) => void;
  layout?: 'grid' | 'stack';
}) {
  const [color, setColor] = useState<Color>(parseColor('#3b82f6'));

  return (
    <ColorSwatchPicker
      value={color}
      onChange={(next) => {
        setColor(next);
        onChange?.(next);
      }}
      layout={layout}
      aria-label="Палитра"
    >
      {PRESET.map((hex, index) => (
        <ColorSwatchPicker.Item key={index} color={parseColor(hex)}>
          <ColorSwatchPicker.Swatch />
        </ColorSwatchPicker.Item>
      ))}
    </ColorSwatchPicker>
  );
}

describe('ColorSwatchPicker', () => {
  it('рендерит палитру образцов', () => {
    render(<ColorSwatchPickerFixture />);

    expect(screen.getByRole('listbox', { name: 'Палитра' })).toBeTruthy();
  });

  it('отражает layout на data-layout', () => {
    render(<ColorSwatchPickerFixture layout="grid" />);

    expect(
      screen
        .getByRole('listbox', { name: 'Палитра' })
        .getAttribute('data-layout'),
    ).toBe('grid');
  });

  it('вызывает onChange при выборе образца', () => {
    const onChange = vi.fn();

    render(<ColorSwatchPickerFixture onChange={onChange} />);

    const options = screen.getAllByRole('option');
    const other = options.find(
      (option) => option.getAttribute('aria-selected') !== 'true',
    );

    expect(other).toBeTruthy();

    fireEvent.click(other!);

    expect(onChange).toHaveBeenCalled();
  });
});
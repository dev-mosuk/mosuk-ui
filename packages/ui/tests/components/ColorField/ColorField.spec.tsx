/**
 * @vitest-environment jsdom
 */
import { ColorField } from '@/components/ColorField';
import { parseColor } from '@/components/ColorPicker';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { useState } from 'react';
import type { Color } from 'react-stately/Color';

function ColorFieldFixture({ isFullWidth }: { isFullWidth?: boolean }) {
  const [color, setColor] = useState<Color | null>(parseColor('#2563eb'));

  return (
    <ColorField
      value={color}
      onChange={setColor}
      isFullWidth={isFullWidth}
      aria-label="Цвет"
    >
      <ColorField.Group>
        <ColorField.Input />
      </ColorField.Group>
    </ColorField>
  );
}

describe('ColorField', () => {
  it('рендерит поле ввода цвета', () => {
    render(<ColorFieldFixture />);

    expect(screen.getByRole('textbox', { name: 'Цвет' })).toBeTruthy();
  });

  it('отражает isFullWidth на data-full-width', () => {
    render(<ColorFieldFixture isFullWidth />);

    const field = screen.getByRole('textbox', { name: 'Цвет' }).closest(
      '[data-full-width]',
    );

    expect(field?.getAttribute('data-full-width')).toBe('true');
  });

  it('не вызывает onChange при isDisabled', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <ColorField
        value={parseColor('#2563eb')}
        onChange={onChange}
        isDisabled
        aria-label="Цвет"
      >
        <ColorField.Group>
          <ColorField.Input />
        </ColorField.Group>
      </ColorField>,
    );

    const input = screen.getByRole('textbox', { name: 'Цвет' });

    await user.type(input, '#ff0000');

    expect(onChange).not.toHaveBeenCalled();
    expect(input.getAttribute('disabled')).toBe('');
  });
});
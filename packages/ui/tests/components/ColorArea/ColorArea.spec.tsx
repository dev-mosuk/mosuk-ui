/**
 * @vitest-environment jsdom
 */
import { ColorArea } from '@/components/ColorArea';
import { ColorPicker, parseColor } from '@/components/ColorPicker';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useState } from 'react';

function ColorAreaFixture({
  isShowDots,
  onChange,
}: {
  isShowDots?: boolean;
  onChange?: (color: ReturnType<typeof parseColor>) => void;
}) {
  const [color, setColor] = useState(parseColor('#2563eb'));

  return (
    <ColorPicker
      value={color}
      onChange={(next) => {
        setColor(next);
        onChange?.(next);
      }}
    >
      <ColorArea aria-label="Область цвета" isShowDots={isShowDots}>
        <ColorArea.Thumb />
      </ColorArea>
    </ColorPicker>
  );
}

describe('ColorArea', () => {
  it('рендерит область выбора цвета', () => {
    render(<ColorAreaFixture />);

    expect(
      screen.getByRole('group', { name: /Область цвета/ }),
    ).toBeTruthy();
  });

  it('отражает isShowDots на data-show-dots', () => {
    render(<ColorAreaFixture isShowDots />);

    const area = screen.getByRole('group', { name: /Область цвета/ });

    expect(area.getAttribute('data-show-dots')).toBe('true');
  });

  it('вызывает onChange при сдвиге слайдера', () => {
    const onChange = vi.fn();

    render(<ColorAreaFixture onChange={onChange} />);

    const slider = screen.getByRole('slider', { name: /Область цвета/ });

    fireEvent.keyDown(slider, { key: 'ArrowRight' });

    expect(onChange).toHaveBeenCalled();
  });
});
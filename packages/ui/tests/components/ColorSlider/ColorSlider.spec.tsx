/**
 * @vitest-environment jsdom
 */
import { ColorPicker, parseColor } from '@/components/ColorPicker';
import { ColorSlider } from '@/components/ColorSlider';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { useState } from 'react';

function ColorSliderFixture({
  onChange,
  orientation,
}: {
  onChange?: (color: ReturnType<typeof parseColor>) => void;
  orientation?: 'horizontal' | 'vertical';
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
      <ColorSlider channel="hue" orientation={orientation} aria-label="Оттенок">
        <ColorSlider.Track>
          <ColorSlider.Thumb />
        </ColorSlider.Track>
      </ColorSlider>
    </ColorPicker>
  );
}

describe('ColorSlider', () => {
  it('рендерит слайдер оттенка', () => {
    render(<ColorSliderFixture />);

    expect(screen.getByRole('slider', { name: 'Оттенок' })).toBeTruthy();
  });

  it('отражает orientation на группе слайдера', () => {
    render(<ColorSliderFixture orientation="vertical" />);

    const slider = screen.getByRole('slider', { name: 'Оттенок' });

    expect(slider.closest('[data-orientation]')?.getAttribute('data-orientation')).toBe(
      'vertical',
    );
  });

  it('вызывает onChange при взаимодействии со слайдером', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(<ColorSliderFixture onChange={onChange} />);

    const slider = screen.getByRole('slider', { name: 'Оттенок' });

    slider.focus();
    await user.keyboard('{ArrowRight}');

    expect(onChange).toHaveBeenCalled();
  });
});
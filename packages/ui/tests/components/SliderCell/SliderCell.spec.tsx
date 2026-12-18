/**
 * @vitest-environment jsdom
 */
import { CellSlider } from '@/components/SliderCell';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ComponentProps } from 'react';
import { describe, expect, it, vi } from 'vitest';

function renderCellSlider(props: ComponentProps<typeof CellSlider> = {}) {
  return render(
    <CellSlider defaultValue={55} {...props}>
      <CellSlider.Label>Яркость</CellSlider.Label>
      <CellSlider.Value />
      <CellSlider.Track>
        <CellSlider.Indicator />
        <CellSlider.Thumb />
      </CellSlider.Track>
    </CellSlider>,
  );
}

describe('SliderCell', () => {
  it('рендерит слайдер с подписью', () => {
    renderCellSlider();

    expect(screen.getByText('Яркость')).toBeTruthy();
    expect(screen.getByRole('slider')).toBeTruthy();
  });

  it('отражает variant на корневом data-атрибуте', () => {
    const { container } = renderCellSlider({ variant: 'outline' });

    expect(container.querySelector('[data-variant="outline"]')).toBeTruthy();
  });

  it('не вызывает onValueChange при isDisabled', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    renderCellSlider({ isDisabled: true, onValueChange });

    const slider = screen.getByRole('slider');
    slider.focus();
    await user.keyboard('{ArrowRight}');

    expect(onValueChange).not.toHaveBeenCalled();
  });
});
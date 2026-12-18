/**
 * @vitest-environment jsdom
 */
import { Slider } from '@/components/Slider';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ComponentProps } from 'react';
import { describe, expect, it, vi } from 'vitest';

function renderSlider(props: ComponentProps<typeof Slider> = {}) {
  return render(
    <Slider defaultValue={40} {...props}>
      <Slider.Value />
      <Slider.Track>
        <Slider.Indicator />
        <Slider.Thumb aria-label="Громкость" />
      </Slider.Track>
    </Slider>,
  );
}

describe('Slider', () => {
  it('рендерит слайдер', () => {
    renderSlider();

    expect(screen.getByLabelText('Громкость')).toBeTruthy();
  });

  it('отражает variant на корневом data-атрибуте', () => {
    const { container } = renderSlider({ variant: 'secondary' });

    expect(
      container.querySelector('[data-variant="secondary"]'),
    ).toBeTruthy();
  });

  it('не реагирует на ввод при isDisabled', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    renderSlider({ isDisabled: true, onValueChange });

    const slider = screen.getByLabelText('Громкость');

    await user.click(slider);
    await user.keyboard('{ArrowRight}');

    expect(onValueChange).not.toHaveBeenCalled();
  });
});
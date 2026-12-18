/**
 * @vitest-environment jsdom
 */
import { Stepper } from '@/components/Stepper';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ComponentProps } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

function renderStepper(
  props: Omit<ComponentProps<typeof Stepper>, 'children'> = {},
) {
  return render(
    <Stepper aria-label="Шаги оформления" {...props}>
      <Stepper.Step />
      <Stepper.Progress />
      <Stepper.Step />
      <Stepper.Progress />
      <Stepper.Step />
    </Stepper>,
  );
}

describe('Stepper', () => {
  beforeEach(() => {
    HTMLElement.prototype.hasPointerCapture = vi.fn().mockReturnValue(false);
    HTMLElement.prototype.releasePointerCapture = vi.fn();
    HTMLElement.prototype.setPointerCapture = vi.fn();
  });

  it('рендерит степпер с шагами', () => {
    renderStepper();

    expect(screen.getByLabelText('Шаги оформления')).toBeTruthy();
    expect(screen.getAllByRole('button').length).toBeGreaterThanOrEqual(3);
  });

  it('отражает orientation на data-атрибуте', () => {
    const { container } = renderStepper({ orientation: 'vertical' });

    expect(
      container.querySelector('[data-orientation="vertical"]'),
    ).toBeTruthy();
  });

  it('переключает шаг по клику при onStepChange', async () => {
    const user = userEvent.setup();
    const onStepChange = vi.fn();

    renderStepper({ step: 0, onStepChange });

    const steps = screen.getAllByRole('button');
    await user.click(steps[1]!);

    expect(onStepChange).toHaveBeenCalledWith(1);
  });
});
/**
 * @vitest-environment jsdom
 */
import { Hint } from '@/components/Hint';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('Hint', () => {
  it('рендерит подсказку с текстом', () => {
    render(<Hint>Подсказка для формы</Hint>);

    expect(screen.getByText('Подсказка для формы')).toBeTruthy();
  });

  it('прокидывает публичный type в data-type', () => {
    const { container } = render(
      <Hint type="p3" variant="tertiary">
        Мелкий текст
      </Hint>,
    );

    const node = container.firstElementChild;

    expect(node?.getAttribute('data-type')).toBe('p3');
    expect(node?.getAttribute('data-variant')).toBe('tertiary');
  });

  it('вызывает onPointerDown по клику', async () => {
    const user = userEvent.setup();
    const onPointerDown = vi.fn();

    render(<Hint onPointerDown={onPointerDown}>Нажми</Hint>);

    await user.click(screen.getByText('Нажми'));

    expect(onPointerDown).toHaveBeenCalledTimes(1);
  });
});
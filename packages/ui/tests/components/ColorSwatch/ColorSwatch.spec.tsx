/**
 * @vitest-environment jsdom
 */
import { parseColor } from '@/components/ColorPicker';
import { ColorSwatch } from '@/components/ColorSwatch';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('ColorSwatch', () => {
  it('рендерит образец цвета', () => {
    render(
      <ColorSwatch color={parseColor('#3b82f6')} aria-label="Синий" />,
    );

    expect(screen.getByRole('img', { name: /Синий/ })).toBeTruthy();
  });

  it('отражает size и shape на data-атрибутах', () => {
    render(
      <ColorSwatch
        color={parseColor('#3b82f6')}
        size="md"
        shape="circle"
        aria-label="Синий"
      />,
    );

    const swatch = screen.getByRole('img', { name: /Синий/ });

    expect(swatch.getAttribute('data-size')).toBe('md');
    expect(swatch.getAttribute('data-shape')).toBe('circle');
  });

  it('вызывает onClick при клике', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <ColorSwatch
        color={parseColor('#3b82f6')}
        aria-label="Синий"
        onClick={onClick}
      />,
    );

    await user.click(screen.getByRole('img', { name: /Синий/ }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
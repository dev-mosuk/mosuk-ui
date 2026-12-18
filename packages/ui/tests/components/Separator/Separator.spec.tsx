/**
 * @vitest-environment jsdom
 */
import { Separator } from '@/components/Separator';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

describe('Separator', () => {
  it('рендерит разделитель по умолчанию', () => {
    render(<Separator aria-label="Разделитель" />);

    expect(screen.getByRole('separator', { name: 'Разделитель' })).toBeTruthy();
  });

  it('отражает orientation в aria-orientation', () => {
    render(
      <Separator orientation="vertical" aria-label="Вертикальный" />,
    );

    expect(
      screen.getByRole('separator', { name: 'Вертикальный' }).getAttribute(
        'aria-orientation',
      ),
    ).toBe('vertical');
  });

  it('поддерживает кастомный as в DOM', () => {
    render(<Separator as="div" role="separator" aria-label="Линия" />);

    expect(screen.getByRole('separator', { name: 'Линия' }).tagName).toBe('DIV');
  });
});
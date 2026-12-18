/**
 * @vitest-environment jsdom
 */
import { Badge } from '@/components/Badge';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('Badge', () => {
  it('рендерит текст бейджа', () => {
    render(<Badge>Новое</Badge>);

    expect(screen.getByText('Новое')).toBeTruthy();
  });

  it('пробрасывает aria-label на корневой элемент', () => {
    render(<Badge aria-label="Уведомления">3</Badge>);

    expect(screen.getByLabelText('Уведомления')).toBeTruthy();
  });

  it('отражает variant точки на data-variant', () => {
    render(
      <Badge>
        Почта
        <Badge.Dot variant={Badge.ENUMS.Variant.Outline} aria-hidden />
      </Badge>,
    );

    const dot = screen.getByText('Почта').parentElement?.querySelector(
      '[data-variant="outline"]',
    );

    expect(dot).toBeTruthy();
  });

  it('вызывает onPointerDown у Badge.Dot', async () => {
    const user = userEvent.setup();
    const onPointerDown = vi.fn();

    render(
      <Badge>
        <Badge.Dot onPointerDown={onPointerDown}>1</Badge.Dot>
      </Badge>,
    );

    await user.pointer({ target: screen.getByText('1'), keys: '[MouseLeft>]' });

    expect(onPointerDown).toHaveBeenCalledTimes(1);
  });
});
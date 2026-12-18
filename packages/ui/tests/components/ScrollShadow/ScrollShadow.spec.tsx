/**
 * @vitest-environment jsdom
 */
import { ScrollShadow } from '@/components/ScrollShadow';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('ScrollShadow', () => {
  it('рендерит дочерний контент', () => {
    render(
      <ScrollShadow>
        <p>Длинный контент</p>
      </ScrollShadow>,
    );

    expect(screen.getByText('Длинный контент')).toBeTruthy();
  });

  it('отражает orientation на data-orientation', () => {
    render(
      <ScrollShadow orientation="horizontal">
        <span>Блок</span>
      </ScrollShadow>,
    );

    expect(
      screen.getByText('Блок').parentElement?.getAttribute('data-orientation'),
    ).toBe('horizontal');
  });

  it('пробрасывает клик на дочерний элемент', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <ScrollShadow>
        <button type="button" onClick={onClick}>
          Нажми
        </button>
      </ScrollShadow>,
    );

    await user.click(screen.getByRole('button', { name: 'Нажми' }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
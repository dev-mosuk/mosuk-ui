/**
 * @vitest-environment jsdom
 */
import { Keyboard } from '@/components/Keyboard';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('Keyboard', () => {
  it('рендерит клавиатурную подсказку с клавишей', () => {
    render(
      <Keyboard>
        <Keyboard.Key>Ctrl</Keyboard.Key>
      </Keyboard>,
    );

    expect(screen.getByText('Ctrl')).toBeTruthy();
  });

  it('отражает variant на data-variant', () => {
    render(
      <Keyboard variant="secondary">
        <Keyboard.Key>K</Keyboard.Key>
      </Keyboard>,
    );

    expect(document.querySelector('kbd')?.getAttribute('data-variant')).toBe(
      'secondary',
    );
  });

  it('вызывает onClick при клике по кнопке-as', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <Keyboard as="button" type="button" onClick={onClick}>
        <Keyboard.Key>Enter</Keyboard.Key>
      </Keyboard>,
    );

    await user.click(screen.getByRole('button', { name: 'Enter' }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
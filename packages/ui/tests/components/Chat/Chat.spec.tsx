/**
 * @vitest-environment jsdom
 */
import { Chat } from '@/components/Chat';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('Chat', () => {
  it('рендерит дочерний текст', () => {
    render(<Chat>Диалог</Chat>);

    expect(screen.getByText('Диалог')).toBeTruthy();
  });

  it('пробрасывает aria-label на корневой div', () => {
    render(<Chat aria-label="Чат поддержки">Диалог</Chat>);

    expect(screen.getByLabelText('Чат поддержки')).toBeTruthy();
  });

  it('вызывает onClick по корню', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(<Chat onClick={onClick}>Диалог</Chat>);

    await user.click(screen.getByText('Диалог'));

    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
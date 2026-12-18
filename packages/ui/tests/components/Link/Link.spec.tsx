/**
 * @vitest-environment jsdom
 */
import { Link } from '@/components/Link';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('Link', () => {
  it('рендерит ссылку с текстом', () => {
    render(<Link href="/docs">Документация</Link>);

    expect(screen.getByRole('link', { name: 'Документация' })).toBeTruthy();
  });

  it('проставляет href на ссылке', () => {
    render(<Link href="/components/link">Раздел</Link>);

    expect(screen.getByRole('link', { name: 'Раздел' }).getAttribute('href')).toBe(
      '/components/link',
    );
  });

  it('вызывает onClick при клике', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <Link
        href="/docs"
        onClick={(event) => {
          event.preventDefault();
          onClick();
        }}
      >
        Перейти
      </Link>,
    );

    await user.click(screen.getByRole('link', { name: 'Перейти' }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
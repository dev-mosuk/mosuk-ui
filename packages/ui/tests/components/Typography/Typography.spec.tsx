/**
 * @vitest-environment jsdom
 */
import { Typography } from '@/components/Typography';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

describe('Typography', () => {
  it('рендерит текстовый блок', () => {
    render(<Typography>Заголовок страницы</Typography>);

    expect(screen.getByText('Заголовок страницы')).toBeTruthy();
  });

  it('отражает type через data-type', () => {
    render(
      <Typography type="h1" as="h1">
        Заголовок
      </Typography>,
    );

    expect(screen.getByRole('heading', { level: 1 }).getAttribute('data-type')).toBe(
      'h1',
    );
  });

  it('отражает isMuted на data-muted', () => {
    render(<Typography isMuted>Приглушённый текст</Typography>);

    expect(screen.getByText('Приглушённый текст').getAttribute('data-muted')).toBe(
      'true',
    );
  });
});
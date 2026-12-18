/**
 * @vitest-environment jsdom
 */
import { Skeleton } from '@/components/Skeleton';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

describe('Skeleton', () => {
  it('рендерит плейсхолдер', () => {
    render(<Skeleton aria-label="Загрузка" />);

    expect(screen.getByLabelText('Загрузка')).toBeTruthy();
  });

  it('отражает variant на data-атрибуте', () => {
    render(<Skeleton variant="secondary" aria-label="Блок" />);

    expect(screen.getByLabelText('Блок').getAttribute('data-variant')).toBe(
      'secondary',
    );
  });

  it('рендерит дочерний контент', () => {
    render(<Skeleton>Блок</Skeleton>);

    expect(screen.getByText('Блок')).toBeTruthy();
  });
});
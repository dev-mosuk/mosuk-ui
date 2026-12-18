/**
 * @vitest-environment jsdom
 */
import { ChartTooltip } from '@/components/ChartTooltip';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it } from 'vitest';

describe('ChartTooltip', () => {
  it('монтируется', () => {
    render(<ChartTooltip>Подсказка</ChartTooltip>);

    expect(screen.getByText('Подсказка')).toBeTruthy();
  });

  it('не рендерится при isActive=false', () => {
    render(<ChartTooltip isActive={false}>Скрыто</ChartTooltip>);

    expect(screen.queryByText('Скрыто')).toBeNull();
  });

  it('отражает variant в data-атрибуте', () => {
    const { container } = render(
      <ChartTooltip variant="inverted">T</ChartTooltip>,
    );

    expect(container.querySelector('[data-variant="inverted"]')?.textContent).toBe(
      'T',
    );
  });
});
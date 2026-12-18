/**
 * @vitest-environment jsdom
 */
import { ChartLegend } from '@/components/ChartLegend';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it } from 'vitest';

describe('ChartLegend', () => {
  it('монтируется', () => {
    render(<ChartLegend>Подпись</ChartLegend>);

    expect(screen.getByText('Подпись')).toBeTruthy();
  });

  it('отражает indicator в data-атрибуте', () => {
    const { container } = render(
      <ChartLegend indicator={ChartLegend.ENUMS.Indicator.Line}>A</ChartLegend>,
    );

    expect(
      container.querySelector('[data-indicator="line"]')?.textContent,
    ).toBe('A');
  });
});
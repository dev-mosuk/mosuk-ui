/**
 * @vitest-environment jsdom
 */
import { AreaChart } from '@/components/AreaChart';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('recharts', () => {
  const React = require('react');
  return {
    ResponsiveContainer: ({ children }: { children?: React.ReactNode }) =>
      React.createElement('div', { 'data-testid': 'responsive' }, children),
    AreaChart: ({
      children,
      data,
    }: {
      children?: React.ReactNode;
      data?: unknown[];
    }) =>
      React.createElement(
        'div',
        { 'data-recharts': 'area', 'data-points': data?.length ?? 0 },
        children,
      ),
  };
});

describe('AreaChart', () => {
  it('монтируется', () => {
    render(<AreaChart aria-label="область" />);

    expect(screen.getByLabelText('область')).toBeTruthy();
  });

  it('передаёт data в график recharts', () => {
    render(
      <AreaChart
        aria-label="область"
        data={[{ x: 1, y: 2 }]}
      />,
    );

    expect(screen.getByLabelText('область').querySelector('[data-points="1"]')).toBeTruthy();
  });
});
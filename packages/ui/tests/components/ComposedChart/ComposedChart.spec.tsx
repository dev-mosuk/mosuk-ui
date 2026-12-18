/**
 * @vitest-environment jsdom
 */
import { ComposedChart } from '@/components/ComposedChart';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('recharts', () => {
  const React = require('react');
  return {
    ResponsiveContainer: ({ children }: { children?: React.ReactNode }) =>
      React.createElement('div', null, children),
    ComposedChart: ({
      children,
      data,
    }: {
      children?: React.ReactNode;
      data?: unknown[];
    }) =>
      React.createElement(
        'div',
        { 'data-recharts': 'composed', 'data-points': data?.length ?? 0 },
        children,
      ),
  };
});

describe('ComposedChart', () => {
  it('монтируется', () => {
    render(<ComposedChart aria-label="комбо" />);

    expect(screen.getByLabelText('комбо')).toBeTruthy();
  });

  it('передаёт data в график recharts', () => {
    render(
      <ComposedChart
        aria-label="комбо"
        data={[{ k: 1 }]}
      />,
    );

    expect(screen.getByLabelText('комбо').querySelector('[data-points="1"]')).toBeTruthy();
  });
});
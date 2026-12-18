/**
 * @vitest-environment jsdom
 */
import { LineChart } from '@/components/LineChart';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('recharts', () => {
  const React = require('react');
  return {
    ResponsiveContainer: ({ children }: { children?: React.ReactNode }) =>
      React.createElement('div', null, children),
    LineChart: ({
      children,
      data,
    }: {
      children?: React.ReactNode;
      data?: unknown[];
    }) =>
      React.createElement(
        'div',
        { 'data-recharts': 'line', 'data-points': data?.length ?? 0 },
        children,
      ),
  };
});

describe('LineChart', () => {
  it('монтируется', () => {
    render(<LineChart aria-label="линия" />);

    expect(screen.getByLabelText('линия')).toBeTruthy();
  });

  it('передаёт data в график recharts', () => {
    render(
      <LineChart
        aria-label="линия"
        data={[{ t: 0, v: 1 }]}
      />,
    );

    expect(screen.getByLabelText('линия').querySelector('[data-points="1"]')).toBeTruthy();
  });
});
/**
 * @vitest-environment jsdom
 */
import { BarChart } from '@/components/BarChart';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('recharts', () => {
  const React = require('react');
  return {
    ResponsiveContainer: ({ children }: { children?: React.ReactNode }) =>
      React.createElement('div', null, children),
    BarChart: ({
      children,
      data,
    }: {
      children?: React.ReactNode;
      data?: unknown[];
    }) =>
      React.createElement(
        'div',
        { 'data-recharts': 'bar', 'data-points': data?.length ?? 0 },
        children,
      ),
  };
});

describe('BarChart', () => {
  it('монтируется', () => {
    render(<BarChart aria-label="столбцы" />);

    expect(screen.getByLabelText('столбцы')).toBeTruthy();
  });

  it('передаёт data в график recharts', () => {
    render(
      <BarChart
        aria-label="столбцы"
        data={[{ name: 'a', value: 1 }]}
      />,
    );

    expect(screen.getByLabelText('столбцы').querySelector('[data-points="1"]')).toBeTruthy();
  });
});
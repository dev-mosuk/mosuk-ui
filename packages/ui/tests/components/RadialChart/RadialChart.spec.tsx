/**
 * @vitest-environment jsdom
 */
import { RadialChart } from '@/components/RadialChart';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('recharts', () => {
  const React = require('react');
  return {
    ResponsiveContainer: ({ children }: { children?: React.ReactNode }) =>
      React.createElement('div', null, children),
    RadialBarChart: ({ children }: { children?: React.ReactNode }) =>
      React.createElement('div', { 'data-recharts': 'radial' }, children),
  };
});

describe('RadialChart', () => {
  it('монтируется', () => {
    render(<RadialChart aria-label="радиальный" />);

    expect(screen.getByLabelText('радиальный')).toBeTruthy();
  });

  it('рендерит дочерний контент', () => {
    render(
      <RadialChart aria-label="радиальный">
        <span>дуга</span>
      </RadialChart>,
    );

    expect(screen.getByText('дуга')).toBeTruthy();
  });
});
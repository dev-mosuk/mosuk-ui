/**
 * @vitest-environment jsdom
 */
import { RadarChart } from '@/components/RadarChart';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('recharts', () => {
  const React = require('react');
  return {
    ResponsiveContainer: ({ children }: { children?: React.ReactNode }) =>
      React.createElement('div', null, children),
    RadarChart: ({ children }: { children?: React.ReactNode }) =>
      React.createElement('div', { 'data-recharts': 'radar' }, children),
  };
});

describe('RadarChart', () => {
  it('монтируется', () => {
    render(<RadarChart aria-label="радар" />);

    expect(screen.getByLabelText('радар')).toBeTruthy();
  });

  it('рендерит дочерний контент', () => {
    render(
      <RadarChart aria-label="радар">
        <span>серия</span>
      </RadarChart>,
    );

    expect(screen.getByText('серия')).toBeTruthy();
  });
});
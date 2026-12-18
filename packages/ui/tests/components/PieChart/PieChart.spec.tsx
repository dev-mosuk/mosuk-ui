/**
 * @vitest-environment jsdom
 */
import { PieChart } from '@/components/PieChart';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('recharts', () => {
  const React = require('react');
  return {
    ResponsiveContainer: ({ children }: { children?: React.ReactNode }) =>
      React.createElement('div', null, children),
    PieChart: ({ children }: { children?: React.ReactNode }) =>
      React.createElement('div', { 'data-recharts': 'pie' }, children),
  };
});

describe('PieChart', () => {
  it('монтируется', () => {
    render(<PieChart aria-label="круг">сегмент</PieChart>);

    expect(screen.getByLabelText('круг')).toBeTruthy();
    expect(screen.getByText('сегмент')).toBeTruthy();
  });

  it('принимает title на корневом контейнере', () => {
    render(<PieChart title="Доли" aria-label="круг" />);

    expect(screen.getByLabelText('круг').getAttribute('title')).toBe('Доли');
  });
});
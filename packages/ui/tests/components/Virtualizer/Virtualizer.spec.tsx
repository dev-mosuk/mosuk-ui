/**
 * @vitest-environment jsdom
 */
import { Virtualizer } from '@/components/Virtualizer';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('react-aria-components/Virtualizer', () => {
  const React = require('react');
  return {
    Virtualizer: ({
      children,
      'aria-label': ariaLabel,
    }: {
      children?: React.ReactNode;
      'aria-label'?: string;
    }) =>
      React.createElement(
        'div',
        { 'data-virtualizer': 'rac', 'aria-label': ariaLabel },
        children,
      ),
  };
});

describe('Virtualizer', () => {
  it('монтируется', () => {
    render(
      <Virtualizer aria-label="список">
        <div>строка</div>
      </Virtualizer>,
    );

    expect(screen.getByLabelText('список')).toBeTruthy();
    expect(screen.getByText('строка')).toBeTruthy();
  });

  it('прокидывает aria-label', () => {
    render(
      <Virtualizer aria-label="виртуальный список">
        <div />
      </Virtualizer>,
    );

    expect(screen.getByLabelText('виртуальный список')).toBeTruthy();
  });
});
/**
 * @vitest-environment jsdom
 */
import { Code } from '@/components/Code';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('react-syntax-highlighter', () => {
  const React = require('react');
  return {
    Prism: ({
      children,
      language,
    }: {
      children: string;
      language?: string;
    }) =>
      React.createElement(
        'pre',
        { 'data-language': language ?? '' },
        children,
      ),
  };
});

describe('Code', () => {
  it('монтируется', () => {
    render(<Code code="const x = 1" />);

    expect(screen.getByText('const x = 1')).toBeTruthy();
  });

  it('передаёт language в подсветчик', () => {
    render(<Code code="x" language="typescript" />);

    expect(screen.getByText('x').getAttribute('data-language')).toBe(
      'typescript',
    );
  });
});
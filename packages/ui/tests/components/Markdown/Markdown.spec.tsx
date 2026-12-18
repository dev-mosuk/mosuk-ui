/**
 * @vitest-environment jsdom
 */
import { Markdown } from '@/components/Markdown';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('streamdown', () => {
  const React = require('react');
  return {
    Streamdown: ({
      children,
      mode,
    }: {
      children: string;
      mode?: string;
    }) =>
      React.createElement(
        'div',
        { 'data-streamdown-mode': mode },
        children,
      ),
  };
});

vi.mock('@streamdown/math', () => ({
  createMathPlugin: vi.fn(() => ({})),
}));

describe('Markdown', () => {
  it('монтируется', () => {
    render(<Markdown>Привет</Markdown>);

    expect(screen.getByText('Привет')).toBeTruthy();
  });

  it('передаёт режим streaming в Streamdown', () => {
    render(<Markdown isStreaming>Поток</Markdown>);

    expect(
      screen.getByText('Поток').getAttribute('data-streamdown-mode'),
    ).toBe('streaming');
  });
});
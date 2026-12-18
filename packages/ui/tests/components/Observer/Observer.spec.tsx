/**
 * @vitest-environment jsdom
 */
import { Observer } from '@/components/Observer';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it } from 'vitest';

describe('Observer', () => {
  it('монтируется', () => {
    render(<Observer>зонд</Observer>);

    expect(screen.getByText('зонд')).toBeTruthy();
  });

  it('рендерит aside по умолчанию с aria-hidden', () => {
    const { container } = render(<Observer />);
    const aside = container.querySelector('aside');

    expect(aside?.getAttribute('aria-hidden')).toBe('true');
  });

  it('меняет корневой тег через as', () => {
    const { container } = render(<Observer as="section">блок</Observer>);

    expect(container.querySelector('section')).toBeTruthy();
    expect(container.querySelector('aside')).toBeNull();
  });
});
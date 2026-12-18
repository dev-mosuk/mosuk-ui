/**
 * @vitest-environment jsdom
 */
import { Swiper } from '@/components/Swiper';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('swiper/react', () => {
  const React = require('react');
  return {
    Swiper: ({
      children,
      'data-overflow': dataOverflow,
    }: {
      children?: React.ReactNode;
      'data-overflow'?: string;
    }) =>
      React.createElement(
        'div',
        { 'data-swiper': 'root', 'data-overflow': dataOverflow },
        children,
      ),
    SwiperSlide: ({ children }: { children?: React.ReactNode }) =>
      React.createElement('div', { 'data-swiper': 'slide' }, children),
  };
});

describe('Swiper', () => {
  it('монтируется', () => {
    render(
      <Swiper>
        <span>слайд</span>
      </Swiper>,
    );

    expect(screen.getByText('слайд')).toBeTruthy();
  });

  it('прокидывает overflow на swiper', () => {
    render(
      <Swiper overflow="visible">
        <span>слайд</span>
      </Swiper>,
    );

    expect(
      screen.getByText('слайд').parentElement?.getAttribute('data-overflow'),
    ).toBe('visible');
  });
});
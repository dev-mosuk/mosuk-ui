/**
 * @vitest-environment jsdom
 */
import { Segment } from '@/components/Segment';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('Segment', () => {
  it('рендерит переключатель с кнопками', () => {
    render(
      <Segment defaultValue="a">
        <Segment.Button value="a">Первый</Segment.Button>
        <Segment.Button value="b">Второй</Segment.Button>
        <Segment.Indicator />
      </Segment>,
    );

    expect(screen.getByRole('tab', { name: 'Первый' })).toBeTruthy();
    expect(screen.getByRole('tab', { name: 'Второй' })).toBeTruthy();
  });

  it('отражает variant на data-variant', () => {
    render(
      <Segment defaultValue="a" variant="secondary">
        <Segment.Button value="a">A</Segment.Button>
        <Segment.Indicator />
      </Segment>,
    );

    expect(screen.getByRole('tablist').getAttribute('data-variant')).toBe(
      'secondary',
    );
  });

  it('вызывает onChange при выборе вкладки', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <Segment defaultValue="a" onChange={onChange}>
        <Segment.Button value="a">A</Segment.Button>
        <Segment.Button value="b">B</Segment.Button>
        <Segment.Indicator />
      </Segment>,
    );

    await user.click(screen.getByRole('tab', { name: 'B' }));

    expect(onChange).toHaveBeenCalledWith('b');
  });
});
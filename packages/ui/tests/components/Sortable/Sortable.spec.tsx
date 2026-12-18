/**
 * @vitest-environment jsdom
 */
import { Sortable } from '@/components/Sortable';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('@dnd-kit/core', () => {
  const React = require('react');
  return {
    DndContext: ({
      children,
      ...rest
    }: {
      children?: React.ReactNode;
      'aria-label'?: string;
    }) =>
      React.createElement(
        'div',
        { 'data-dnd': 'context', 'aria-label': rest['aria-label'] },
        children,
      ),
    DragOverlay: ({ children }: { children?: React.ReactNode }) =>
      React.createElement('div', { 'data-dnd': 'overlay' }, children),
    defaultDropAnimationSideEffects: vi.fn(() => ({})),
    KeyboardSensor: class KeyboardSensor {},
    MouseSensor: class MouseSensor {},
    TouchSensor: class TouchSensor {},
    MeasuringStrategy: { Always: 'always' },
    useSensor: vi.fn(() => ({})),
    useSensors: vi.fn((...sensors: unknown[]) => sensors),
  };
});

vi.mock('@dnd-kit/sortable', () => {
  const React = require('react');
  return {
    arrayMove: vi.fn((arr: unknown[], from: number, to: number) => {
      const copy = [...arr];
      const [item] = copy.splice(from, 1);
      copy.splice(to, 0, item);
      return copy;
    }),
    SortableContext: ({ children }: { children?: React.ReactNode }) =>
      React.createElement('div', { 'data-dnd': 'sortable-context' }, children),
    verticalListSortingStrategy: vi.fn(),
    rectSortingStrategy: vi.fn(),
    sortableKeyboardCoordinates: vi.fn(),
  };
});

describe('Sortable', () => {
  it('монтируется', () => {
    const onValueChange = vi.fn();

    render(
      <Sortable
        aria-label="сортировка"
        value={[{ id: '1' }]}
        getItemValue={(item) => item.id}
        onValueChange={onValueChange}
      >
        <div>элемент</div>
      </Sortable>,
    );

    expect(screen.getByText('элемент')).toBeTruthy();
  });

  it('прокидывает aria-label в DndContext', () => {
    const onValueChange = vi.fn();

    render(
      <Sortable
        aria-label="список"
        value={[]}
        getItemValue={() => 'x'}
        onValueChange={onValueChange}
      >
        <div />
      </Sortable>,
    );

    expect(screen.getByLabelText('список')).toBeTruthy();
  });
});
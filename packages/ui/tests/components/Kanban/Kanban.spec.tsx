/**
 * @vitest-environment jsdom
 */
import { Kanban, useKanban } from '@/components/Kanban';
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
    closestCorners: vi.fn(),
    KeyboardSensor: class KeyboardSensor {},
    MouseSensor: class MouseSensor {},
    TouchSensor: class TouchSensor {},
    MeasuringStrategy: { Always: 'always' },
    defaultDropAnimationSideEffects: vi.fn(() => ({})),
    useSensor: vi.fn(() => ({})),
    useSensors: vi.fn((...sensors: unknown[]) => sensors),
  };
});

vi.mock('@dnd-kit/sortable', () => ({
  sortableKeyboardCoordinates: vi.fn(),
}));

type Item = { id: string; column: string };

function KanbanHarness({
  size,
  label,
}: {
  size?: number;
  label?: string;
}) {
  const kanban = useKanban<Item>({
    defaultValue: [{ id: '1', column: 'todo' }],
    getItemValue: (item) => item.id,
    getColumnId: (item) => item.column,
    setColumnId: (item, column) => ({ ...item, column }),
  });

  return (
    <Kanban kanban={kanban} size={size} aria-label={label}>
      колонка
    </Kanban>
  );
}

describe('Kanban', () => {
  it('монтируется', () => {
    render(<KanbanHarness label="доска" />);

    expect(screen.getByText('колонка')).toBeTruthy();
  });

  it('отражает size на data-size', () => {
    const { container } = render(<KanbanHarness size={3} label="доска" />);

    expect(container.querySelector('[data-size="3"]')).toBeTruthy();
  });
});
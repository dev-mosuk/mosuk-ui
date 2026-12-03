import type { SortableStrategy } from '@/components/sortable/.partials/enums/component.enums';
import type {
  DragCancelEvent,
  DragEndEvent,
  DragStartEvent,
  DndContext,
} from '@dnd-kit/core';
import type { SortingStrategy } from '@dnd-kit/sortable';
import type { ComponentProps, CSSProperties, ReactNode } from 'react';

type DndContextProps = ComponentProps<typeof DndContext>;

export type SortableCommitMeta<T> = {
  event: DragEndEvent;
  activeIndex: number;
  overIndex: number;
  previousValue: T[];
};

export type SortableMoveEvent = {
  event: DragEndEvent;
  activeIndex: number;
  overIndex: number;
};

type SortableOwnProps<T> = {
  value: T[];
  getItemValue: (item: T) => string;
  strategy?: SortableStrategy | `${SortableStrategy}` | SortingStrategy;
  hasPlaceholder?: boolean;
  style?: CSSProperties;
  className?: string;
  onValueChange: (value: T[]) => void;
  onValueCommit?: (value: T[], meta: SortableCommitMeta<T>) => void;
  onMove?: (event: SortableMoveEvent) => void;
  onDragStart?: (event: DragStartEvent) => void;
  onDragEnd?: (event: DragEndEvent) => void;
  onDragCancel?: (event: DragCancelEvent) => void;
  children?: ReactNode;
};

export type SortableProps<T> = SortableOwnProps<T> &
  Omit<
    DndContextProps,
    'children' | 'onDragStart' | 'onDragEnd' | 'onDragCancel'
  >;

import type { UseKanbanReturn } from '@/components/kanban/.partials/hooks/hook.interface';
import type { DndContext } from '@dnd-kit/core';
import type { ComponentProps, CSSProperties, ReactNode } from 'react';

type DndContextProps = ComponentProps<typeof DndContext>;

type KanbanOwnProps<T> = {
  kanban: UseKanbanReturn<T>;
  size?: number;
  hasPlaceholder?: boolean;
  style?: CSSProperties;
  className?: string;
  children?: ReactNode;
};

export type KanbanProps<T = unknown> = KanbanOwnProps<T> &
  Omit<
    DndContextProps,
    | 'children'
    | 'onDragStart'
    | 'onDragOver'
    | 'onDragEnd'
    | 'onDragCancel'
  >;

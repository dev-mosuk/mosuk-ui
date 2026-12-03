import type { UniqueIdentifier } from '@dnd-kit/core';
import type { DragOverlay } from '@dnd-kit/core';
import type { ComponentProps, ReactNode } from 'react';

type DragOverlayProps = ComponentProps<typeof DragOverlay>;

export type KanbanOverlayProps = Omit<DragOverlayProps, 'children'> & {
  children?:
    | ReactNode
    | ((params: { value: UniqueIdentifier }) => ReactNode);
};

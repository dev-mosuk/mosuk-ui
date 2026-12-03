import type {
  DraggableSyntheticListeners,
  Modifiers,
  UniqueIdentifier,
} from '@dnd-kit/core';
import type { UseKanbanReturn } from '@/components/kanban/.partials/hooks/hook.interface';

export type KanbanRootContextProps<T = unknown> = {
  kanban: UseKanbanReturn<T>;
  activeId: UniqueIdentifier | null;
  overId: UniqueIdentifier | null;
  activeColumnId: string | null;
  modifiers?: Modifiers;
  hasPlaceholder: boolean;
  hasCustomOverlay: boolean;
  size: number | null;
  registerOverlay: () => () => void;
  findColumnId: (itemId: UniqueIdentifier) => string | null;
};

export type KanbanCardContextProps = {
  listeners: DraggableSyntheticListeners | undefined;
  isDragging: boolean;
  isDisabled: boolean;
  hasHandle: boolean;
  registerHandle: () => () => void;
};

export type KanbanCardListContextProps = {
  columnId: string;
};

export type KanbanIsOverlayContextProps = boolean;

import type {
  DraggableSyntheticListeners,
  Modifiers,
  UniqueIdentifier,
} from '@dnd-kit/core';
import { createContext } from 'react';

import type { UseKanbanReturn } from '@/components/Kanban/hooks/useKanban.hook';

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

export const KanbanRootContext =
  createContext<KanbanRootContextProps | null>(null);

export const KanbanCardContext =
  createContext<KanbanCardContextProps | null>(null);

export const KanbanCardListContext =
  createContext<KanbanCardListContextProps | null>(null);

export const KanbanIsOverlayContext =
  createContext<KanbanIsOverlayContextProps>(false);

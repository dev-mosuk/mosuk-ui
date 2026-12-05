import type { DraggableSyntheticListeners, Modifiers, UniqueIdentifier } from '@dnd-kit/core';

export type SortableRootContextProps = {
  activeId: UniqueIdentifier | null;
  modifiers?: Modifiers;
  hasPlaceholder: boolean;
  hasCustomOverlay: boolean;
  registerOverlay: () => () => void;
};

export type SortableItemContextProps = {
  listeners: DraggableSyntheticListeners | undefined;
  isDragging: boolean;
  isDisabled: boolean;
  hasHandle: boolean;
  registerHandle: () => () => void;
};

export type SortableIsOverlayContextProps = boolean;

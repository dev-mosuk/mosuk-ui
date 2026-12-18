import type {
  DraggableSyntheticListeners,
  Modifiers,
  UniqueIdentifier,
} from '@dnd-kit/core';
import { createContext } from 'react';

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

export const SortableRootContext =
  createContext<SortableRootContextProps | null>(null);

export const SortableItemContext =
  createContext<SortableItemContextProps | null>(null);

export const SortableIsOverlayContext =
  createContext<SortableIsOverlayContextProps>(false);
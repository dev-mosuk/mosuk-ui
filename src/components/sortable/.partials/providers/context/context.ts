import type {
  SortableIsOverlayContextProps,
  SortableItemContextProps,
  SortableRootContextProps,
} from '@/components/sortable/.partials/providers/context/context.interface';
import { createContext } from 'react';

export const SortableRootContext =
  createContext<SortableRootContextProps | null>(null);

export const SortableItemContext =
  createContext<SortableItemContextProps | null>(null);

export const SortableIsOverlayContext =
  createContext<SortableIsOverlayContextProps>(false);

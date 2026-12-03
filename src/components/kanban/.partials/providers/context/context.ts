import { createContext } from 'react';
import type {
  KanbanCardContextProps,
  KanbanCardListContextProps,
  KanbanIsOverlayContextProps,
  KanbanRootContextProps,
} from '@/components/kanban/.partials/providers/context/context.interface';

export const KanbanRootContext =
  createContext<KanbanRootContextProps | null>(null);

export const KanbanCardContext =
  createContext<KanbanCardContextProps | null>(null);

export const KanbanCardListContext =
  createContext<KanbanCardListContextProps | null>(null);

export const KanbanIsOverlayContext =
  createContext<KanbanIsOverlayContextProps>(false);

import type { ContextMenuContextProps } from '@/components/context-menu/.partials/contexts/context.interface';
import { createContext } from 'react';

export const ContextMenuContext =
  createContext<ContextMenuContextProps | null>(null);

import type { ContextMenuContextProps } from '@/components/ContextMenu/contexts/context.interface';
import { createContext } from 'react';

export const ContextMenuContext =
  createContext<ContextMenuContextProps | null>(null);

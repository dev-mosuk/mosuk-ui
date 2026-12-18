import type { ContextMenuContextProps } from '@/components/ContextMenu/contexts/context.interface';
import type { ReactNode } from 'react';

export interface ContextMenuProviderProps extends ContextMenuContextProps {
  children?: ReactNode;
}

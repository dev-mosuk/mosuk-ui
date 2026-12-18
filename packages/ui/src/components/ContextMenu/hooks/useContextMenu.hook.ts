import {
  ContextMenuContext,
  type ContextMenuContextProps,
} from '@/components/ContextMenu/contexts/ContextMenu.context';
import { useContext } from 'react';

export type UseContextMenuProps = ContextMenuContextProps;

export function useContextMenu(): UseContextMenuProps {
  const context = useContext(ContextMenuContext);

  if (!context) {
    throw new Error('useContextMenu must be used within ContextMenu');
  }

  return context;
}
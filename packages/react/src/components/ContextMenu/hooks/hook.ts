import type { UseContextMenuProps } from '@/components/ContextMenu/hooks/hook.interface';
import { ContextMenuContext } from '@/components/ContextMenu/contexts/context';
import { useContext } from 'react';

export function useContextMenu(): UseContextMenuProps {
  const context = useContext(ContextMenuContext);

  if (!context) {
    throw new Error('useContextMenu must be used within ContextMenu');
  }

  return context;
}

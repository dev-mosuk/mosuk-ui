import type { UseDrawerProps } from '@/components/Drawer/hooks/hook.interface';
import { DrawerContext } from '@/components/Drawer/contexts/context';
import { useContext } from 'react';

export function useDrawer(): UseDrawerProps {
  const context = useContext(DrawerContext);

  if (!context) {
    throw new Error('useDrawer must be used within Drawer');
  }

  return context;
}

import type { DrawerContextProps } from '@/components/Drawer/contexts/Drawer.context';
import { DrawerContext } from '@/components/Drawer/contexts/Drawer.context';
import { useContext } from 'react';

export type UseDrawerProps = DrawerContextProps;

export function useDrawer(): UseDrawerProps {
  const context = useContext(DrawerContext);

  if (!context) {
    throw new Error('useDrawer must be used within Drawer');
  }

  return context;
}

import { DrawerContext } from '@/components/Drawer/contexts/Drawer.context';
import React, { useMemo } from 'react';

import type { DrawerContextProps } from '@/components/Drawer/contexts/Drawer.context';
import type { ReactNode } from 'react';

export interface DrawerProviderProps extends DrawerContextProps {
  children?: ReactNode;
}

export function DrawerProvider({
  children,
  direction,
  keepMounted,
  container,
}: DrawerProviderProps) {
  const value = useMemo(
    () => ({
      direction,
      keepMounted,
      container,
    }),
    [direction, keepMounted, container],
  );

  return (
    <DrawerContext.Provider value={value}>{children}</DrawerContext.Provider>
  );
}

import type { ReactNode } from 'react';
import {
  NavigationMenuContext,
  type NavigationMenuContextProps,
} from '@/components/NavigationMenu/contexts/NavigationMenu.context';
import React, { useMemo } from 'react';

export interface NavigationMenuProviderProps extends NavigationMenuContextProps {
  children?: ReactNode;
}

export function NavigationMenuProvider({
  children,
  keepMounted,
  container,
}: NavigationMenuProviderProps) {
  const value = useMemo(
    () => ({
      keepMounted,
      container,
    }),
    [keepMounted, container],
  );

  return (
    <NavigationMenuContext.Provider value={value}>
      {children}
    </NavigationMenuContext.Provider>
  );
}

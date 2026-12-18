import { NavigationMenuContext } from '@/components/NavigationMenu/contexts/context';
import type { NavigationMenuProviderProps } from '@/components/NavigationMenu/providers/provider.interface';
import React, { useMemo } from 'react';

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
